# Data Processing Agreement — Draft for legal review

**Status:** Draft template only. Not an executed agreement or legal sign-off. Complete every bracketed field, verify the subprocessor schedule and transfer mechanisms, and obtain qualified EU privacy-counsel review before using it with a customer.

**Effective date:** [DATE]

## 1. Parties
- **Controller / Customer:** [CUSTOMER LEGAL NAME, REGISTERED ADDRESS, COMPANY NUMBER, CONTACT]
- **Processor / Service Provider:** [OPERATOR'S FULL LEGAL NAME, LEGAL FORM IF ANY, POSTAL ADDRESS, EMAIL]

This DPA forms part of the service agreement between the Parties.

## 2. Scope and roles
The Customer determines the purposes and essential means of processing personal data submitted to or accessed through AI Email Reply Assistant ("Customer Data") and acts as controller. The Provider processes Customer Data on the Customer's behalf and acts as processor, except for processing for which the Provider independently determines purposes and means, including its own account administration, billing, security and legal compliance. Actual roles depend on the processing activity and applicable law.

## 3. Details of processing
- **Subject matter:** AI-assisted customer-support email and related workflow management.
- **Duration:** Service-agreement term, plus limited periods required for return, deletion, backups, legal obligations or dispute resolution.
- **Nature and purpose:** Receiving, storing, organizing, synchronizing, retrieving, analyzing and using email/CRM context to generate support drafts, operate approval/escalation workflows, and send replies only as configured or instructed by the Customer.
- **Data subjects:** Customer personnel and administrators; the Customer's customers, prospects, suppliers and other email correspondents.
- **Personal data:** Names, email addresses, message headers and contents, correspondence history, customer/account identifiers, order and support details, CRM records, workflow decisions, and technical/security metadata. Special-category and criminal-offence data are not intended; do not submit them unless separately agreed and lawfully permitted.
- **Operations:** Collection, recording, organization, storage, consultation, use, disclosure to authorized subprocessors, restriction, return and deletion.

## 4. Documented instructions
The Provider shall process Customer Data only on documented instructions, including instructions regarding international transfers, unless applicable law requires otherwise. Service configuration and Customer use of connected integrations constitute instructions for the operations expressly described in the service documentation. If the Provider believes an instruction infringes data-protection law, it shall inform the Customer unless prohibited by law. The Customer is responsible for its lawful basis, notices, mailbox/CRM authority, and automation configuration.

## 5. Confidentiality and security
The Provider shall ensure authorized personnel are bound by confidentiality obligations. It shall implement technical and organizational measures appropriate to risk, including access controls, user-scoped authorization, password hashing, encryption of OAuth credentials at rest, encrypted transport where supported, security logging, vulnerability management, backup controls and incident response. The final technical-measures schedule must describe controls actually deployed, not merely planned. Customer-specific approval and sending safeguards shall not be weakened without Customer authorization.

## 6. Subprocessors
The Customer gives [SPECIFIC / GENERAL] written authorization for the subprocessors listed in Annex 2. For general authorization, the Provider shall give prior notice of intended additions or replacements and a reasonable opportunity to object on data-protection grounds. The Provider shall impose equivalent data-protection obligations on each subprocessor and remains responsible for their performance as required by law. Annex 2 is incomplete until each entity, service, purpose, hosting region, access country, DPA status and transfer mechanism is verified against the actual account and contract.

## 7. Assistance
Taking into account the nature of processing and information available, the Provider shall reasonably assist with data-subject requests, security obligations, breach notifications, data-protection impact assessments and prior consultations, to the extent required by Articles 28 and 32–36 GDPR. The Customer remains responsible for responding to data subjects and supervisory authorities as controller.

## 8. Personal data breaches
The Provider shall notify the Customer without undue delay after becoming aware of a personal-data breach affecting Customer Data and provide information reasonably available to help the Customer meet its notification obligations, including the nature of the breach, affected categories and approximate numbers, likely consequences, mitigation measures and a contact point.

## 9. International transfers
The Provider shall not transfer Customer Data to a third country except on documented instructions and in compliance with GDPR Chapter V. The Parties shall identify the applicable adequacy decision or other transfer mechanism, execute required Standard Contractual Clauses where appropriate, and complete any required transfer impact assessment and supplementary measures. The actual transfer schedule must be completed in Annex 2 before production use.

## 10. Deletion and return
At the Customer's choice, the Provider shall delete or return Customer Data after termination, unless applicable law requires retention. Remaining copies shall be deleted within the verified backup and log-retention periods documented in Annex 3, subject to legal retention duties and appropriate access restrictions. No deletion deadline should be promised until infrastructure and subprocessor schedules are verified.

## 11. Audits and information
The Provider shall make available information reasonably necessary to demonstrate compliance and allow audits or inspections in accordance with Article 28(3)(h) GDPR, subject to reasonable confidentiality, security, scope and notice safeguards. Audit costs and operational arrangements should be agreed in the service agreement.

## 12. Customer responsibilities
The Customer shall use the service lawfully, configure integrations and automation responsibly, maintain appropriate notices and legal bases, minimize submitted data, avoid unnecessary sensitive data, and promptly notify the Provider of instructions or incidents requiring action.

## 13. Liability and precedence
Liability, indemnities, governing law and dispute resolution shall be governed by the service agreement, subject to mandatory law. This DPA prevails over conflicting service-agreement terms concerning personal-data processing.

## Annex 1 — Processing description
Confirm enabled mailbox providers, CRM integrations, AI provider, categories of data, data-subject groups and retention instructions for each Customer deployment.

## Annex 2 — Subprocessor and transfer register

| Subprocessor | Service | Data / purpose | Hosting region | Support/access countries | DPA verified | Transfer mechanism |
|---|---|---|---|---|---|---|
| Google | Gmail OAuth and mailbox API | Mailbox access and synchronization | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| Microsoft | Outlook / Microsoft Graph | Mailbox access and synchronization | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| OpenAI | AI inference | Message/context submitted for generation | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| Groq | AI inference | Message/context submitted for generation | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| HubSpot | CRM integration | Permitted CRM context | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| MongoDB Atlas | Database hosting | Application records | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| Render | Backend hosting | Application processing and logs | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| Vercel | Frontend hosting / delivery | Frontend requests and platform logs | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |
| Stripe | Subscription billing | Billing identifiers and subscription status | [VERIFY] | [VERIFY] | [VERIFY] | [VERIFY] |

## Annex 3 — Retention and deletion schedule

| Data category | Service action | Retention period / criteria | Evidence / owner |
|---|---|---|---|
| Live Customer Data | Delete on account deletion or contract termination, subject to return request | [VERIFY implementation and completion time] | [VERIFY] |
| Database backups | Expire under configured backup lifecycle | [VERIFY Atlas plan/configuration] | [VERIFY] |
| Application logs | Minimize and expire under configured log lifecycle | [SET and VERIFY] | [VERIFY Render/Vercel settings] |
| AI-provider inputs/outputs | Governed by selected provider plan and account settings | [VERIFY contract and retention controls] | [VERIFY OpenAI/Groq settings] |
| Billing and tax records | Retain only as legally required | [CONFIRM statutory period and categories] | [OPERATOR / accountant] |
| Security and dispute records | Retain only as necessary for defined purposes | [SET criteria and maximum period] | [OPERATOR] |

**Execution:** This DPA becomes effective only when signed by authorized representatives of both Parties.
