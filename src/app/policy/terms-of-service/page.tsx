"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";


export default function TermsOfServicePage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    
                    {/* Terms & Conditions Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Terms of Service
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Terms of Service for PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        By using PikDB, you agree to the following terms and conditions.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 4, 2026
                    </p>

                    {/* Section */}
                    <PolicyBody no={1} title="Acceptance of Terms" body={[
                        `By accessing or using PikDB ("the Platform", "the Services"), operated by Arkynox ("we", "us", "our"), you agree to be bound by these Terms of Service ("Terms"), our Privacy Policy, our Acceptable Use Policy, our Data Security Policy, our Copyright & Takedown Policy, and our Enforcement Policy (collectively, the "Agreements"). If you do not agree to all of these Agreements, please do not use our Services.`
                    ]} />

                    {/* Section */}
                    <PolicyBody no={2} title="Use of Services" body={[
                        "PikDB provides a cloud-based storage platform for images, offering encryption, sharing, and security features. By using our Services, you agree to:"
                    ]} points={[
                        "Use PikDB only for lawful purposes and in compliance with all applicable laws and regulations.",
                        "Not upload, store, or share illegal, harmful, or copyrighted content without permission.",
                        "Not engage in abusive, fraudulent, or unauthorized activities as described in our Acceptable Use Policy.",
                        "Comply with all applicable laws and regulations in your jurisdiction.",
                        "Not exceed your storage quotas or abuse platform resources.",
                        "Not attempt to circumvent security measures or access controls.",
                        "Accept responsibility for all content you upload and share through the platform."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={3} title="User Accounts & Security" body={[
                        "To access certain features, you may need to create an account. You are responsible for maintaining the confidentiality of your login credentials and ensuring account security."
                    ]} points={[
                        "You must provide accurate and complete account information and keep it updated.",
                        "You are responsible for all activities that occur under your account.",
                        "You must notify us immediately of any unauthorized access to your account at support@arkynox.com.",
                        "You must be at least 13 years old to create an account (16 years old in the EU/UK).",
                        "You are responsible for maintaining the security of your password and enabling two-factor authentication where available.",
                        "We reserve the right to suspend or terminate accounts that contain false or misleading information."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={4} title="Uploaded Content & Rights" body={[
                        "By uploading content to PikDB, you retain all ownership rights to your images. PikDB only owns the software platform itself and does not claim any ownership over user-uploaded content."
                    ]} points={[
                        "PikDB does not own, claim ownership, or have any proprietary rights to your uploaded content.",
                        "We only provide the software platform for storage and sharing services.",
                        "You are solely responsible for ensuring you have the rights to any uploaded content.",
                        "You must not upload copyrighted, illegal, or unauthorized content without proper authorization.",
                        "By uploading content, you grant PikDB a limited, non-exclusive license to host, store, and transmit your content solely for the purpose of providing our services.",
                        "If any content violates rights or laws, please contact us immediately at support@arkynox.com and we will swiftly remove it.",
                        "Due to the anonymous nature of our platform, user tracing can be challenging, but we are committed to content removal upon legitimate requests.",
                        "Refer to our Copyright & Takedown Policy for detailed procedures regarding intellectual property claims."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={5} title="Prohibited Activities" body={[
                        "You agree not to engage in any of the following activities while using PikDB. For a complete list, please refer to our Acceptable Use Policy:"
                    ]} points={[
                        "Uploading or sharing illegal, harmful, or offensive content, including but not limited to CSAM, terrorism-related content, non-consensual intimate imagery, and hate speech.",
                        "Attempting to hack, exploit, reverse engineer, or disrupt the platform.",
                        "Using PikDB for fraudulent, malicious, or unethical purposes.",
                        "Violating any applicable data protection, copyright, or intellectual property laws.",
                        "Abusing API rate limits, storage quotas, or platform resources.",
                        "Distributing malware, phishing links, or other malicious content.",
                        "Impersonating other users, entities, or PikDB representatives.",
                        "Using automated tools to scrape, mine, or collect data without authorization."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={6} title="Data Storage & Retention" body={[
                        "PikDB provides storage for images with encryption and security measures. Please refer to our Data Security Policy for detailed information about our security practices."
                    ]} points={[
                        "We implement industry-standard encryption (AES-256 at rest, TLS 1.3 in transit) to protect your data.",
                        "We are not responsible for data loss due to unforeseen circumstances. Users should maintain their own backups.",
                        "Deleted images are usually permanently removed within 30 days.",
                        "Users can request account deletion, which removes all associated data unless required by law.",
                        "Data may be stored in multiple jurisdictions to ensure redundancy and performance.",
                        "We comply with data retention requirements under GDPR, DPDP Act, CCPA, LGPD, and other applicable data protection laws."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={7} title="Service Availability & Modifications" body={[
                        "We strive to maintain high availability but do not guarantee uninterrupted access to PikDB."
                    ]} points={[
                        "We may modify, suspend, or discontinue Services or any features at any time with reasonable notice where possible.",
                        "Scheduled maintenance windows will be announced where feasible.",
                        "We do not guarantee specific uptime percentages but target 99.5% monthly availability.",
                        "Force majeure events, third-party service failures, and security incidents may affect availability.",
                        "We are not liable for service interruptions beyond our reasonable control."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={8} title="Content Responsibility & Platform Disclaimer" body={[
                        "PikDB is a software platform only. We do not own, review, or control user-uploaded content:"
                    ]} points={[
                        "All uploaded content remains the sole property and responsibility of the uploader.",
                        "PikDB acts only as a neutral technology platform providing storage and sharing services.",
                        "We do not monitor, review, or approve content before or after upload, except where required by law.",
                        "Users are fully responsible for compliance with all applicable laws regarding their content.",
                        "If you believe content violates your rights, contact us at support@arkynox.com for swift removal.",
                        "Due to our platform's anonymous features, user identification may be limited.",
                        "Legal disputes regarding content should be addressed with the content owner, not PikDB.",
                        "We will assist in legitimate content removal requests but are not liable for user-generated content.",
                        "Our content moderation practices are described in our Enforcement Policy."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={9} title="Limitation of Liability & Content Disclaimer" body={[
                        "To the maximum extent permitted by applicable law, PikDB and its owners, employees, and partners shall not be held liable for:"
                    ]} points={[
                        "Loss of data or service disruptions.",
                        "Unauthorized access or security breaches beyond our control.",
                        "Any damages resulting from the use or inability to use our Services.",
                        "Any content uploaded by users — we are not responsible for user-generated content.",
                        "Legal issues arising from user-uploaded content as we do not own or control such content.",
                        "Any legal actions should be directed towards the content owner, not PikDB platform.",
                        "We will cooperate in content removal requests but cannot be held liable for user content.",
                        "Indirect, incidental, consequential, special, or exemplary damages.",
                        "Total liability shall not exceed the amount paid by you for the Services in the twelve (12) months preceding the claim."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={10} title="Governing Law & Dispute Resolution" body={[
                        "These Terms shall be governed by and construed in accordance with applicable laws. Disputes shall be resolved as follows:"
                    ]} details={[
                        { title: "Informal Resolution", body: "Before initiating any formal dispute, you agree to first contact us at support@arkynox.com to attempt informal resolution. We will attempt to resolve the dispute within 30 days of receiving your notice." },
                        { title: "India", body: "For users in India, these Terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of the courts in India, subject to mandatory arbitration provisions under the Arbitration and Conciliation Act 1996." },
                        { title: "United States", body: "For users in the United States, these Terms are governed by applicable federal law and the laws of the applicable state. Disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association (AAA), except for claims within the jurisdiction of small claims courts." },
                        { title: "European Union & United Kingdom", body: "For users in the EU and UK, these Terms are governed by applicable EU/UK law. Nothing in these Terms limits your right to bring proceedings in your local courts under Article 18 of the Brussels I Regulation (Recast) or equivalent UK law. You benefit from any mandatory consumer protection laws in your member state." },
                        { title: "Other Jurisdictions", body: "For users in other jurisdictions, these Terms are governed by applicable local laws. Disputes shall be resolved through the courts of competent jurisdiction in the user's country of residence, unless otherwise required by applicable law." }
                    ]} />

                    {/* Section */}
                    <PolicyBody no={11} title="Severability" body={[
                        "If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such provision shall be modified to the minimum extent necessary to make it valid and enforceable, or if modification is not possible, it shall be severed from these Terms. The remaining provisions shall continue in full force and effect."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={12} title="Force Majeure" body={[
                        "PikDB shall not be liable for any delay or failure to perform its obligations under these Terms if such delay or failure results from causes beyond our reasonable control, including but not limited to: natural disasters, acts of government, war, terrorism, civil unrest, pandemics, power outages, internet outages, third-party service failures, strikes or labor disputes, or any other force majeure event. We will use reasonable efforts to notify you of any such event and to resume performance."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={13} title="Waiver" body={[
                        "No waiver or failure to enforce any provision of these Terms on one occasion shall be deemed a waiver of any other provision or of such provision on any other occasion. Our failure to enforce any right under these Terms does not constitute a waiver of that right. All waivers must be in writing to be effective."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={14} title="Termination of Use" body={[
                        "We reserve the right to suspend or terminate your access to PikDB if you violate these terms. Please refer to our Enforcement Policy for details on our enforcement procedures."
                    ]} points={[
                        "You may terminate your account at any time by requesting deletion at support@arkynox.com.",
                        "We may suspend or terminate accounts for violations of these Terms, our Acceptable Use Policy, or any other applicable policy.",
                        "Upon termination, your right to use the Services ceases immediately.",
                        "Content may be deleted within 30 days of termination, subject to legal retention requirements.",
                        "Provisions that by their nature should survive termination shall remain in effect, including limitations of liability and dispute resolution provisions."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={15} title="Changes to Terms" body={[
                        "We may update these Terms of Service from time to time. We will notify users of material changes via email or through our website at least 30 days before changes take effect. Continued use of PikDB after the effective date of any revision constitutes acceptance of the revised terms. If you do not agree to the updated Terms, you must discontinue use of the Services."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={16} title="Related Policies" body={[
                        "These Terms of Service should be read in conjunction with our other policies, all of which form part of the Agreements between you and PikDB:"
                    ]} points={[
                        "<strong>Privacy Policy:</strong> Describes how we collect, use, and protect your personal data.",
                        "<strong>Acceptable Use Policy:</strong> Outlines what is and isn't allowed on our platform.",
                        "<strong>Data Security Policy:</strong> Describes our security measures and your responsibilities.",
                        "<strong>Copyright & Takedown Policy:</strong> Explains how we handle copyright claims and takedown requests.",
                        "<strong>Enforcement Policy:</strong> Describes how we enforce our policies and handle violations.",
                        "<strong>Cookies Policy:</strong> Explains how we use cookies and tracking technologies."
                    ]} />

                    {/* Section */}
                    <PolicyBody no={17} title="Contact Us" body={[
                        "If you have questions about these Terms of Service or need to report content issues, please contact us at support@arkynox.com."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
