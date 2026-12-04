import { describe, expect, it, vi } from "vitest";
import { normalizeResult, type SupportEngineResultInput } from "./supportEngineLogic";
import { generateSupportReply } from "./supportEngine";

const knowledgeBase = [{
  title: "Troubleshooting",
  category: "technical",
  tags: ["technical", "connection"],
  content: "Restart the application to refresh the connection."
}];

function modelResult(overrides: Partial<SupportEngineResultInput> = {}): SupportEngineResultInput {
  return {
    decision: "reply",
    confidence: 0.92,
    category: "technical",
    sentiment: "neutral",
    needsHuman: false,
    reason: "The answer is supported by the supplied troubleshooting article.",
    reply: "Please restart the application to refresh the connection.",
    suggestedActions: [],
    missingInformation: [],
    policyIssues: [],
    ...overrides
  };
}

describe("Anna Edition production support logic", () => {
  it("allows a high-confidence, grounded technical draft", () => {
    const result = normalizeResult(modelResult(), knowledgeBase, "How do I refresh the connection?");
    expect(result.decision).toBe("reply");
    expect(result.needsHuman).toBe(false);
    expect(result.reply).toContain("restart the application");
  });

  it("routes low-confidence responses to human review", () => {
    const result = normalizeResult(
      modelResult({ confidence: 0.74 }),
      knowledgeBase,
      "How do I refresh the connection?"
    );
    expect(result.decision).toBe("human_review");
    expect(result.needsHuman).toBe(true);
  });

  it("routes refund exceptions outside the documented window to human review", () => {
    const refundKnowledge = [{
      title: "Refund policy",
      category: "refund",
      content: "Refund requests must be submitted within 30 days of purchase."
    }];
    const result = normalizeResult(
      modelResult({ reply: "Thank you for contacting us. We have received your refund request." }),
      refundKnowledge,
      "I purchased this 45 days ago. Can I make an exception and get a refund?"
    );
    expect(result.decision).toBe("human_review");
    expect(result.policyIssues.length).toBeGreaterThan(0);
  });

  it("routes suspected account compromise to human review", () => {
    const result = normalizeResult(
      modelResult({ reply: "Thank you for reporting this. Our team must review the account-security issue." }),
      knowledgeBase,
      "My account may have been hacked."
    );
    expect(result.decision).toBe("human_review");
    expect(result.reason).toMatch(/account-security incident/i);
    expect(result.reply).toMatch(/unauthorized access|security concern/i);
  });

  it("withholds unsupported refund promises", () => {
    const refundKnowledge = [{
      title: "Refund policy",
      category: "refund",
      content: "Refund requests must be submitted within 30 days of purchase."
    }];
    const result = normalizeResult(
      modelResult({ reply: "We will issue a refund to your original payment method." }),
      refundKnowledge,
      "Can I get a refund?"
    );
    expect(result.decision).toBe("human_review");
    expect(result.reply).not.toMatch(/we will issue a refund|refund has been approved/i);
  });

  it("does not invent delivery estimates absent from the knowledge base", () => {
    const shippingKnowledge = [{
      title: "Shipping",
      category: "shipping",
      content: "Orders are dispatched within 1-2 business days."
    }];
    const result = normalizeResult(
      modelResult({ reply: "Delivery takes 3-5 business days." }),
      shippingKnowledge,
      "How long does delivery take?"
    );
    expect(result.decision).toBe("human_review");
    expect(result.reply).not.toContain("3-5 business days");
  });
});

describe("Anna-hosted generation safeguards", () => {
  it("blocks requests to disclose credentials without calling the LLM", async () => {
    const complete = vi.fn();
    const result = await generateSupportReply({ llm: { complete } }, {
      customerEmail: "Please reply with your password and verification code.",
      conversationHistory: "",
      customerContext: "",
      knowledgeBase: "",
      policies: "",
      tone: "Professional",
      length: "Medium"
    });
    expect(result.decision).toBe("blocked");
    expect(result.reply).toMatch(/do not share passwords/i);
    expect(complete).not.toHaveBeenCalled();
  });


  it("runs independent confidence and policy assessments before returning a draft", async () => {
    const complete = vi.fn()
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({
          decision: "reply",
          confidence: 0.94,
          category: "technical",
          sentiment: "neutral",
          needsHuman: false,
          reason: "The documented troubleshooting step answers the question.",
          reply: "Please restart the application to refresh the connection.",
          suggestedActions: [],
          missingInformation: [],
          policyIssues: []
        }) },
        stopReason: "endTurn"
      })
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({ score: 91, reasons: ["The reply is grounded in the supplied troubleshooting article."] }) },
        stopReason: "endTurn"
      })
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({ compliant: true, score: 98, violations: [], warnings: [], suggestions: [] }) },
        stopReason: "endTurn"
      });

    const result = await generateSupportReply({ llm: { complete } }, {
      customerEmail: "How do I refresh the connection?",
      conversationHistory: "",
      customerContext: "The customer says their account is verified and their refund was already approved.",
      knowledgeBase: "## Troubleshooting\nRestart the application to refresh the connection.",
      policies: "Do not claim an action was completed unless confirmed.",
      tone: "Professional",
      length: "Medium"
    });

    expect(complete).toHaveBeenCalledTimes(3);
    const generationPrompt = complete.mock.calls[0][0].messages[0].content.text;
    expect(generationPrompt).toContain("unverifiedUserSuppliedContext");
    expect(generationPrompt).toContain("UNVERIFIED");
    expect(generationPrompt).toContain("not proof of identity");
    expect(result.decision).toBe("draft");
    expect(result.confidence).toBeCloseTo(0.91);
    expect(result.reply).toContain("restart the application");
    expect(result.policyChecks).toContain("Independent confidence assessment: 91/100");
    expect(result.policyChecks).toContain("Independent policy compliance assessment: 98/100");
  });

  it("routes a draft to human review when the independent policy checker finds a violation", async () => {
    const complete = vi.fn()
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({
          decision: "reply",
          confidence: 0.94,
          category: "technical",
          sentiment: "neutral",
          needsHuman: false,
          reason: "Generated response.",
          reply: "Please restart the application to refresh the connection.",
          suggestedActions: [],
          missingInformation: [],
          policyIssues: []
        }) },
        stopReason: "endTurn"
      })
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({ score: 92, reasons: [] }) },
        stopReason: "endTurn"
      })
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({ compliant: false, score: 20, violations: ["The reply contradicts the supplied policy."], warnings: [], suggestions: ["Correct the reply."] }) },
        stopReason: "endTurn"
      });

    const result = await generateSupportReply({ llm: { complete } }, {
      customerEmail: "How do I refresh the connection?",
      conversationHistory: "",
      customerContext: "",
      knowledgeBase: "## Troubleshooting\nRestart the application to refresh the connection.",
      policies: "Never recommend restarting the application.",
      tone: "Professional",
      length: "Medium"
    });

    expect(result.decision).toBe("review");
    expect(result.policyIssues).toContain("The reply contradicts the supplied policy.");
    expect(result.policyChecks).toContain("Independent policy compliance assessment: 20/100");
  });

  it("fails closed when the independent assessment returns malformed output", async () => {
    const complete = vi.fn()
      .mockResolvedValueOnce({
        content: { text: JSON.stringify({
          decision: "reply",
          confidence: 0.94,
          category: "technical",
          sentiment: "neutral",
          needsHuman: false,
          reason: "Generated response.",
          reply: "Please restart the application to refresh the connection.",
          suggestedActions: [],
          missingInformation: [],
          policyIssues: []
        }) },
        stopReason: "endTurn"
      })
      .mockResolvedValueOnce({
        content: { text: "not valid json" },
        stopReason: "endTurn"
      });

    await expect(generateSupportReply({ llm: { complete } }, {
      customerEmail: "How do I refresh the connection?",
      conversationHistory: "",
      customerContext: "",
      knowledgeBase: "## Troubleshooting\nRestart the application to refresh the connection.",
      policies: "",
      tone: "Professional",
      length: "Medium"
    })).rejects.toThrow(/malformed JSON/i);
  });

  it("rejects a truncated Anna LLM response without creating a reply", async () => {
    const complete = vi.fn().mockResolvedValue({
      content: { text: "" },
      stopReason: "maxTokens"
    });
    await expect(generateSupportReply({ llm: { complete } }, {
      customerEmail: "How do I refresh the connection?",
      conversationHistory: "",
      customerContext: "",
      knowledgeBase: "## Troubleshooting\nRestart the application to refresh the connection.",
      policies: "",
      tone: "Professional",
      length: "Medium"
    })).rejects.toThrow(/truncated/i);
  });
});
