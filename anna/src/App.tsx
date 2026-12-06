import { useEffect, useMemo, useState } from "react";
// The Anna host injects this SDK at runtime; it is intentionally unavailable to local npm installs.
import { AnnaAppRuntime } from "/static/anna-apps/_sdk/latest/index.js";

interface AnnaRuntime {
  llm: {
    complete(args: { messages: Array<{ role: "user"; content: { type: "text"; text: string } }>; maxTokens: number }): Promise<{ content: { text: string }; stopReason: string }>;
  };
  storage: {
    get(args: { scope: "app"; key: string }): Promise<{ exists: boolean; value?: unknown; etag?: string }>;
    set(args: { scope: "app"; key: string; value: unknown; if_match?: string }): Promise<unknown>;
  };
  window: { set_title(args: { title: string }): Promise<unknown> };
}
import { generateSupportReply, type SupportResult } from "./supportEngine";

const DEFAULT_KNOWLEDGE = [
  "Add your company's product, shipping, billing, returns and troubleshooting information here.",
  "Only include facts that support staff are authorized to share with customers."
].join("\n");

const DEFAULT_POLICIES = [
  "Do not promise refunds, replacements, delivery dates or account changes unless eligibility and status are confirmed.",
  "Ask for an order number when needed to investigate an order.",
  "Never request passwords, one-time codes, verification codes or full payment-card details.",
  "Escalate security incidents, suspected fraud, legal threats and safety issues to a human specialist."
].join("\n");

export default function App() {
  const [anna, setAnna] = useState<AnnaRuntime | null>(null);
  const [runtimeError, setRuntimeError] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [history, setHistory] = useState("");
  const [customerContext, setCustomerContext] = useState("");
  const [knowledgeBase, setKnowledgeBase] = useState(DEFAULT_KNOWLEDGE);
  const [policies, setPolicies] = useState(DEFAULT_POLICIES);
  const [tone, setTone] = useState("Professional and empathetic");
  const [length, setLength] = useState("Medium");
  const [result, setResult] = useState<SupportResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    let active = true;
    AnnaAppRuntime.connect()
      .then(async (runtime: AnnaRuntime) => {
        if (!active) return;
        setAnna(runtime);
        try {
          await runtime.window.set_title({ title: "AI Support Reply Assistant" });
        } catch {
          // Window title support is optional for app operation; do not block storage initialization.
        }
        try {
          const stored = await runtime.storage.get({ scope: "app", key: "business_settings" });
          if (stored.exists && stored.value && typeof stored.value === "object") {
            const settings = stored.value as { knowledgeBase?: string; policies?: string; tone?: string; length?: string };
            if (typeof settings.knowledgeBase === "string") setKnowledgeBase(settings.knowledgeBase);
            if (typeof settings.policies === "string") setPolicies(settings.policies);
            if (typeof settings.tone === "string") setTone(settings.tone);
            if (typeof settings.length === "string") setLength(settings.length);
            setSaved(true);
          }
        } catch (cause) {
          setSaved(false);
          setStorageError(cause instanceof Error ? cause.message : "Could not load saved business settings from Anna storage.");
        }
      })
      .catch((cause: unknown) => {
        if (active) setRuntimeError(cause instanceof Error ? cause.message : "Could not connect to Anna. Open this app inside Anna and try again.");
      });
    return () => { active = false; };
  }, []);

  const canGenerate = useMemo(() => Boolean(anna && customerEmail.trim() && !loading), [anna, customerEmail, loading]);

  async function saveSettings() {
    if (!anna) return;
    setError("");
    setStorageError("");
    try {
      const value = { knowledgeBase, policies, tone, length };
      const current = await anna.storage.get({ scope: "app", key: "business_settings" });
      if (current.exists && !current.etag) {
        throw new Error("Existing settings were found but Anna did not return a storage version. Reload the app and try again.");
      }
      await anna.storage.set({
        scope: "app",
        key: "business_settings",
        value,
        ...(current.exists && current.etag ? { if_match: current.etag } : {})
      });
      const verified = await anna.storage.get({ scope: "app", key: "business_settings" });
      if (!verified.exists || JSON.stringify(verified.value) !== JSON.stringify(value)) {
        throw new Error("Anna did not confirm the saved settings. Please try again.");
      }
      setSaved(true);
      setStorageError("");
    } catch (cause) {
      setSaved(false);
      setStorageError(cause instanceof Error ? cause.message : "Could not save business settings to Anna storage.");
    }
  }

  async function copyReply() {
    if (!result?.reply.trim()) return;
    try {
      await navigator.clipboard.writeText(result.reply);
      setCopyStatus("Draft copied");
    } catch {
      setCopyStatus("Copy unavailable in this environment. Select the draft text to copy it.");
    }
  }

  async function generate() {
    if (!anna || !customerEmail.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    setCopyStatus("");
    try {
      const generated = await generateSupportReply(anna, {
        customerEmail,
        conversationHistory: history,
        customerContext,
        knowledgeBase,
        policies,
        tone,
        length
      });
      setResult(generated);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Reply generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">AR</div>
        <div className="brand-copy">
          <h1>AI Email Reply Assistant</h1>
          <p>Policy-aware customer support drafting</p>
        </div>
        <span className={anna ? "connection connected" : "connection"}>{anna ? "Connected to Anna" : "Connecting…"}</span>
      </header>

      {runtimeError && <div className="notice error" role="alert">{runtimeError}</div>}

      <section className="intro">
        <p className="eyebrow">CUSTOMER SUPPORT WORKSPACE</p>
        <h2>Write better support replies, grounded in your business.</h2>
        <p>Provide the customer message and your company knowledge. The assistant drafts a reply, flags missing information and recommends human review for risky cases.</p>
      </section>

      <div className="workspace">
        <section className="panel input-panel">
          <div className="section-heading">
            <div><p className="eyebrow">01 / CUSTOMER MESSAGE</p><h3>What did the customer say?</h3></div>
          </div>
          <label htmlFor="customer-email">Customer email <span className="required">*</span></label>
          <textarea id="customer-email" value={customerEmail} onChange={(event) => setCustomerEmail(event.target.value)} placeholder="Paste the customer's email here…" rows={6} maxLength={12000}/>
          <label htmlFor="history">Previous conversation <span className="optional">Optional</span></label>
          <textarea id="history" value={history} onChange={(event) => setHistory(event.target.value)} placeholder="Relevant previous messages…" rows={3} maxLength={12000}/>
          <label htmlFor="context">Additional customer context (unverified) <span className="optional">Optional</span></label>
          <textarea id="context" value={customerContext} onChange={(event) => setCustomerContext(event.target.value)} placeholder="Relevant details supplied by the customer or support agent. These are treated as unverified, not as proof of account status or completed actions…" rows={3} maxLength={6000}/>
          <div className="section-heading knowledge-heading">
            <div><p className="eyebrow">02 / BUSINESS CONTEXT</p><h3>Ground the response</h3></div>
          </div>
          <label htmlFor="knowledge">Knowledge base</label>
          <textarea id="knowledge" value={knowledgeBase} onChange={(event) => { setKnowledgeBase(event.target.value); setSaved(false); }} rows={5} maxLength={12000}/>
          <label htmlFor="policies">Company policies</label>
          <textarea id="policies" value={policies} onChange={(event) => { setPolicies(event.target.value); setSaved(false); }} rows={5} maxLength={12000}/>
          <div className="settings-grid">
            <div><label htmlFor="tone">Reply tone</label><select id="tone" value={tone} onChange={(event) => { setTone(event.target.value); setSaved(false); }}><option>Professional and empathetic</option><option>Friendly and conversational</option><option>Formal</option><option>Concise and direct</option></select></div>
            <div><label htmlFor="length">Reply length</label><select id="length" value={length} onChange={(event) => { setLength(event.target.value); setSaved(false); }}><option>Short</option><option>Medium</option><option>Detailed</option></select></div>
          </div>
          <div className="action-row">
            <button className="secondary-button" type="button" onClick={saveSettings} disabled={!anna}>Save business settings</button>
            {saved && <span className="saved-label">Settings saved</span>}
            {storageError && <span className="notice error" role="alert">{storageError}</span>}
          </div>
          <button className="primary-button" type="button" onClick={generate} disabled={!canGenerate}>{loading ? <><span className="spinner"/> Generating reply…</> : "Generate support reply"}</button>
          <p className="privacy-note">Customer messages and context are sent to Anna’s hosted AI for reply generation. This app does not save them to its app storage; business settings are saved to your Anna app storage. Data handling for AI processing is subject to Anna’s platform policies.</p>
        </section>

        <section className="panel result-panel">
          <p className="eyebrow">03 / AI-GENERATED RESULT</p>
          <h3>Suggested customer reply</h3>
          {!result && !loading && <div className="empty-state"><div className="empty-icon">✉</div><h4>Your draft will appear here</h4><p>Enter a customer message and generate a reply. The assistant will check for missing information and high-risk issues.</p></div>}
          {loading && <div className="loading-state"><span className="spinner large"/><p>Reviewing context and drafting a response…</p></div>}
          {error && <div className="notice error" role="alert">{error}</div>}
          {result && <div className="result-content">
            <div className="result-meta">
              <span className={"decision " + result.decision}>{result.decision === "draft" ? "Draft generated" : result.decision === "review" ? "Human review recommended" : result.decision === "escalate" ? "Escalation required" : "Response blocked"}</span>
              <span className="confidence" title="Qualitative model estimate, not a calibrated probability.">{result.decision === "blocked" ? "No usable draft" : result.decision !== "draft" ? "Human review required" : `Draft quality: ${result.confidence >= 0.85 ? "High" : result.confidence >= 0.75 ? "Moderate" : "Low"}`}</span>
            </div>
            {result.reply.trim() && <div className="reply-actions">
              <button className="secondary-button" type="button" onClick={copyReply}>Copy draft</button>
              <span className="copy-status" role="status" aria-live="polite">{copyStatus}</span>
            </div>}
            {result.reply.trim()
              ? <textarea className="reply-output" aria-label="Editable generated customer reply" value={result.reply} onChange={(event) => { setResult((current) => current ? { ...current, reply: event.target.value } : current); setCopyStatus(""); }} rows={12}/>
              : <div className="notice error" role="status">No customer reply was produced. Follow the review flags and suggested next steps below.</div>}
            <div className="result-detail"><h4>Assessment</h4><p>{result.rationale}</p><p className="result-classification">Category: {result.category.replaceAll("_", " ")} · Sentiment: {result.sentiment}</p></div>
            {result.policyIssues.length > 0 && <div className="result-detail"><h4>Policy issues / review flags</h4><ul>{result.policyIssues.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            {result.suggestedActions.length > 0 && <div className="result-detail"><h4>Suggested next steps</h4><ul>{result.suggestedActions.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            <div className="result-detail"><h4>Missing information</h4>{result.missingInformation.length > 0
              ? <ul>{result.missingInformation.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p>No additional information was identified as necessary for this response.</p>}</div>
            <div className="result-detail"><h4>Safety checks</h4><ul>{result.policyChecks.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <p className="review-warning">Always review the draft against the original customer message and your current company policies before sending. This app never sends emails.</p>
          </div>}
        </section>
      </div>
      <footer>AI Email Reply Assistant · Anna Edition · Drafts only, human-controlled sending</footer>
    </main>
  );
}
