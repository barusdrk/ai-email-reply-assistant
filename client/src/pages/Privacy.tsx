const sections = [
  {
    title: "1. Who operates this service",
    body: (
      <>
        <p>AI Email Reply Assistant is operated by Derek Barus in Italy. For privacy questions or requests, contact <a className="font-medium text-(--accent-text) underline" href="mailto:barusdrk@gmail.com">barusdrk@gmail.com</a>. The operator's full legal identity and postal contact address must be added before the service is offered publicly.</p>
        <p><strong>Business-customer distinction:</strong> when a business customer uses the service to process its customers' or employees' email and CRM information, that business will generally act as the data controller and the service will generally process that information on the business's documented instructions. The service operator acts as a separate controller for its own account administration, billing, security, and service-management purposes. The actual roles depend on the processing activity and applicable law.</p>
      </>
    ),
  },
  {
    title: "2. Information we process",
    body: (
      <>
        <p>Depending on the features you use, the service may process:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Account information:</strong> name, email address, password hash, profile image, and account settings.</li>
          <li><strong>Email information:</strong> message identifiers, sender and recipient details, subject lines, message previews and bodies, thread information, timestamps, and sent-message details that you choose to synchronize.</li>
          <li><strong>AI support information:</strong> prompts, generated reply drafts, summaries, classifications, confidence results, policy checks, approval decisions, and related workflow records.</li>
          <li><strong>Business context:</strong> knowledge-base content, customer records, notes, support history, and order information that you or an enabled integration add to the service.</li>
          <li><strong>Connected-account information:</strong> provider account identifiers and OAuth access or refresh tokens needed to maintain integrations.</li>
          <li><strong>Subscription information:</strong> plan and subscription identifiers and billing status. Payment details are handled by the payment provider rather than stored as full card details by this application.</li>
          <li><strong>Technical information:</strong> service and security logs, error details, and basic request or device information generated when the application operates.</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Gmail and Outlook access",
    body: (
      <>
        <p>If you connect Gmail or Outlook, you authorize the relevant provider to let the service access the mailbox permissions shown on that provider's consent screen. The application uses those permissions to synchronize selected inbox and sent-message information, prepare replies, and send messages when you or an enabled automation workflow instructs it to do so.</p>
        <p>For Gmail, the integration requests read access, compose access, send access, and the account email address. Outlook access is requested through Microsoft sign-in and Microsoft Graph permissions. The exact permissions presented by Google or Microsoft at connection time govern the authorization you grant.</p>
        <p>Email content and related metadata synchronized into the application are stored in the service database so that inbox, conversation context, drafts, and support workflows can function. Disconnecting a mailbox stops the service from using that connected account for future access; it does not by itself erase email records already synchronized into your application account. You can delete your account to request deletion of application records as described below.</p>
        <p>The service does not use your mailbox to send messages unrelated to the email-support functionality you initiate or configure. Automatic sending should only be enabled when you have reviewed the settings and safeguards.</p>
      </>
    ),
  },
  {
    title: "4. AI processing and third-party providers",
    body: (
      <>
        <p>When you request an AI-generated reply, summary, or classification, relevant email text and business context may be sent to the AI provider selected in your account settings. The current server implementation supports OpenAI and Groq. Provider availability can change as the product evolves.</p>
        <p>Those providers process submitted information under their own terms and privacy policies. We do not control their independent retention, security, or model-improvement practices. Review the provider terms applicable to your account before submitting personal or confidential information.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><a className="text-(--accent-text) underline" href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noreferrer">OpenAI Privacy Policy</a></li>
          <li><a className="text-(--accent-text) underline" href="https://groq.com/privacy-policy/" target="_blank" rel="noreferrer">Groq Privacy Policy</a></li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Other integrations and service providers",
    body: (
      <>
        <p>Depending on the features enabled, information may be processed by:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Google</strong> for Gmail authorization and mailbox operations.</li>
          <li><strong>Microsoft</strong> for Outlook authorization and mailbox operations.</li>
          <li><strong>HubSpot</strong> if you connect the CRM integration; the application can retrieve permitted contact and company information to provide customer context.</li>
          <li><strong>Stripe</strong> for subscription checkout and billing administration.</li>
          <li><strong>MongoDB Atlas, Render, and Vercel</strong> as database, backend hosting, and frontend hosting providers.</li>
        </ul>
        <p>These providers process information as needed to provide their services, subject to their own contractual terms and privacy notices. We do not sell personal information.</p>
      </>
    ),
  },
  {
    title: "6. Why information is used",
    body: (
      <>
        <p>Information is used to create and secure accounts, connect email and CRM services, synchronize and display messages, generate and manage replies, operate approval and escalation workflows, send messages when authorized, provide subscriptions, troubleshoot errors, prevent abuse, and maintain the service.</p>
        <p>The intended legal basis depends on the purpose and the role of the parties. For the operator's own processing, account creation and delivery of paid or requested service features are generally based on Article 6(1)(b) GDPR (contract or pre-contractual steps); invoicing, tax and other mandatory recordkeeping are based on Article 6(1)(c) (legal obligation); and service security, fraud prevention, troubleshooting and proportionate service administration may be based on Article 6(1)(f) (legitimate interests), following a balancing assessment. Where a feature genuinely relies on consent, processing is based on Article 6(1)(a), and consent can be withdrawn at any time without affecting processing already carried out lawfully.</p>
        <p>For customer-support email and CRM data processed on behalf of a business customer, the business customer is responsible for identifying and documenting its legal basis and providing required notices to the people whose data it handles. The service processes that information under the business customer's documented instructions and an appropriate data-processing agreement. Connecting a mailbox is an authorisation to access the selected integration; it is not automatically the GDPR legal basis for every item of personal data in that mailbox.</p>
      </>
    ),
  },
  {
    title: "7. Business-customer processing and processor terms",
    body: (
      <>
        <p>When a business customer uses the service to handle personal data in support emails, customer records, or connected CRM systems, the business customer generally determines the purposes and essential means of that processing and acts as controller. The service operator generally acts as processor and handles that data only on documented instructions, subject to the applicable data-processing agreement.</p>
        <p>Before a business customer uploads or connects personal data, the parties must put in place the required Article 28 GDPR data-processing agreement. It should address the subject matter and duration of processing, nature and purposes, types of personal data, categories of data subjects, documented instructions, confidentiality, security, sub-processors, assistance with rights requests and incidents, audits, and return or deletion of data at the end of the service.</p>
        <p>The business customer remains responsible for ensuring that it has a lawful basis to use the mailbox and CRM data, that people receive the required privacy information, and that its use of AI-generated replies is appropriate. The service operator remains responsible for its own controller activities and for the processor obligations that apply to it.</p>
      </>
    ),
  },
  {
    title: "7. Storage, retention, and security",
    body: (
      <>
        <p>Application data is stored in the service database and hosting environment. Account and operational records are retained while an account is active for as long as needed to provide the service. After account deletion, the application deletion workflow removes the categories of live application records listed in section 8. Deletion from backups, infrastructure logs, and third-party systems follows the applicable provider retention and backup schedules and may not be immediate. The exact maximum periods for the deployed plans and configurations must be verified and documented in the service data-processing agreement and retention schedule before live customer data is accepted.</p>
        <p>Records required for tax, accounting, legal claims, fraud prevention, or security may be retained for the period required or permitted by applicable law, with access restricted to that purpose. The operator must establish a retention schedule for each such category rather than retain all data indefinitely. Third-party AI, email, CRM, payment, and hosting providers apply their own retention policies; their retention terms must be checked for the specific plans and configurations used.</p>
        <p>We use safeguards intended to protect information, including password hashing, authenticated and user-scoped application access, and encryption of OAuth credentials at rest. The Anna Edition backend encrypts Gmail and Outlook access and refresh tokens using AES-256-GCM with a separately configured 32-byte key; HubSpot OAuth tokens are also encrypted. Existing Gmail and Outlook tokens may remain plaintext until the migration in the deployment runbook has been completed. The encryption key must be stored outside the database in a protected environment-secret store and backed up securely. Security cannot be guaranteed absolutely.</p>
      </>
    ),
  },
  {
    title: "8. Your choices and account deletion",
    body: (
      <>
        <ul className="list-disc space-y-2 pl-6">
          <li>You can disconnect Gmail or Outlook from the connected-account settings. This stops ongoing access through that connection but does not automatically delete previously synchronized records.</li>
          <li>You can review and change account settings and connected integrations within the application.</li>
          <li>You can delete your account from Settings. The application deletion workflow removes the account and associated application records, including synchronized email records, drafts, customer records, orders, knowledge-base articles, approvals, audit records, connected-account credentials, notifications, settings, and subscription records.</li>
          <li>You can also email <a className="font-medium text-(--accent-text) underline" href="mailto:barusdrk@gmail.com">barusdrk@gmail.com</a> to ask a privacy question or request access, correction, or deletion assistance.</li>
        </ul>
        <p>Deletion from the application does not delete messages in your original Gmail or Outlook mailbox, data already sent to third-party providers, payment records those providers must retain, or copies retained in backups and logs during their applicable retention periods.</p>
      </>
    ),
  },
  {
    title: "9. International processing",
    body: (
      <>
        <p>The service's hosting locations, support-access locations, and the countries in which each connected provider processes or can access data must be checked against the actual account regions, product plans, and contractual terms. Where personal data is transferred outside the European Economic Area, the transfer must rely on a valid GDPR Chapter V mechanism, such as an applicable European Commission adequacy decision or the Commission's Standard Contractual Clauses, together with any supplementary measures required by the circumstances. A provider's general privacy policy alone does not establish that a particular transfer is lawful.</p>
        <p>Before this service is used with live personal data, the operator must document the destination countries and transfer mechanism for each provider, including any onward transfers, and make the relevant safeguards available to customers and data subjects as required. You may contact <a className="text-(--accent-text) underline" href="mailto:barusdrk@gmail.com">barusdrk@gmail.com</a> to request information about the transfer safeguards currently applicable to a particular integration. This information must be completed and verified before public launch.</p>
      </>
    ),
  },
  {
    title: "10. Your data protection rights",
    body: (
      <>
        <p>Depending on the circumstances and applicable law, you may have the right to access personal data, correct inaccurate data, request erasure or restriction, object to processing based on legitimate interests, and receive data you provided in a structured, commonly used, machine-readable format where the right to data portability applies. Where processing is based on consent, you may withdraw consent at any time. You may also lodge a complaint with a supervisory authority; in Italy this is the <a className="text-(--accent-text) underline" href="https://www.garanteprivacy.it/" target="_blank" rel="noreferrer">Garante per la protezione dei dati personali</a>. These rights are subject to the conditions and exceptions in applicable law.</p>
        <p>Where the service acts as a processor for a business customer, requests relating to that customer's support mailbox or CRM data should generally be directed to that business customer, which is responsible for responding as controller. The service will assist the customer as required by the data-processing agreement and applicable law.</p>
        <p>To exercise a right or ask a question, contact <a className="font-medium text-(--accent-text) underline" href="mailto:barusdrk@gmail.com">barusdrk@gmail.com</a>. We may need to verify your identity before responding.</p>
      </>
    ),
  },
  {
    title: "11. Children",
    body: (
      <p>The service is designed for business use and is not intended for children. Do not create an account or submit children's personal information unless you have an appropriate legal basis and authority to do so.</p>
    ),
  },
  {
    title: "12. Changes to this notice",
    body: (
      <p>We may update this notice when the service or applicable requirements change. The revised version will be published on this page with an updated effective date. Continued use after an update is subject to the notice as revised, to the extent permitted by law.</p>
    ),
  },
];

export default function Privacy() {
  return (
    <main className="min-h-screen bg-(--bg) px-4 py-10 text-(--text) sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 border-b border-(--border) pb-8">
          <a href="/" className="text-sm font-semibold text-(--accent-text) hover:underline">AI Email Reply Assistant</a>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-(--accent-text)">Legal</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-(--text-h)">Privacy Policy</h1>
          <p className="mt-4 text-sm text-(--text-secondary)">Effective date: December 4, 2026</p>
          <p className="mt-5 max-w-3xl leading-7 text-(--text-secondary)">This Privacy Policy explains how AI Email Reply Assistant collects, uses, stores, and shares information when you use the service.</p>
        </header>

        <div className="mb-8 rounded-xl border border-(--border) bg-(--surface) p-5">
          <h2 className="font-semibold text-(--text-h)">In brief</h2>
          <p className="mt-2 leading-7 text-(--text-secondary)">The service processes account details and, when you connect a mailbox, email content and metadata to generate and manage customer-support replies. Selected information may be sent to the AI and integration providers you enable. You can disconnect integrations or delete your application account from Settings.</p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="scroll-mt-8">
              <h2 className="text-xl font-semibold text-(--text-h)">{section.title}</h2>
              <div className="mt-3 space-y-3 leading-7 text-(--text-secondary)">{section.body}</div>
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-(--border) pt-6 text-sm text-(--text-secondary)">
          <p>Privacy contact: <a className="font-medium text-(--accent-text) underline" href="mailto:barusdrk@gmail.com">barusdrk@gmail.com</a></p>
          <p className="mt-3"><a className="text-(--accent-text) underline" href="/login">Sign in</a> to manage your account and connected services.</p>
        </footer>
      </div>
    </main>
  );
}
