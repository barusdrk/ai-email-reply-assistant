# Privacy Operations Register — Internal, not a public promise

**Branch:** feature/anna-founding-builder  
**Status:** Open launch checklist. Do not mark complete or accept live customer data until evidence is recorded.

This register records the retention, deletion, hosting and subprocessor facts that must be verified against the actual production account, plan and contract. Do not infer them from generic vendor marketing pages.

## 1. Retention schedule to approve

| Data category | Current application behavior | Required decision / evidence | Status |
|---|---|---|---|
| Account/profile | Retained while account exists; account deletion removes the user record | Confirm deletion workflow and any retained legal records | Verify |
| Connected OAuth credentials | Stored in MongoDB; Gmail/Outlook encryption migration must be run after deploying encryption code | Verify encrypted records and key backup/rotation procedure | Pending |
| Synchronized emails and drafts | Deleted by account deletion workflow | Confirm provider copies, backups and replica behavior | Verify |
| Customer, order and knowledge-base records | Included in account deletion workflow | Confirm all user-owned collections and references | Verify |
| Approvals and audit records | Included in account deletion workflow | Decide whether narrowly scoped security/legal records must be retained | Verify |
| Application logs | Provider-managed and application logs | Set maximum retention and verify Render/Vercel controls | Open |
| Database backups | Provider-managed | Verify Atlas backup/PITR plan, region, retention window and deletion behavior | Open |
| AI requests | Sent to selected AI provider | Verify account-level data controls, retention and contractual terms for OpenAI and Groq | Open |
| Billing records | Stripe processes payment and subscription information | Confirm statutory retention and controller/processor roles with accountant | Open |
| Security / incident evidence | Application and provider logs | Set purpose-specific retention and access limits | Open |

## 2. Vendor evidence required

For each provider, record the exact legal entity, product/plan, primary storage region, remote support/access countries, DPA URL/version/date, subprocessor list/version/date, deletion/backup retention, and Chapter V transfer mechanism where applicable.

- Google (Gmail OAuth / APIs)
- Microsoft (Outlook / Microsoft Graph)
- OpenAI
- Groq
- HubSpot
- Stripe
- MongoDB Atlas
- Render
- Vercel

A vendor's public privacy policy alone is not proof that the configured service has an appropriate DPA, region, retention setting or transfer mechanism.

## 3. Required operational evidence

- [ ] Record production MongoDB cluster region and backup/PITR settings.
- [ ] Record Render service region and log retention controls.
- [ ] Record Vercel project region and log retention controls.
- [ ] Record OpenAI and Groq organization/project data-retention and training settings and applicable DPA terms.
- [ ] Record Google and Microsoft OAuth app permissions and applicable data terms.
- [ ] Record HubSpot and Stripe processing terms relevant to enabled features.
- [ ] Test account deletion against every user-owned collection.
- [ ] Test and document backup expiry / restore lifecycle and how deleted data ages out.
- [ ] Approve a concrete retention schedule with maximum periods and exceptions.
- [ ] Update the public privacy notice and DPA Annexes 2–3 to match evidence.

## 4. Release gate

No public production launch or live customer onboarding until all open items above have named evidence, the DPA is reviewed and executable, and the operator identity/contact fields are complete. This document is a control register, not a substitute for provider contracts or legal advice.
