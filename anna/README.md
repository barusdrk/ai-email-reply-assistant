# AI Email Reply Assistant — Anna Edition

An isolated Anna-native edition of the existing AI Email Reply Assistant. This package is intentionally separate from the production `client/` and `server/` applications.

## Scope of this first milestone

- React + TypeScript static SPA.
- Anna App Runtime connection through the SDK served by Anna.
- Anna-hosted LLM calls via `anna.llm.complete()`.
- App-scoped persistence for business knowledge and support policies.
- Production support-engine decision logic and reply grounding, including the 75% confidence threshold, sensitive account-access routing, refund/billing review, unsupported-claim sanitization, delivery-timeframe checks and human-review fallbacks.
- Production support-result validation, support category/sentiment classification, suggested actions, policy issues and missing-information reporting.
- Independent second-pass confidence scoring and policy-compliance assessment using Anna's hosted LLM, with strict JSON validation and fail-closed behavior.
- Deterministic warnings for legal, payment-dispute, account-security, privacy, refund, cancellation and account-access requests; policy warnings and violations route drafts to human review.
- Anna-hosted LLM generation through the native runtime; no OpenAI SDK or production environment variables are required.
- No Gmail/Outlook OAuth, external API keys, custom backend, MongoDB dependency, billing, or automatic sending.

Customer email text, additional context and generated replies remain in the open UI session. Only business settings are persisted.

Additional customer/account context entered in the UI is unverified free text. It cannot establish identity, account ownership, order or payment status, refund eligibility, authorization or completed actions. The generation prompt explicitly instructs the model not to treat it as verified evidence.

## Prerequisites

- Node.js 22+
- uv
- Anna CLI: `npm install -g @anna-ai/cli`
- Anna developer access

## Local development

From this directory:

```bash
npm install
npm run dev
```

The `dev` script starts the local harness with Anna Persistent Storage (APS) enabled by default (`anna-app dev --storage aps`). Authenticate the CLI with the same Anna account and host used by the Developer Console before starting the app. This ensures local testing exercises persistent app-scoped settings rather than the offline legacy storage mode. Use the same CLI version documented by the Anna Developer Hub.

## Build and validate

```bash
npm run build
npm run validate
npm run validate:manifest
```

Vite writes the static application bundle to `bundle/`, matching `manifest.json`.

## Important limitations

- This is an initial Anna integration scaffold, not a marketplace-approved or production-validated release.
- The deterministic support logic and result validation are ported from `server/src/services/supportEngineLogic.ts` and `server/src/services/supportEngineValidation.ts`. The production OpenAI transport, MongoDB repositories and provider integrations are intentionally not imported. The separate confidence-scoring and policy-checking stages have Anna-native implementations that use `anna.llm.complete()`; they are independent assessments, not a byte-for-byte port of the production OpenAI services.
- The local CLI/harness, Anna Developer Console validation, and in-host testing must be run before submission.
- Review every generated reply before sending. The app has no email-sending capability. A `## Heading` in the Knowledge Base field starts a separate knowledge article; labelled `Customer:` and `Agent:` lines in conversation history are parsed as separate turns.
- Do not add credentials or customer-message retention without a separate privacy and security review.

## Production SaaS protection

The existing `client/` and `server/` directories are untouched. Do not point the current Vercel or Render deployments at this package. Develop and release Anna Edition independently.
