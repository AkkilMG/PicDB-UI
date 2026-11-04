"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";
import PrivacyPolicyTable from "@/components/policy/table";

export default function CookiesPolicyPage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    {/* Cookies Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Cookies Policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        How we use cookies at PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        This Cookies Policy explains how PikDB uses cookies and similar tracking technologies to enhance user experience and functionality.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 4, 2026
                    </p>

                    {/* Body */}
                    <p className="mb-8">
                        At <strong>PikDB</strong>, operated by Arkynox, we use cookies and similar technologies to improve your experience, track preferences, and enhance security. This Cookies Policy provides detailed information on how and why we use cookies, what choices you have, and how this policy complies with data protection laws across all jurisdictions where we operate.
                    </p>

                    {/* Section 1 */}
                    <PolicyBody no={1} title="What Are Cookies?" body={[
                        "Cookies are small text files stored on your device (computer, tablet, or mobile) when you visit a website. They help websites remember your preferences, maintain your session, and improve site functionality. Cookies are widely used across the internet to make websites work more efficiently and provide information to website owners."
                    ]} />

                    {/* Section 2 */}
                    <PolicyBody no={2} title="Types of Cookies We Use" body={[
                        "We use the following types of cookies to provide and enhance our services:"
                    ]} details={[
                        { title: "Essential Cookies (Strictly Necessary)", body: "These cookies are required for core website functions and cannot be disabled. They enable basic features like page navigation, authentication, and session management. Without these cookies, the website cannot function properly." },
                        { title: "Preference Cookies", body: "These cookies remember your settings and preferences for a personalized experience, such as language preferences, theme settings, and display options." },
                        { title: "Analytics Cookies", body: "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. We use these to improve our services and user experience." },
                        { title: "Security Cookies", body: "These cookies help protect your account and data by detecting fraud, preventing unauthorized access, and enforcing security policies. They are essential for maintaining the security of our platform." }
                    ]} />

                    {/* Section 3 */}
                    <PolicyBody no={3} title="Detailed Cookie List" body={[
                        "The following table describes the specific cookies we use, their purpose, and their duration:"
                    ]} />

                    {/* Essential Cookies Table */}
                    <PrivacyPolicyTable 
                        title="Essential Cookies"
                        headings={["Cookie Name", "Provider", "Purpose", "Duration"]}
                        tables={[
                            { title: "session_id", body: "PikDB — Maintains your authenticated session. This cookie is required for login and account access. Deleted when you close your browser or log out." },
                            { title: "csrf_token", body: "PikDB — Prevents cross-site request forgery attacks. Ensures that form submissions originate from our website. Session-based." },
                            { title: "auth_token", body: "PikDB — Secure authentication token for API access. HttpOnly and Secure flagged. Expires after 24 hours of inactivity." },
                            { title: "cookie_consent", body: "PikDB — Records your cookie consent preferences so we don't repeatedly ask. Expires after 12 months." }
                        ]}
                    />

                    <div className="mt-6 mb-6"></div>

                    {/* Preference Cookies Table */}
                    <PrivacyPolicyTable 
                        title="Preference Cookies"
                        headings={["Cookie Name", "Provider", "Purpose", "Duration"]}
                        tables={[
                            { title: "theme", body: "PikDB — Stores your preferred color theme (light/dark). Expires after 12 months." },
                            { title: "language", body: "PikDB — Stores your preferred language setting. Expires after 12 months." },
                            { title: "display_density", body: "PikDB — Stores your preferred display density (compact/comfortable). Expires after 12 months." }
                        ]}
                    />

                    <div className="mt-6 mb-6"></div>

                    {/* Analytics Cookies Table */}
                    <PrivacyPolicyTable 
                        title="Analytics Cookies"
                        headings={["Cookie Name", "Provider", "Purpose", "Duration"]}
                        tables={[
                            { title: "_ga", body: "Google Analytics — Distinguishes unique users. Assigns a randomly generated client ID. Expires after 2 years." },
                            { title: "_ga_*", body: "Google Analytics 4 — Tracks page views and user interactions. Expires after 2 years." },
                            { title: "_gid", body: "Google Analytics — Distinguishes users on a daily basis. Expires after 24 hours." },
                            { title: "_gat", body: "Google Analytics — Throttles request rate to limit data collection on high-traffic sites. Expires after 1 minute." }
                        ]}
                    />

                    <div className="mt-6 mb-6"></div>

                    {/* Security Cookies Table */}
                    <PrivacyPolicyTable 
                        title="Security Cookies"
                        headings={["Cookie Name", "Provider", "Purpose", "Duration"]}
                        tables={[
                            { title: "rate_limit", body: "PikDB — Tracks API request rates to enforce rate limiting and prevent abuse. Session-based." },
                            { title: "login_attempts", body: "PikDB — Counts failed login attempts to trigger account lockout protection. Expires after 30 minutes." },
                            { title: "security_check", body: "PikDB — Records completed security verifications (e.g., CAPTCHA) to reduce friction for legitimate users. Expires after 24 hours." }
                        ]}
                    />

                    <div className="mt-6 mb-6"></div>

                    {/* Section 4 */}
                    <PolicyBody no={4} title="Cookie Consent Mechanism" body={[
                        "We respect your right to choose which cookies are set on your device:"
                    ]} points={[
                        "<strong>Cookie Banner:</strong> On your first visit to PikDB, we display a cookie consent banner that explains our use of cookies and allows you to accept, reject, or customize your cookie preferences.",
                        "<strong>Granular Consent:</strong> You can choose to accept only essential cookies (which cannot be disabled) or also accept preference and analytics cookies. Security cookies are always enabled as they are essential for platform safety.",
                        "<strong>Withdrawing Consent:</strong> You can change your cookie preferences at any time through the cookie settings in your account or by clearing cookies in your browser.",
                        "<strong>Re-consent:</strong> We may ask you to re-consent to cookies if our cookie practices change significantly or if your consent has expired."
                    ]} />

                    {/* Section 5 */}
                    <PolicyBody no={5} title="Jurisdiction-Specific Cookie Requirements" body={[
                        "We comply with cookie consent requirements in all jurisdictions where we operate:"
                    ]} details={[
                        { title: "European Union (GDPR & ePrivacy Directive)", body: "Under the ePrivacy Directive (Article 5(3)) and GDPR, we must obtain your prior, informed consent before setting non-essential cookies. We use a cookie consent mechanism that requires affirmative action (opt-in) for analytics and preference cookies. Essential cookies are exempt from consent requirements.", points: [
                            "You may withdraw consent at any time without affecting the lawfulness of prior processing.",
                            "We do not set non-essential cookies until you have provided affirmative consent.",
                            "Consent is specific, informed, and freely given."
                        ]},
                        { title: "United Kingdom (UK GDPR & PECR)", body: "Under the Privacy and Electronic Communications Regulations (PECR) and UK GDPR, we follow similar requirements to the EU. Prior consent is required for non-essential cookies." },
                        { title: "United States (CCPA/CPRA & State Laws)", body: "Under the California Consumer Privacy Act (as amended by CPRA) and similar state laws, we provide a 'Do Not Sell or Share My Personal Information' option. While the US does not have a federal cookie consent law, we follow best practices and provide opt-out mechanisms for tracking." },
                        { title: "India (DPDP Act 2023)", body: "Under the Digital Personal Data Protection Act, 2023, we obtain your consent before processing personal data through cookies. You may withdraw consent at any time." },
                        { title: "Brazil (LGPD)", body: "Under Lei Geral de Proteção de Dados, we obtain consent for non-essential cookies and provide clear information about their use." },
                        { title: "Canada (PIPEDA & CASL)", body: "Under PIPEDA and the Canadian Anti-Spam Legislation (CASL), we obtain consent for the installation of cookies, except for essential cookies necessary for the operation of our website." },
                        { title: "Australia (Privacy Act & Spam Act)", body: "We follow the Australian Privacy Principles and the Spam Act 2003, providing clear information about cookies and respecting user preferences." },
                        { title: "Singapore (PDPA)", body: "Under the Personal Data Protection Act, we obtain consent for cookies that collect personal data and provide clear information about their purpose." },
                        { title: "South Africa (POPIA)", body: "Under the Protection of Personal Information Act, we comply with conditions for lawful processing of personal information collected through cookies." },
                        { title: "Japan (APPI)", body: "Under the Act on Protection of Personal Information, we provide clear information about cookies and respect user choices." }
                    ]} />

                    {/* Section 6 */}
                    <PolicyBody no={6} title="Do Not Track & Global Privacy Controls" body={[
                        "Some browsers and privacy extensions send 'Do Not Track' (DNT) signals or use Global Privacy Control (GPC) to indicate your preference not to be tracked."
                    ]} points={[
                        "<strong>DNT Signals:</strong> We respect Do Not Track signals from browsers that support this standard. When we detect a DNT signal, we disable non-essential tracking cookies.",
                        "<strong>Global Privacy Control (GPC):</strong> We recognize GPC signals as a valid expression of your right to opt out of the sale or sharing of personal information under applicable laws like CCPA/CPRA.",
                        "<strong>Browser Settings:</strong> You can also configure your browser to block all cookies or only allow first-party cookies. See the section below on managing cookies for details.",
                        "<strong>Limitations:</strong> Not all browsers send DNT signals consistently, and standards for interpreting these signals are still evolving. We follow industry best practices in our interpretation."
                    ]} />

                    {/* Section 7 */}
                    <PolicyBody no={7} title="How to Manage Cookies" body={[
                        "You can control and manage cookies through your browser settings and our cookie preferences center:"
                    ]} points={[
                        "<strong>Browser Settings:</strong> Most browsers allow you to view, manage, delete, and block cookies. Check your browser's help documentation for specific instructions.",
                        "<strong>View & Delete:</strong> You can view and delete stored cookies through your browser's privacy or security settings.",
                        "<strong>Block Cookies:</strong> You can block all cookies or specific types of cookies (e.g., third-party cookies only).",
                        "<strong>Site Preferences:</strong> You can set cookie preferences for specific websites, allowing cookies from trusted sites while blocking others.",
                        "<strong>Incognito/Private Mode:</strong> Browsing in incognito or private mode typically does not persist cookies after the session ends.",
                        "<strong>Third-Party Opt-Outs:</strong> For Google Analytics, you can install the <a href='https://tools.google.com/dlpage/gaoptout' target='_blank' rel='noopener noreferrer' style='text-decoration:underline'>Google Analytics Opt-out Browser Add-on</a>."
                    ]} />

                    <p className="text-ink-soft mb-8">
                        <strong>Important:</strong> Disabling cookies may impact the functionality of PikDB. Essential cookies cannot be disabled without breaking core features. If you disable preference or analytics cookies, some personalized features may not work as expected.
                    </p>

                    {/* Section 8 */}
                    <PolicyBody no={8} title="Third-Party Cookies" body={[
                        "We may use third-party services that set their own cookies:"
                    ]} points={[
                        "<strong>Google Analytics:</strong> We use Google Analytics to track and analyze website traffic. Google sets cookies (_ga, _ga_*, _gid, _gat) to collect usage data. Google's use of data is governed by <a href='https://policies.google.com/privacy' target='_blank' rel='noopener noreferrer' style='text-decoration:underline'>Google's Privacy Policy</a>.",
                        "<strong>Cloud Providers:</strong> Our hosting providers may set cookies for load balancing, CDN caching, and security purposes.",
                        "<strong>Payment Processors:</strong> If you make payments, our payment processor may set cookies to facilitate secure transactions.",
                        "<strong>Third-Party Responsibility:</strong> We do not control third-party cookies. Please review the privacy policies of these third parties for information about their cookie practices."
                    ]} />

                    {/* Section 9 */}
                    <PolicyBody no={9} title="Content Disclaimer" body={[
                        "Important: PikDB is a software platform only. We do not own or control user-uploaded content:"
                    ]} points={[
                        "All uploaded content remains the property of the uploader.",
                        "PikDB is not responsible for user-generated content.",
                        "For content issues, contact support@arkynox.com for swift removal.",
                        "Legal disputes regarding content should be addressed with content owners, not PikDB platform."
                    ]} />

                    {/* Section 10 */}
                    <PolicyBody no={10} title="Changes to This Cookies Policy" body={[
                        "We may update this Cookies Policy periodically to reflect changes in our cookie practices, technology, or legal requirements. Changes will be posted on this page, and we encourage you to review it regularly. The 'Updated' date at the top reflects the date of the most recent revision. Material changes will be communicated via our website or email notification."
                    ]} />

                    {/* Section 11 */}
                    <PolicyBody no={11} title="Contact Us" body={[
                        "If you have any questions about our Cookies Policy, need to report content issues, or want to exercise your cookie-related rights, contact us:"
                    ]} points={[
                        "<strong>Email:</strong> support@arkynox.com",
                        "<strong>Subject:</strong> Use 'Cookies Policy Inquiry' for cookie-specific questions.",
                        "<strong>Response Time:</strong> We aim to respond within 48 hours.",
                        "<strong>Supervisory Authorities:</strong> If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
