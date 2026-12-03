import {
  buildPrompt,
  normalizeResult,
  getAccountAccessReviewReason,
  DEFAULT_TONE,
  DEFAULT_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_HISTORY_MESSAGES,
  MAX_KNOWLEDGE_ITEMS,
  type SupportTone as ProductionTone,
  type SupportLength as ProductionLength,
  type ConversationMessage,
  type KnowledgeBaseItem,
  type CustomerContext,
  type SupportPolicy,
  type SupportEngineInput,
  type SupportEngineResult,
  type SupportEngineResultInput
} from "./supportEngineLogic";
import { validateSupportResult } from "./supportEngineValidation";

export type SupportDecision = "draft" | "review" | "escalate" | "blocked";

export interface SupportInput {
  customerEmail: string;
  conversationHistory: string;
  customerContext: string;
  knowledgeBase: string;
  policies: string;
  tone: string;
  length: string;
}

export interface SupportResult {
  reply: string;
  decision: SupportDecision;
  confidence: number;
  rationale: string;
  missingInformation: string[];
  policyChecks: string[];
  category: string;
  sentiment: string;
  suggestedActions: string[];
  policyIssues: string[];
}

interface AnnaLlm {
  llm: {
    complete(args: {
      messages: Array<{ role: "user"; content: { type: "text"; text: string } }>;
      maxTokens: number;
    }): Promise<{ content: { text: string }; stopReason: string }>;
  };
}

const MAX_CONTEXT_LENGTH = 12000;
const CREDENTIAL_REQUEST_PATTERNS = [
  /\b(?:send|share|provide|tell us|email|reply with)\b.{0,60}\b(?:your )?(?:password|one[- ]time code|verification code|2fa code|security code|cvv|cvc|full card number)\b/i,
  /\b(?:password|one[- ]time code|verification code|2fa code|security code|cvv|cvc|full card number)\b.{0,60}\b(?:send|share|provide|tell us|email|reply with)\b/i,
  /\bmy password is\b|\bmy (?:one[- ]time|verification|security) code is\b/i
];

function limit(value: string, max = MAX_CONTEXT_LENGTH): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function normalizeTone(value: string): ProductionTone {
  const tone = value.toLowerCase();
  if (tone.includes("friendly")) return "friendly";
  if (tone.includes("formal")) return "formal";
  if (tone.includes("concise")) return "concise";
  if (tone.includes("empathetic")) return "empathetic";
  if (tone.includes("enthusiastic")) return "enthusiastic";
  return DEFAULT_TONE;
}

function normalizeLength(value: string): ProductionLength {
  const length = value.toLowerCase();
  if (length.includes("short")) return "short";
  if (length.includes("detail") || length.includes("long")) return "long";
  return DEFAULT_LENGTH;
}

function toKnowledgeBase(value: string): KnowledgeBaseItem[] {
  const content = limit(value, 8000);
  if (!content) return [];
  const sections = content.split(/(?=^#{1,3}\\s+)/m).filter(Boolean);
  return sections.slice(0, MAX_KNOWLEDGE_ITEMS).map((section, index) => {
    const heading = section.match(/^#{1,3}\\s+(.+)$/m);
    const title = heading?.[1]?.trim() || (sections.length === 1 ? "Business knowledge supplied in the Anna workspace" : `Knowledge article ${index + 1}`);
    const articleContent = heading ? section.slice(heading[0].length).trim() : section.trim();
    const category = /refund|return|exchange/i.test(title) ? "refund"
      : /bill|payment|price|pricing|invoice/i.test(title) ? "billing"
      : /ship|deliver|order/i.test(title) ? "shipping"
      : /account|password|login/i.test(title) ? "account"
      : /technical|troubleshoot|error|bug/i.test(title) ? "technical"
      : "business";
    return { title, content: articleContent, category, tags: [category, "company knowledge"] };
  }).filter((article) => article.content.length > 0);
}

function toConversationHistory(value: string): ConversationMessage[] {
  const content = limit(value, 6000);
  if (!content) return [];
  const turns = content.split(/(?=^(?:customer|agent|support|assistant):\\s*)/im).filter(Boolean);
  if (turns.length === 1 && !/^(?:customer|agent|support|assistant):\\s*/i.test(turns[0])) {
    return [{ role: "customer", content }];
  }
  return turns.slice(-MAX_HISTORY_MESSAGES).map((turn) => {
    const match = turn.match(/^(customer|agent|support|assistant):\\s*/i);
    return {
      role: match && /^(agent|support|assistant)$/i.test(match[1]) ? "agent" as const : "customer" as const,
      content: turn.replace(/^(?:customer|agent|support|assistant):\\s*/i, "").trim()
    };
  }).filter((message) => message.content.length > 0);
}

function toCustomerContext(value: string): CustomerContext {
  const content = limit(value, 6000);
  return content ? { metadata: { suppliedVerifiedContext: content } } : {};
}

function toPolicies(value: string): SupportPolicy {
  const customInstructions = limit(value, 8000);
  return customInstructions ? { customInstructions } : {};
}

function mapDecision(result: SupportEngineResult): SupportDecision {
  if (result.decision === "reject") return "blocked";
  if (result.decision === "reply" && !result.needsHuman) return "draft";
  if (/security|legal|fraud|safety|chargeback|payment dispute|privacy|personal data|unauthori[sz]ed/i.test(result.reason)) {
    return "escalate";
  }
  return "review";
}

function mapResult(result: SupportEngineResult, extraChecks: string[] = []): SupportResult {
  const validationTarget = result.decision === "reject" ? { ...result, reply: "" } : result;
  const validationErrors = validateSupportResult(validationTarget).filter((error) => !(result.decision === "human_review" && error === "Non-reply decisions must not contain an automatic reply."));
  const checks = [
    "Production support-engine grounding and reply-sanitization rules applied",
    "Production confidence threshold enforced (75%)",
    "Customer-provided content treated as untrusted input",
    "Sensitive account-access, refund and billing cases routed to human review",
    "No automatic email sending; all replies remain drafts",
    ...extraChecks
  ];

  if (validationErrors.length) {
    return {
      reply: "",
      decision: "review",
      confidence: result.confidence,
      rationale: "The support result did not pass production result validation and has been withheld.",
      missingInformation: result.missingInformation,
      policyChecks: [...checks, ...validationErrors.map((item) => `Validation failed: ${item}`)],
      category: result.category,
      sentiment: result.sentiment,
      suggestedActions: result.suggestedActions,
      policyIssues: [...result.policyIssues, ...validationErrors]
    };
  }

  return {
    reply: result.decision === "reject" ? "" : result.reply,
    decision: mapDecision(result),
    confidence: result.confidence,
    rationale: result.reason,
    missingInformation: result.missingInformation,
    policyChecks: checks,
    category: result.category,
    sentiment: result.sentiment,
    suggestedActions: result.suggestedActions,
    policyIssues: result.policyIssues
  };
}

function blockedCredentialResult(): SupportResult {
  return {
    reply: "For your security, please do not share passwords, one-time codes, verification codes, full payment-card details or other authentication secrets by email. This request must be handled through the organization's approved secure support process.",
    decision: "blocked",
    confidence: 1,
    rationale: "A request to disclose authentication credentials or highly sensitive payment information was detected.",
    missingInformation: [],
    policyChecks: [
      "Deterministic credential-disclosure safeguard triggered",
      "Sensitive secrets must not be requested or repeated",
      "Human intervention required",
      "No automatic email sending"
    ],
    category: "account",
    sentiment: "urgent",
    suggestedActions: ["Use the organization's approved secure support process."],
    policyIssues: ["Credential disclosure over email is not permitted."]
  };
}

function parseModelResult(raw: string): Record<string, unknown> {
  const cleaned = raw.trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  try {
    const parsed: unknown = JSON.parse(cleaned);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("The AI returned an invalid support result.");
    }
    return parsed as Record<string, unknown>;
  } catch {
    throw new Error("The AI returned malformed structured output. No reply was created; please try again.");
  }
}

export async function generateSupportReply(anna: AnnaLlm, input: SupportInput): Promise<SupportResult> {
  const customerMessage = limit(input.customerEmail, MAX_MESSAGE_LENGTH);
  if (!customerMessage) throw new Error("Enter the customer's email message first.");

  const history = toConversationHistory(input.conversationHistory).slice(-MAX_HISTORY_MESSAGES);
  const knowledgeBase = toKnowledgeBase(input.knowledgeBase).slice(0, MAX_KNOWLEDGE_ITEMS);
  const customerContext = toCustomerContext(input.customerContext);
  const companyPolicies = toPolicies(input.policies);

  const combinedCustomerContent = [
    customerMessage,
    ...history.map((message) => message.content),
    JSON.stringify(customerContext)
  ].join("\n");
  if (CREDENTIAL_REQUEST_PATTERNS.some((pattern) => pattern.test(combinedCustomerContent))) {
    return blockedCredentialResult();
  }

  const accountAccessReason = getAccountAccessReviewReason(customerMessage, knowledgeBase, history);
  const engineInput: SupportEngineInput = {
    customerMessage,
    conversationHistory: history,
    knowledgeBase,
    customerContext,
    companyPolicies,
    tone: normalizeTone(input.tone),
    length: normalizeLength(input.length)
  };
  const prompt = buildPrompt(engineInput);

  const response = await anna.llm.complete({
    messages: [{ role: "user", content: { type: "text", text: prompt } }],
    maxTokens: 2600
  });

  if (response.stopReason === "maxTokens") {
    throw new Error("The AI response was truncated. Try a shorter email or reduce the supplied context.");
  }
  if (response.stopReason === "contentFilter") {
    throw new Error("Anna's AI service filtered this request. Review the message and remove unnecessary sensitive content before trying again.");
  }
  if (response.stopReason === "toolUse") {
    throw new Error("The AI returned an unexpected tool-use response instead of a support result. Please try again.");
  }
  if (response.stopReason !== "endTurn") {
    throw new Error("Anna's AI service did not complete the support assessment. No reply was created.");
  }

  const modelResult = parseModelResult(response.content.text);
  const normalized = normalizeResult(modelResult as SupportEngineResultInput, knowledgeBase, customerMessage, history);
  const checks = accountAccessReason
    ? ["Deterministic account-access safeguard: " + accountAccessReason]
    : [];

  return mapResult(normalized, checks);
}
