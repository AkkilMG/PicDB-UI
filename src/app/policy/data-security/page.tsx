"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";

export default function DataSecurityPolicyPage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    
                    {/* Data Security Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Data Security Policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Data Security Policy for PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        Learn how we protect your data, what security measures we implement, and your role in keeping your account safe.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 21, 2026
                    </p>

                    {/* Section 1 */}
                    <PolicyBody no={1} title="Our Security Commitment" body={[
                        "PikDB, operated by Arkynox, takes the security of your data seriously. We implement industry-standard security measures to protect your personal information, uploaded content, and account data from unauthorized access, alteration, disclosure, or destruction.",
                        "This Data Security Policy describes the technical and organizational measures we have in place to safeguard your data, our incident response procedures, and your responsibilities in maintaining account security."
                    ]} />

                    {/* Section 2 */}
                    <PolicyBody no={2} title="Data Encryption" body={[
                        "We use encryption to protect your data both at rest and in transit:"
                    ]} details={[
                        { title: "Encryption at Rest", body: "All data stored on PikDB servers is encrypted using AES-256 (Advanced Encryption Standard with 256-bit keys), which meets or exceeds industry standards and regulatory requirements including GDPR, HIPAA, and SOC 2 Type II.", points: [
                            "Uploaded images and files are encrypted before being written to storage",
                            "Database records containing account information are encrypted at the storage layer",
                            "Encryption keys are managed using industry-standard key management systems with regular rotation",
                            "Backup data is encrypted using the same standards as live data"
                        ]},
                        { title: "Encryption in Transit", body: "All data transmitted between your device and PikDB servers is encrypted using TLS 1.3 (Transport Layer Security) or higher.", points: [
                            "All API communications use HTTPS with TLS 1.3",
                            "File uploads and downloads are protected by TLS encryption",
                            "Certificate pinning is used where supported to prevent man-in-the-middle attacks",
                            "We disable support for outdated protocols (SSLv3, TLS 1.0, TLS 1.1)"
                        ]},
                        { title: "Client-Side Encryption (Optional)", body: "For users who require additional privacy, PikDB offers optional client-side encryption where data is encrypted on your device before upload.", points: [
                            "Encryption keys are generated and stored on your device",
                            "PikDB cannot access the contents of client-side encrypted files",
                            "Lost encryption keys cannot be recovered — users are responsible for key management",
                            "Client-side encrypted content cannot be indexed or searched"
                        ]}
                    ]} />

                    {/* Section 3 */}
                    <PolicyBody no={3} title="Authentication & Access Control" body={[
                        "We implement robust authentication and access control measures:"
                    ]} details={[
                        { title: "Password Security", body: "User passwords are protected using industry-standard hashing algorithms:", points: [
                            "Passwords are hashed using bcrypt or Argon2 with appropriate salt values",
                            "Minimum password length requirements are enforced",
                            "Passwords are never stored in plain text or reversible encryption",
                            "Users are encouraged to use strong, unique passwords"
                        ]},
                        { title: "Two-Factor Authentication (2FA)", body: "PikDB offers optional two-factor authentication for enhanced account security:", points: [
                            "TOTP-based 2FA (Time-based One-Time Password) via authenticator apps",
                            "SMS-based 2FA as a fallback option (less secure, not recommended)",
                            "2FA provides an additional layer of protection beyond passwords",
                            "Users in high-risk roles are encouraged to enable 2FA"
                        ]},
                        { title: "Session Management", body: "User sessions are managed securely:", points: [
                            "Session tokens are generated using cryptographically secure random number generators",
                            "Sessions expire after 7 days and are bound to secure, HTTP-only cookies",
                            "Every active session is recorded in a server-side registry with its IP address, approximate location, and device so you can review all signed-in devices from Settings → Security",
                            "You can force sign-out (revoke) any individual device, or all other devices, at any time; a revoked session loses access within about a minute",
                            "Session invalidation also occurs on password change, global sign-out, or account compromise, and a sign-out propagates across connected Arkynox applications"
                        ]},
                        { title: "Rate Limiting & Brute Force Protection", body: "To prevent unauthorized access attempts:", points: [
                            "Login attempts are rate-limited per IP address and account",
                            "Account lockout occurs after repeated failed login attempts",
                            "CAPTCHA challenges may be triggered for suspicious login patterns",
                            "Geographically anomalous login attempts may trigger additional verification"
                        ]}
                    ]} />

                    {/* Section 4 */}
                    <PolicyBody no={4} title="Infrastructure Security" body={[
                        "Our infrastructure is designed and maintained with security as a top priority:"
                    ]} points={[
                        "<strong>Server Hardening:</strong> Servers are configured following CIS benchmarks and industry hardening guidelines. Unnecessary services are disabled, and systems are regularly patched.",
                        "<strong>Network Security:</strong> Firewalls, intrusion detection systems (IDS), and intrusion prevention systems (IPS) are deployed to protect our network perimeter.",
                        "<strong>DDoS Protection:</strong> We employ DDoS mitigation services to protect against distributed denial-of-service attacks and ensure service availability.",
                        "<strong>Monitoring & Alerting:</strong> Real-time monitoring of systems, networks, and applications with automated alerting for suspicious activity.",
                        "<strong>Physical Security:</strong> Data centers housing our servers maintain physical security controls including biometric access, surveillance, and 24/7 security personnel.",
                        "<strong>Regular Audits:</strong> Infrastructure is subject to regular security audits, penetration testing, and vulnerability assessments.",
                        "<strong>Backup & Disaster Recovery:</strong> Regular encrypted backups are maintained with tested disaster recovery procedures to ensure data availability."
                    ]} />

                    {/* Section 5 */}
                    <PolicyBody no={5} title="Data Classification" body={[
                        "We classify data into categories to apply appropriate security controls:"
                    ]} details={[
                        { title: "Account Data", body: "Information related to your account including name, email, password hash, and account settings. Protected by authentication controls and encryption." },
                        { title: "Uploaded Content", body: "Images and files uploaded by users. Protected by encryption at rest and access controls. Users can opt for client-side encryption for maximum privacy." },
                        { title: "Session Data", body: "Active session tokens and cookies. Protected by secure transmission, expiration policies, and HttpOnly/SameSite flags." },
                        { title: "Analytics & Usage Data", body: "IP addresses, device information, and usage patterns. Collected for security and service improvement purposes, subject to data minimization principles." },
                        { title: "Communication Data", body: "Support tickets and communications. Protected by access controls and encryption where appropriate." }
                    ]} />

                    {/* Section 6 */}
                    <PolicyBody no={6} title="Data Storage & Retention" body={[
                        "Your data is stored securely with the following retention policies:"
                    ]} points={[
                        "<strong>Storage Locations:</strong> Data may be stored in data centers located in India, the United States, European Union, and other regions. Storage location is selected based on performance, redundancy, and regulatory requirements.",
                        "<strong>Data Residency:</strong> We comply with data residency requirements in applicable jurisdictions. Users in the EU benefit from data stored within EU/EEA boundaries where required.",
                        "<strong>Backup Retention:</strong> Encrypted backups are retained for disaster recovery purposes. Retention periods vary based on data type and regulatory requirements.",
                        "<strong>Deleted Content:</strong> Deleted images and files are permanently removed from active systems within 30 days. Cached copies and backups may take longer to purge.",
                        "<strong>Account Deletion:</strong> Upon account deletion, all associated data is permanently removed within 30 days unless retention is required by law or for legitimate business purposes (e.g., fraud prevention, legal compliance)."
                    ]} />

                    {/* Section 7 */}
                    <PolicyBody no={7} title="Incident Response & Breach Notification" body={[
                        "In the event of a security incident or data breach, we follow established incident response procedures:"
                    ]} details={[
                        { title: "Detection & Response", body: "We maintain a Security Incident Response Team (SIRT) responsible for detecting, analyzing, and responding to security incidents. Our response includes:" },
                        { title: "Breach Notification Timelines", body: "We notify affected users and regulatory authorities within the timeframes required by applicable law:", points: [
                            "<strong>EU/UK GDPR:</strong> Notification to supervisory authority within 72 hours of becoming aware of a breach. Notification to affected users without undue delay where the breach poses a high risk.",
                            "<strong>India DPDP Act 2023:</strong> Notification to the Data Protection Board and affected users as prescribed.",
                            "<strong>US State Laws:</strong> Notification timelines vary by state (typically 30-60 days). We comply with the shortest applicable timeline.",
                            "<strong>Canada PIPEDA:</strong> Notification to the Privacy Commissioner and affected individuals as soon as feasible.",
                            "<strong>Brazil LGPD:</strong> Notification to the ANPD and affected data subjects within a reasonable time.",
                            "<strong>Australia Privacy Act:</strong> Notification to the OAIC and affected individuals as soon as practicable.",
                            "<strong>Singapore PDPA:</strong> Notification to the PDPC within 3 calendar days if notifiable.",
                            "<strong>South Africa POPIA:</strong> Notification to the Information Regulator and affected data subjects as soon as reasonably possible."
                        ]},
                        { title: "Remediation", body: "Following a security incident, we take steps to contain the breach, mitigate harm, prevent recurrence, and cooperate with regulatory authorities as required." }
                    ]} />

                    {/* Section 8 */}
                    <PolicyBody no={8} title="Employee Access & Training" body={[
                        "Access to user data by PikDB employees is strictly controlled:"
                    ]} points={[
                        "<strong>Principle of Least Privilege:</strong> Employees are granted the minimum level of access necessary to perform their job functions.",
                        "<strong>Access Logging:</strong> All access to user data by employees is logged and audited.",
                        "<strong>Background Checks:</strong> Employees with access to sensitive systems undergo background checks where legally permissible.",
                        "<strong>Security Training:</strong> All employees receive regular security awareness and data protection training.",
                        "<strong>Confidentiality Agreements:</strong> Employees are bound by confidentiality obligations regarding user data.",
                        "<strong>Need-to-Know Basis:</strong> User content is accessed only when necessary for support, legal compliance, or security purposes."
                    ]} />

                    {/* Section 9 */}
                    <PolicyBody no={9} title="Third-Party Security" body={[
                        "We carefully manage the security of third-party services that process user data:"
                    ]} points={[
                        "<strong>Vendor Assessments:</strong> Third-party service providers undergo security assessments before engagement.",
                        "<strong>Data Processing Agreements:</strong> Contracts with processors include data protection obligations compliant with GDPR Article 28, DPDP Act, LGPD, and equivalent requirements.",
                        "<strong>Sub-processor Transparency:</strong> We maintain a list of sub-processors and notify users of changes as required by applicable law.",
                        "<strong>Regular Reviews:</strong> Third-party security practices are reviewed periodically.",
                        "<strong>Cloud Providers:</strong> We use reputable cloud service providers (AWS, Google Cloud, Azure, or equivalent) with industry-standard security certifications."
                    ]} />

                    {/* Section 10 */}
                    <PolicyBody no={10} title="Compliance & Standards" body={[
                        "PikDB is designed to comply with applicable data protection and security standards:"
                    ]} points={[
                        "<strong>GDPR (EU/UK):</strong> Compliance with General Data Protection Regulation requirements for data security, including Article 32 (Security of Processing).",
                        "<strong>India DPDP Act 2023:</strong> Compliance with Digital Personal Data Protection Act requirements for data security safeguards.",
                        "<strong>India IT Act 2000:</strong> Compliance with Information Technology Act and IT (Reasonable Security Practices and Procedures) Rules 2011.",
                        "<strong>US State Laws:</strong> Compliance with applicable state data security laws including CCPA/CPRA (California).",
                        "<strong>Brazil LGPD:</strong> Compliance with Lei Geral de Proteção de Dados security requirements.",
                        "<strong>Singapore PDPA:</strong> Compliance with Personal Data Protection Act protection obligations.",
                        "<strong>South Africa POPIA:</strong> Compliance with Protection of Personal Information Act security safeguards.",
                        "<strong>Japan APPI:</strong> Compliance with Act on Protection of Personal Information security controls.",
                        "<strong>Australia Privacy Act:</strong> Compliance with Privacy Act 1988 security requirements.",
                        "<strong>ISO 27001:</strong> We follow information security management best practices aligned with ISO 27001 principles.",
                        "<strong>SOC 2:</strong> Our security practices are designed in accordance with SOC 2 Type II trust service criteria."
                    ]} />

                    {/* Section 11 */}
                    <PolicyBody no={11} title="Vulnerability Disclosure" body={[
                        "We encourage responsible disclosure of security vulnerabilities:"
                    ]} points={[
                        "<strong>Report Vulnerabilities:</strong> If you discover a security vulnerability, please report it to support@arkynox.com.",
                        "<strong>Responsible Disclosure:</strong> Please do not publicly disclose vulnerabilities before we have had a reasonable opportunity to address them.",
                        "<strong>Safe Harbor:</strong> We will not take legal action against researchers who discover and report vulnerabilities in good faith, provided no user data is accessed, modified, or deleted.",
                        "<strong>Scope:</strong> Vulnerabilities in PikDB's platform, API, and web applications are in scope. Third-party services are out of scope.",
                        "<strong>Response:</strong> We acknowledge receipt of vulnerability reports within 48 hours and provide updates on remediation progress."
                    ]} />

                    {/* Section 12 */}
                    <PolicyBody no={12} title="User Responsibilities" body={[
                        "Security is a shared responsibility. Users are expected to:"
                    ]} points={[
                        "<strong>Strong Passwords:</strong> Use a strong, unique password for your PikDB account. Do not reuse passwords from other services.",
                        "<strong>Enable 2FA:</strong> Enable two-factor authentication for enhanced account security.",
                        "<strong>Phishing Awareness:</strong> Be vigilant against phishing attempts. PikDB will never ask for your password via email.",
                        "<strong>Account Monitoring:</strong> Regularly review your account activity and report any unauthorized access immediately.",
                        "<strong>Device Security:</strong> Keep your devices, browsers, and operating systems updated with the latest security patches.",
                        "<strong>Secure Connections:</strong> Avoid using PikDB on unsecured public Wi-Fi networks. Use a VPN when connecting from untrusted networks.",
                        "<strong>Reporting:</strong> Report any suspected security issues to support@arkynox.com immediately."
                    ]} />

                    {/* Section 13 */}
                    <PolicyBody no={13} title="Changes & Contact" body={[
                        "We may update this Data Security Policy periodically to reflect changes in our security practices, technology, or regulatory requirements. Material changes will be communicated via our website or email."
                    ]} points={[
                        "<strong>Email:</strong> support@arkynox.com",
                        "<strong>Security Inquiries:</strong> For security-specific inquiries, including vulnerability reports, please email support@arkynox.com with the subject line 'Security Inquiry'.",
                        "<strong>Response Time:</strong> We aim to respond to all security-related inquiries within 48 hours."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
