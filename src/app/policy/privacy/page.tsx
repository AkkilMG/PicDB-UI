"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-cream text-ink">
            <Header />
            <div className="font-sans antialiased">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
                    {/* Privacy Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-flex items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink">
                            Privacy policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Privacy policy
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        Learn more about how PikDB collects and uses data and your rights as a PikDB user.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mutedInk mb-8">
                        Updated November 21, 2026
                    </p>

                    {/* Body */}
                    <p className="mb-8">
                    Thank you for using <strong>PikDB!</strong> At <strong>Arkynox</strong>, we are committed to protecting your privacy and personal data. This Privacy Policy describes how we collect, use, disclose, and safeguard your personal information when you use our website, software, and services ("Services"). This policy applies to all users across all jurisdictions where PikDB operates.
                    </p>

                    <p className="mb-8">
                    We encourage you to read this policy carefully. By using our Services, you consent to the collection and use of your data as described in this policy.
                    </p>

                    {/* Section */}
                    <PolicyBody no={1} title="Information We Collect and Why" body={[
                        "We collect the following information to provide, improve, secure, and enhance our Services. We collect only the minimum data necessary for each purpose (data minimization principle)."
                    ]} details={[
                        { title: "Account Information", body: "When you create an account, we may collect details such as:", points: ["Name", "Email address","Password (encrypted hash — we never store passwords in plain text)"] },
                        { title: "Uploaded Content (\"Your Images\")", body: "Our Services allow you to upload, store, encrypt, and share images. We process and store this content to:", points: ["Enable seamless access to your images", "Provide encryption and security features", "Generate view and download links", "Image information (such as your image links, titles, folders and storage usage) is stored securely in our database and synchronized across every device where you are signed in — it is no longer kept only in your browser's local storage, so your library stays available and consistent on all your devices", "IMPORTANT: PikDB does not own any uploaded content — we only provide the software platform", "All content ownership remains with the uploader", "We are not responsible for the content uploaded by users"] },
                        { title: "Usage Information", body: "We collect information on how you use our Services, including:", points: ["Image upload/download activity","File size and storage usage","Sharing and encryption preferences","Feature usage patterns"]},
                        { title: "Device & Technical Data", body: "When you access PikDB, we may collect:", points: ["IP address (used for security and rate limiting)", "Browser type and Device type", "Operating system", "Referring web pages", "Cookies and tracking technologies", "Approximate geolocation (country/region level)", "Timestamps of access"] },
                        { title: "Active Session Data", body: "To secure your account and let you manage where you are signed in, we keep a record of each active session (device or browser) you sign in from. For every session we store:", points: ["IP address and approximate location (city/region/country level)", "Device, browser and operating system type", "The time the session was created and last used", "You can view all of your active sessions and force sign-out (revoke) any device at any time from Settings → Security. A revoked session loses access within about a minute. Signing out of PikDB also signs you out across connected Arkynox apps."] },
                        { title: "Communications & Support", body: "If you contact support, we collect the details of your request and any related correspondence to assist you better."},
                        { title: "Security Data", body: "To protect our platform and users, we may collect security-related information including login attempt logs, failed authentication records, and suspicious activity indicators."}
                    ]} />

                    {/* Section */}
                    <PolicyBody no={2} title="Legal Basis for Processing (GDPR)" body={[
                        "For users in the European Union, European Economic Area, and United Kingdom, we process your personal data based on the following legal grounds as required by Article 6 of the GDPR:"
                    ]} details={[
                        { title: "Contract Performance (Article 6(1)(b))", body: "Processing necessary for the performance of our Terms of Service contract with you, including providing storage, sharing, and account management features." },
                        { title: "Legitimate Interests (Article 6(1)(f))", body: "Processing necessary for our legitimate interests, including platform security, fraud prevention, service improvement, and network integrity — provided these interests are not overridden by your rights and freedoms." },
                        { title: "Legal Obligations (Article 6(1)(c))", body: "Processing necessary to comply with our legal obligations under applicable laws, including tax, accounting, and regulatory requirements." },
                        { title: "Consent (Article 6(1)(a))", body: "Where you have given explicit consent for specific processing activities, such as optional analytics cookies or marketing communications. You may withdraw consent at any time without affecting the lawfulness of prior processing." },
                        { title: "Vital Interests (Article 6(1)(d))", body: "Processing necessary to protect the vital interests of you or another person, such as in emergency situations involving imminent danger." }
                    ]} />

                    {/* Section */}
                    <PolicyBody no={3} title="Cookies & Tracking Technologies" body={[
                        "We use cookies and tracking technologies to provide and improve our Services. By using our Services, you agree to our use of these technologies as described in our Cookies Policy."
                    ]} points={[
                        "<strong>Essential Cookies:</strong> Required for core website functions, such as user authentication and session management. These cannot be disabled.",
                        "<strong>Preference Cookies:</strong> Remember your settings and preferences for a personalized experience.",
                        "<strong>Analytics Cookies:</strong> We use Google Analytics and similar tools to track and analyze website traffic. You may opt out of analytics cookies.",
                        "<strong>Security Cookies:</strong> Help protect your account and data by preventing fraud and unauthorized access.",
                        "<strong>Tracking Pixels:</strong> We use tracking pixels and scripts to monitor user activity and service performance."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={4} title="How We Use Your Data" body={[
                        "We use your data to provide, improve, secure, and enhance our Services:"
                    ]} points={[
                        "<strong>Provide Services:</strong> Deliver our Services and features including storage, sharing, encryption, and account management.",
                        "<strong>Security & Fraud Prevention:</strong> Detect and prevent unauthorized access, abuse, fraud, and harmful activity.",
                        "<strong>Analytics:</strong> Analyze usage patterns to understand how users interact with our platform and identify areas for improvement.",
                        "<strong>Improving & Optimizing:</strong> Enhance user experience, performance, and reliability based on usage data and feedback.",
                        "<strong>Marketing & Communication:</strong> Send updates, promotions, or service-related notifications (opt-out available for marketing communications).",
                        "<strong>Legal Compliance:</strong> Comply with applicable legal obligations including tax, data protection, and consumer protection laws.",
                        "<strong>Customer Support:</strong> Respond to inquiries, resolve issues, and provide technical assistance.",
                        "<strong>Enforcement:</strong> Enforce our Terms of Service, Acceptable Use Policy, and other applicable policies."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={5} title="Data Sharing & Disclosure" body={[
                        "We do not sell your personal data. However, we may share information in the following cases:"
                    ]} details={[
                        { title: "Third-Party Service Providers", body: "We use trusted partners for hosting (cloud providers), payment processing, analytics, email delivery, and customer support. These providers are contractually bound to follow strict privacy and security safeguards and may only process data on our instructions." },
                        { title: "Legal & Security Reasons", body: "We may disclose your data if required by law, court order, or government request; to protect our rights, property, or safety; to prevent fraud, abuse, or security threats; or to investigate violations of our policies. We will notify you of such disclosures unless prohibited by law." },
                        { title: "Business Transfers", body: "If PikDB undergoes a merger, acquisition, reorganization, or asset sale, your data may be transferred to the acquiring entity. We will notify you of such changes and, where required, seek your consent. The acquiring entity will be bound by this Privacy Policy." },
                        { title: "With Your Consent", body: "We may share your data with third parties when you explicitly consent to such sharing. You may withdraw your consent at any time." },
                        { title: "Aggregated & De-identified Data", body: "We may share aggregated, de-identified, or anonymized data that cannot reasonably be used to identify you. Such data is not subject to this Privacy Policy's restrictions." }
                    ]} />

                    {/* Section */}
                    <PolicyBody no={6} title="Data Security & Protection" body={[
                        "We prioritize your privacy and security. Please refer to our detailed Data Security Policy for comprehensive information about our security measures:"
                    ]} points={[
                        "<strong>Encryption:</strong> We encrypt your data using AES-256 at rest and TLS 1.3 in transit to prevent unauthorized access.",
                        "<strong>Access Controls:</strong> We limit access to your data to authorized personnel only, following the principle of least privilege.",
                        "<strong>Security Measures:</strong> We implement industry-standard security protocols including firewalls, intrusion detection, and regular security audits.",
                        "<strong>Compliance:</strong> We comply with data protection laws and regulations including GDPR, DPDP Act, CCPA, LGPD, POPIA, and other applicable frameworks.",
                        "<strong>Breach Notification:</strong> In the event of a data breach, we will notify affected users and relevant authorities within the timeframes required by applicable law (e.g., 72 hours for GDPR)."
                    ]} />

                    <p className="text-ink-soft mb-8">
                    Despite these protections, no online service is 100% secure. We recommend using strong passwords, enabling two-factor authentication, and reporting any suspected security issues to support@arkynox.com immediately.
                    </p>

                    {/* Section */}
                    <PolicyBody no={7} title="Your Rights & Control Over Data" body={[
                        "You have the following rights over your data. These rights may vary depending on your jurisdiction. To exercise any of these rights, contact us at support@arkynox.com:"
                    ]} points={[
                        "<strong>Access:</strong> Request a copy of the personal data we hold about you.",
                        "<strong>Portability:</strong> Request your data in a structured, machine-readable format (e.g., JSON, CSV).",
                        "<strong>Correction:</strong> Request correction of inaccurate or incomplete personal data.",
                        "<strong>Deletion (Right to Erasure):</strong> Request deletion of your personal data, subject to legal retention requirements.",
                        "<strong>Restriction:</strong> Request restrictions on how your data is processed or used.",
                        "<strong>Objection:</strong> Object to processing based on legitimate interests or for direct marketing purposes.",
                        "<strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time.",
                        "<strong>Withdraw Consent:</strong> Withdraw consent for processing activities that require consent.",
                        "<strong>Manage Active Sessions:</strong> View every device signed in to your account and force sign-out (revoke) any individual device, or all other devices, from Settings → Security.",
                        "<strong>Request Image Removal:</strong> Request account deletion, which removes all associated data unless required by law.",
                        "<strong>Content Issues:</strong> If any uploaded content violates rights or laws, contact us immediately at support@arkynox.com for swift removal.",
                        "<strong>Non-Discrimination:</strong> You will not be discriminated against for exercising your privacy rights."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={8} title="Jurisdiction-Specific Rights" body={[
                        "In addition to the general rights above, users in specific jurisdictions have additional rights under local data protection laws:"
                    ]} details={[
                        { title: "EU/UK GDPR Rights", body: "Users in the European Economic Area (EEA) and United Kingdom have the following rights under the General Data Protection Regulation:", points: [
                            "Right of access (Article 15)",
                            "Right to rectification (Article 16)",
                            "Right to erasure / 'Right to be forgotten' (Article 17)",
                            "Right to restriction of processing (Article 18)",
                            "Right to data portability (Article 20)",
                            "Right to object to processing (Article 21)",
                            "Right not to be subject to automated decision-making including profiling (Article 22)",
                            "Right to lodge a complaint with a supervisory authority (Article 77)",
                            "You may exercise these rights by contacting support@arkynox.com or your local data protection authority."
                        ]},
                        { title: "India DPDP Act 2023 Rights", body: "Users in India have the following rights under the Digital Personal Data Protection Act, 2023:", points: [
                            "Right to access information about personal data being processed (Section 11)",
                            "Right to correction and erasure of personal data (Section 12)",
                            "Right to grievance redressal — contact our Grievance Officer at support@arkynox.com (Section 13)",
                            "Right to nominate another person to exercise rights on your behalf in the event of death or incapacity (Section 14)"
                        ]},
                        { title: "United States - CCPA/CPRA (California) Rights", body: "California residents have the following rights under the California Consumer Privacy Act (as amended by CPRA):", points: [
                            "Right to know what personal information is collected and how it is used",
                            "Right to delete personal information",
                            "Right to opt-out of the sale or sharing of personal information (we do not sell personal data)",
                            "Right to non-discrimination for exercising privacy rights",
                            "Right to correct inaccurate personal information",
                            "Right to limit use of sensitive personal information",
                            "To exercise these rights, contact support@arkynox.com or call our designated number (if applicable)."
                        ]},
                        { title: "Canada PIPEDA Rights", body: "Users in Canada have rights under the Personal Information Protection and Electronic Documents Act (PIPEDA):", points: [
                            "Right to access your personal information",
                            "Right to challenge the accuracy of your personal information",
                            "Right to withdraw consent (subject to legal or contractual restrictions)",
                            "Right to file a complaint with the Office of the Privacy Commissioner of Canada"
                        ]},
                        { title: "Brazil LGPD Rights", body: "Users in Brazil have the following rights under the Lei Geral de Proteção de Dados (LGPD - Law 13.709/2018):", points: [
                            "Right to confirmation of the existence of processing",
                            "Right to access personal data",
                            "Right to correction of incomplete, inaccurate, or outdated data",
                            "Right to anonymization, blocking, or deletion of unnecessary data",
                            "Right to data portability",
                            "Right to deletion of data processed with consent",
                            "Right to information about shared data with public and private entities",
                            "Right to revoke consent",
                            "To exercise these rights, contact support@arkynox.com or the ANPD."
                        ]},
                        { title: "Australia Privacy Act Rights", body: "Users in Australia have rights under the Privacy Act 1988 and Australian Privacy Principles (APPs):", points: [
                            "Right to access your personal information",
                            "Right to correct inaccurate personal information",
                            "Right to make a complaint about privacy breaches",
                            "Right to deal with us anonymously or under a pseudonym where practicable",
                            "To exercise these rights, contact support@arkynox.com or the Office of the Australian Information Commissioner (OAIC)."
                        ]},
                        { title: "Singapore PDPA Rights", body: "Users in Singapore have rights under the Personal Data Protection Act (PDPA):", points: [
                            "Right to access your personal data and information about how it has been used",
                            "Right to correct errors in your personal data",
                            "Right to withdraw consent for data collection, use, or disclosure",
                            "Right to data portability (where applicable)",
                            "To exercise these rights, contact support@arkynox.com or the Personal Data Protection Commission (PDPC)."
                        ]},
                        { title: "South Africa POPIA Rights", body: "Users in South Africa have rights under the Protection of Personal Information Act (POPIA):", points: [
                            "Right to access your personal information",
                            "Right to correct or delete inaccurate personal information",
                            "Right to object to processing on grounds of privacy",
                            "Right to lodge a complaint with the Information Regulator",
                            "To exercise these rights, contact support@arkynox.com or the Information Regulator of South Africa."
                        ]},
                        { title: "Japan APPI Rights", body: "Users in Japan have rights under the Act on Protection of Personal Information (APPI):", points: [
                            "Right to disclosure of held personal data",
                            "Right to correction, addition, or deletion of personal data",
                            "Right to cessation of use or erasure",
                            "Right to cessation of provision to third parties",
                            "To exercise these rights, contact support@arkynox.com."
                        ]},
                        { title: "UAE & Saudi Arabia Rights", body: "Users in the UAE and Saudi Arabia have rights under their respective data protection laws (Federal Decree-Law No. 45/2021 for UAE; PDPL for Saudi Arabia), including:", points: [
                            "Right to access personal data",
                            "Right to correction and deletion",
                            "Right to data portability",
                            "Right to restrict processing",
                            "To exercise these rights, contact support@arkynox.com or the relevant regulatory authority."
                        ]},
                        { title: "Israel Privacy Rights", body: "Users in Israel have rights under the Privacy Protection Law 5741-1981, including:", points: [
                            "Right to access personal data held about you",
                            "Right to request correction of inaccurate data",
                            "Right to appeal to the Privacy Protection Authority",
                            "To exercise these rights, contact support@arkynox.com."
                        ]}
                    ]} />

                    {/* Section */}
                    <PolicyBody no={9} title="Children's Privacy" body={[
                        "PikDB takes children's privacy seriously and complies with applicable child protection laws:"
                    ]} points={[
                        "<strong>Minimum Age:</strong> PikDB is not directed at children under 13 years of age. In the EU/UK, the minimum age is 16 (or the age of digital consent in your member state, if higher).",
                        "<strong>COPPA Compliance:</strong> We comply with the Children's Online Privacy Protection Act (US). We do not knowingly collect personal information from children under 13. If we become aware that we have collected data from a child under 13, we will delete it promptly.",
                        "<strong>GDPR Article 8:</strong> We comply with the GDPR's requirements for processing children's data, including obtaining parental consent where required.",
                        "<strong>Parental Rights:</strong> Parents or guardians who believe their child has provided personal information to PikDB may contact us at support@arkynox.com to request deletion of the child's data.",
                        "<strong>Age Verification:</strong> We reserve the right to implement age verification measures and to suspend or terminate accounts where age cannot be verified."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={10} title="Automated Decision-Making & Profiling" body={[
                        "PikDB may use automated systems for certain purposes:"
                    ]} points={[
                        "<strong>Security Monitoring:</strong> Automated systems monitor for suspicious activity, fraud, and policy violations. These systems may trigger account restrictions based on detected patterns.",
                        "<strong>Content Moderation:</strong> Automated hash-matching and content detection systems identify known illegal content (e.g., CSAM) for immediate removal.",
                        "<strong>Service Optimization:</strong> Automated systems optimize content delivery, caching, and storage allocation.",
                        "<strong>Your Rights:</strong> Under GDPR Article 22, you have the right not to be subject to decisions based solely on automated processing that produce legal or similarly significant effects. You may request human review of automated decisions by contacting support@arkynox.com."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={11} title="Data Retention" body={[
                        "We retain your data for as long as necessary to provide our Services and comply with legal obligations:"
                    ]} points={[
                        "Your uploaded images and personal data remain stored as long as your account is active.",
                        "Active session records (IP, device and approximate location) are retained for up to 30 days after a session ends or is revoked, then automatically deleted.",
                        "If you delete an image, we permanently remove it from our active systems within 30 days. Cached copies and backups may take longer to purge.",
                        "If you delete your account, we erase all associated data within 30 days unless required for legal, security, or regulatory purposes.",
                        "Data related to reported content may be retained in limited form for legal compliance and fraud prevention purposes.",
                        "Transaction records and financial data may be retained as required by tax and accounting laws (typically 5-7 years).",
                        "Analytics data may be retained in aggregated or anonymized form indefinitely."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={12} title="Content Ownership & Platform Disclaimer" body={[
                        "Important: PikDB is a software platform that provides storage and sharing services. We do not own any user-uploaded content:"
                    ]} points={[
                        "All uploaded content remains the sole property of the uploader.",
                        "PikDB only owns the software platform itself, not the content stored on it.",
                        "We are not responsible for user-generated content or its compliance with laws.",
                        "If content violates rights or laws, contact support@arkynox.com for swift removal.",
                        "User identification may be limited due to our platform's anonymous features.",
                        "Legal disputes regarding content should be addressed with content owners, not PikDB."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={13} title="International Data Transfers" body={[
                        "PikDB operates globally, based out of India. By using our Services, you acknowledge that your data may be transferred to and processed in countries outside your country of residence. These countries may have different data protection laws than your jurisdiction."
                    ]} points={[
                        "<strong>Transfer Mechanisms:</strong> We ensure compliance with applicable data transfer requirements through appropriate safeguards including:",
                        "<strong>Standard Contractual Clauses (SCCs):</strong> For transfers from the EU/EEA to non-adequate countries, we rely on EU-approved Standard Contractual Clauses.",
                        "<strong>Adequacy Decisions:</strong> For transfers to countries recognized by the European Commission as providing adequate data protection.",
                        "<strong>Binding Corporate Rules:</strong> Where applicable, intra-group transfers are governed by binding corporate rules.",
                        "<strong>India DPDP Act:</strong> Cross-border transfers comply with the Digital Personal Data Protection Act, 2023, including restrictions on transfers to countries notified by the Indian government.",
                        "<strong>Brazil LGPD:</strong> International transfers comply with LGPD Chapter V requirements.",
                        "<strong>Consent:</strong> Where other mechanisms are not available, we may rely on your explicit consent for specific transfers after informing you of the risks.",
                        "<strong>Our Servers:</strong> Data may be stored and processed in India, the United States, European Union, and other regions where our service providers operate.",
                        "If you have questions or concerns about international data transfers, please contact our Data Protection Officer at support@arkynox.com."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={14} title="Data Protection Officer" body={[
                        "We have appointed a Data Protection Officer (DPO) responsible for overseeing our data protection practices and compliance with applicable privacy laws."
                    ]} points={[
                        "<strong>DPO Contact:</strong> support@arkynox.com (subject: 'Data Protection Officer')",
                        "<strong>Responsibilities:</strong> Our DPO oversees data protection strategy, ensures compliance with GDPR, DPDP Act, and other applicable laws, handles data subject requests, and serves as the point of contact for data protection authorities.",
                        "<strong>EU Representative:</strong> For EU users, our representative in the European Union can be contacted through the DPO email above.",
                        "<strong>India Grievance Officer:</strong> For Indian users, our Grievance Officer can be reached at support@arkynox.com and will respond within the timelines prescribed under the IT Rules 2021."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={15} title="Changes to This Privacy Policy" body={[
                        "We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. If any major changes impact your rights, we will notify you via email or through our website at least 30 days before changes take effect. The 'Updated' date at the top of this page reflects the date of the most recent revision. Continued use of our Services after the effective date constitutes acceptance of the updated policy."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={16} title="Contact Us" body={[
                        "If you have questions, concerns, or requests regarding our Privacy Policy or data practices, please contact us:"
                    ]} points={[
                        "<strong>General Inquiries:</strong> support@arkynox.com",
                        "<strong>Data Protection Officer:</strong> support@arkynox.com (subject: 'Data Protection Officer')",
                        "<strong>Privacy Rights Requests:</strong> support@arkynox.com (subject: 'Privacy Rights Request')",
                        "<strong>Response Time:</strong> We aim to respond to all privacy-related inquiries within 30 days, as required by GDPR and other applicable laws.",
                        "<strong>Supervisory Authorities:</strong> If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority (e.g., the ICO in the UK, CNIL in France, BfDI in Germany, or the Data Protection Board in India)."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
