# AI Email Reply Assistant — Anna Edition

An isolated Anna-native edition of the existing AI Email Reply Assistant. This package is intentionally separate from the production `client/` and `server/` applications.

## Scope of this first milestone

- React + TypeScript static SPA.
- Anna App Runtime connection through the SDK served by Anna.
- Anna-hosted LLM calls via `anna.llm.complete()`.
- App-scoped persistence for business knowledge and support policies.
- Draft generation, confidence display, missing-information reporting and deterministic high-risk routing.
- No Gmail/Outlook OAuth, external API keys, custom backend, MongoDB dependency, billing, or automatic sending.

Customer email text and generated replies remain in the open UI session. Only business settings are persisted.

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

The Anna CLI starts the local app harness. Use the same CLI version documented by the Anna Developer Hub.

## Build and validate

```bash
npm run build
npm run validate
npm run validate:manifest
```

Vite writes the static application bundle to `bundle/`, matching `manifest.json`.

## Important limitations

- This is an initial Anna integration scaffold, not a marketplace-approved or production-validated release.
- The support engine is an Anna-specific first-pass implementation. It does not yet import the complete production support-engine pipeline.
- The local CLI/harness, Anna Developer Console validation, and in-host testing must be run before submission.
- Review every generated reply before sending. The app has no email-sending capability.
- Do not add credentials or customer-message retention without a separate privacy and security review.

## Production SaaS protection

The existing `client/` and `server/` directories are untouched. Do not point the current Vercel or Render deployments at this package. Develop and release Anna Edition independently.
