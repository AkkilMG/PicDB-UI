"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";

export default function AcceptableUsePolicyPage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    
                    {/* Acceptable Use Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Acceptable Use Policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Acceptable Use Policy for PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        Use PikDB responsibly. This policy outlines what is and isn't allowed on our platform.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 4, 2026
                    </p>

                    {/* Section 1 */}
                    <PolicyBody no={1} title="Purpose & Scope" body={[
                        `This Acceptable Use Policy ("AUP") governs your access to and use of PikDB's services, platform, and applications. By using PikDB, you agree to comply with this policy and all applicable laws and regulations.`,
                        "This policy applies to all users, including registered and unregistered users, across all jurisdictions where PikDB operates, including but not limited to: India, United States, United Kingdom, European Union member states, Japan, Australia, Indonesia, Singapore, Germany, France, Mexico, Canada, Brazil, South Africa, United Arab Emirates, Saudi Arabia, and Israel."
                    ]} />

                    {/* Section 2 */}
                    <PolicyBody no={2} title="Prohibited Content" body={[
                        "You may not upload, store, share, or distribute any content that violates applicable laws or infringes on the rights of others. Prohibited content includes, but is not limited to:"
                    ]} points={[
                        "<strong>Child Sexual Abuse Material (CSAM):</strong> Any depiction of minors engaged in sexually explicit conduct is strictly prohibited and will be reported to law enforcement immediately. This violates laws globally, including 18 U.S.C. § 2251 (US), Protection of Children from Sexual Offences Act (India), Sexual Offences Act 2003 (UK), and equivalent legislation in all jurisdictions.",
                        "<strong>Terrorism & Violent Extremism:</strong> Content that promotes, supports, or glorifies terrorism or violent extremism. Prohibited under the Global Internet Forum to Counter Terrorism (GIFCT) framework, EU Counter-Terrorism Directive, and national laws.",
                        "<strong>Non-Consensual Intimate Imagery:</strong> \"Revenge porn\" or any intimate images shared without consent. Violates laws including the Victims of Non-Consensual Intimate Images Act (Canada), Online Safety Act 2023 (UK), and equivalent statutes globally.",
                        "<strong>Hate Speech & Discrimination:</strong> Content that incites violence or hatred against protected groups based on race, ethnicity, religion, gender, sexual orientation, disability, or other protected characteristics. Prohibited under EU Framework Decision 2008/913/JHA, Section 153A of Indian Penal Code, and equivalent laws.",
                        "<strong>Harassment & Bullying:</strong> Content intended to harass, bully, threaten, or intimidate individuals. Violates anti-harassment laws in most jurisdictions.",
                        "<strong>Illegal Content:</strong> Any content that violates applicable laws, including but not limited to: illegal drugs, weapons, human trafficking, extortion, fraud, or other criminal activities.",
                        "<strong>Defamatory Content:</strong> False statements that harm reputation. Violates defamation laws including Defamation Act 2013 (UK), defamation laws across EU member states, and Section 499 of Indian Penal Code.",
                        "<strong>Privacy Violations:</strong> Content that violates others' privacy rights, including doxxing, unauthorized surveillance, or distribution of private information. Violates GDPR (EU), CCPA (California), DPDP Act 2023 (India), LGPD (Brazil), POPIA (South Africa), and equivalent privacy laws.",
                        "<strong>Spam & Misleading Content:</strong> Unsolicited commercial messages, phishing attempts, or content designed to deceive users."
                    ]} />

                    {/* Section 3 */}
                    <PolicyBody no={3} title="Prohibited Conduct" body={[
                        "In addition to prohibited content, the following activities are strictly prohibited:"
                    ]} points={[
                        "<strong>Abuse of API or Quotas:</strong> Exceeding rate limits, storage quotas, or bandwidth allocations. PikDB reserves the right to limit or suspend access for quota abuse.",
                        "<strong>Circumvention of Security Measures:</strong> Attempting to bypass authentication, encryption, access controls, or other security features. Violates the Computer Fraud and Abuse Act (US), Computer Misuse Act 1990 (UK), Information Technology Act 2000 (India), and equivalent cybersecurity laws globally.",
                        "<strong>Reverse Engineering:</strong> Decompiling, disassembling, or reverse engineering any part of the PikDB platform without explicit permission.",
                        "<strong>Automated Scraping or Data Mining:</strong> Using bots, scrapers, or automated tools to collect data from PikDB without authorization. Violates terms of service and potentially copyright/database rights laws.",
                        "<strong>Spam & Unsolicited Communications:</strong> Sending bulk messages, phishing emails, or malicious links through PikDB's sharing features.",
                        "<strong>Impersonation:</strong> Impersonating another person, entity, or PikDB representative. This includes creating fake accounts or using misleading usernames.",
                        "<strong>Malware Distribution:</strong> Uploading or sharing viruses, trojans, ransomware, spyware, or other malicious software. Violates cybercrime laws globally.",
                        "<strong>Fraud & Scams:</strong> Using PikDB for fraudulent activities, including but not limited to: phishing, identity theft, financial fraud, or deceptive practices.",
                        "<strong>Interference with Services:</strong> Launching DDoS attacks, exploiting vulnerabilities, or otherwise disrupting PikDB's services. Violates the Computer Fraud and Abuse Act (US), Computer Misuse Act (UK), Information Technology Act Section 43 (India), and equivalent laws."
                    ]} />

                    {/* Section 4 */}
                    <PolicyBody no={4} title="Intellectual Property Respect" body={[
                        "You must own or have proper licenses for all content you upload to PikDB. PikDB respects intellectual property rights and expects users to do the same."
                    ]} points={[
                        "<strong>Copyright Infringement:</strong> Do not upload copyrighted content without permission from the rights holder. This violates the Digital Millennium Copyright Act (US), Copyright Directive (EU), Copyright Act 1957 (India), Copyright Designs and Patents Act 1988 (UK), and copyright laws in all jurisdictions.",
                        "<strong>Trademark Violations:</strong> Do not upload content that infringes on trademarks or service marks. This includes using logos, brand names, or other trademarked material without authorization.",
                        "<strong>Bulk Infringement:</strong> Systematic or repeated copyright infringement will result in immediate account termination. PikDB implements a repeat infringer policy as required by the DMCA and equivalent laws.",
                        "<strong>Fair Use & Fair Dealing:</strong> Users are responsible for ensuring their use of copyrighted material qualifies as fair use (US), fair dealing (UK, Canada, Australia, India), or equivalent exceptions under applicable law."
                    ]} />

                    {/* Section 5 */}
                    <PolicyBody no={5} title="Storage & Quota Limits" body={[
                        "PikDB provides storage services subject to fair usage policies and quota limits:"
                    ]} points={[
                        "<strong>Fair Usage:</strong> Storage and bandwidth are provided on a fair usage basis. Excessive use that degrades service quality for other users is prohibited.",
                        "<strong>Quota Limits:</strong> Free and paid accounts have specific storage and bandwidth limits. Exceeding these limits may result in service restrictions or additional charges.",
                        "<strong>Large-Scale Uploads:</strong> Bulk uploads exceeding normal usage patterns may be flagged for review. Users engaging in大规模 (large-scale) uploads should contact support to discuss appropriate plans.",
                        "<strong>Inactive Accounts:</strong> Accounts inactive for extended periods may be subject to data deletion. See our Privacy Policy for retention details."
                    ]} />

                    {/* Section 6 */}
                    <PolicyBody no={6} title="Sharing & Distribution" body={[
                        "PikDB provides sharing features for legitimate purposes. Misuse of sharing features is prohibited:"
                    ]} points={[
                        "<strong>Public Sharing:</strong> Do not share links to prohibited content publicly or in ways that encourage widespread distribution of illegal or harmful material.",
                        "<strong>Malicious Distribution:</strong> Do not use PikDB's sharing features to distribute malware, phishing links, or other malicious content.",
                        "<strong>Harassment via Sharing:</strong> Do not share content in ways intended to harass, bully, or threaten individuals.",
                        "<strong>Unauthorized Access:</strong> Do not attempt to access shared content that requires authentication without proper authorization."
                    ]} />

                    {/* Section 7 */}
                    <PolicyBody no={7} title="Encryption & Security Misuse" body={[
                        "PikDB offers encryption features to protect user privacy. These features must not be misused:"
                    ]} points={[
                        "<strong>Illegal Content:</strong> Do not use encryption to conceal illegal content. Encryption does not exempt you from compliance with this policy or applicable laws.",
                        "<strong>Law Enforcement Requests:</strong> PikDB complies with valid legal requests for data, including court orders and subpoenas. Encryption does not prevent lawful data access.",
                        "<strong>Export Controls:</strong> Users are responsible for compliance with encryption export control laws, including the US Export Administration Regulations and equivalent laws in other jurisdictions."
                    ]} />

                    {/* Section 8 */}
                    <PolicyBody no={8} title="Age Restrictions" body={[
                        "PikDB has age restrictions to comply with child protection laws:"
                    ]} points={[
                        "<strong>Minimum Age:</strong> You must be at least 13 years old to use PikDB. In the European Union and United Kingdom, you must be at least 16 years old (or the age of digital consent in your member state, if higher).",
                        "<strong>COPPA Compliance:</strong> PikDB complies with the Children's Online Privacy Protection Act (US). We do not knowingly collect data from children under 13.",
                        "<strong>GDPR Compliance:</strong> PikDB complies with GDPR Article 8 regarding the age of digital consent in EU member states.",
                        "<strong>Parental Consent:</strong> If you are under the applicable age of digital consent in your jurisdiction, you must obtain parental or guardian consent before using PikDB.",
                        "<strong>Age Verification:</strong> PikDB reserves the right to request age verification and suspend accounts that cannot verify they meet age requirements."
                    ]} />

                    {/* Section 9 */}
                    <PolicyBody no={9} title="Reporting Violations" body={[
                        "If you encounter content or conduct that violates this policy, please report it immediately:"
                    ]} points={[
                        "<strong>Email:</strong> Report violations to support@arkynox.com with details about the violation.",
                        "<strong>In-Platform Reporting:</strong> Use the reporting features within PikDB to flag problematic content.",
                        "<strong>Law Enforcement:</strong> For illegal content (especially CSAM), we will report to appropriate law enforcement agencies including the National Center for Missing & Exploited Children (NCMEC) in the US, and equivalent agencies globally.",
                        "<strong>Response Time:</strong> We aim to review reports within 24-48 hours and take appropriate action.",
                        "<strong>Anonymity:</strong> Reports can be made anonymously where permitted by law. We protect reporter identities to the extent legally permissible."
                    ]} />

                    {/* Section 10 */}
                    <PolicyBody no={10} title="Jurisdictional Compliance" body={[
                        "PikDB operates globally and complies with applicable laws in each jurisdiction. Key legal frameworks include:"
                    ]} details={[
                        { title: "India", body: "Compliance with Information Technology Act 2000, DPDP Act 2023, Copyright Act 1957, and IT (Intermediary Guidelines & Digital Media Ethics Code) Rules 2021." },
                        { title: "United States", body: "Compliance with DMCA, COPPA, CCPA/CPRA, CFAA, Section 230 of Communications Decency Act, and applicable state laws." },
                        { title: "European Union", body: "Compliance with GDPR, ePrivacy Directive, Digital Services Act (DSA), Digital Markets Act (DMA), and DSM Copyright Directive." },
                        { title: "United Kingdom", body: "Compliance with Data Protection Act 2018, UK GDPR, Copyright Designs and Patents Act 1988, and Online Safety Act 2023." },
                        { title: "Japan", body: "Compliance with Act on Protection of Personal Information (APPI), Copyright Act, and Act on Improvement of Use Environment of Electronic Commerce." },
                        { title: "Australia", body: "Compliance with Privacy Act 1988, Copyright Act 1968, Australian Consumer Law, and Online Safety Act 2021." },
                        { title: "Indonesia", body: "Compliance with Personal Data Protection Law 2022, Information and Electronic Transactions (ITE) Law, and Copyright Law No. 28/2014." },
                        { title: "Singapore", body: "Compliance with Personal Data Protection Act (PDPA), Copyright Act 2021, and Computer Misuse Act." },
                        { title: "Germany", body: "Compliance with Bundesdatenschutzgesetz (BDSG), Telemediengesetz (TMG), and Urheberrechtsgesetz (Copyright Act)." },
                        { title: "France", body: "Compliance with Loi Informatique et Libertés, Code de la propriété intellectuelle, and CNIL guidelines." },
                        { title: "Mexico", body: "Compliance with Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP) and Federal Copyright Law." },
                        { title: "Canada", body: "Compliance with PIPEDA, Copyright Modernization Act, CASL, and provincial privacy laws." },
                        { title: "Brazil", body: "Compliance with Lei Geral de Proteção de Dados (LGPD - Law 13.709/2018) and Copyright Law (Lei 9.610/98)." },
                        { title: "South Africa", body: "Compliance with Protection of Personal Information Act (POPIA), Copyright Act 1978, and Electronic Communications and Transactions Act." },
                        { title: "United Arab Emirates", body: "Compliance with Federal Decree-Law No. 45/2021 on Data Protection and Federal Law No. 7/2004 on Copyright." },
                        { title: "Saudi Arabia", body: "Compliance with Personal Data Protection Law (PDPL) and Copyright Regulations 2003." },
                        { title: "Israel", body: "Compliance with Privacy Protection Law 5741-1981 and Copyright Law 5768-2007." }
                    ]} />

                    {/* Section 11 */}
                    <PolicyBody no={11} title="Enforcement Actions" body={[
                        "Violations of this Acceptable Use Policy may result in enforcement actions, including:"
                    ]} points={[
                        "<strong>Warnings:</strong> Written notice of policy violations with opportunity to remedy.",
                        "<strong>Content Removal:</strong> Removal of content that violates this policy.",
                        "<strong>Account Restrictions:</strong> Temporary limitations on upload, sharing, or other features.",
                        "<strong>Temporary Suspension:</strong> Temporary loss of account access for serious or repeated violations.",
                        "<strong>Permanent Ban:</strong> Permanent termination of account access for severe violations or repeated offenses.",
                        "<strong>Law Enforcement Referral:</strong> For illegal content or activities, we will report to appropriate law enforcement agencies."
                    ]} />

                    {/* Section 12 */}
                    <PolicyBody no={12} title="Changes to This Policy" body={[
                        "We may update this Acceptable Use Policy from time to time to reflect changes in laws, regulations, or our services. We will notify users of material changes via email or through our website. Continued use of PikDB after updates constitutes acceptance of the revised policy."
                    ]} />

                    {/* Section 13 */}
                    <PolicyBody no={13} title="Contact Us" body={[
                        "If you have questions about this Acceptable Use Policy, need to report a violation, or require clarification, please contact us:"
                    ]} points={[
                        "<strong>Email:</strong> support@arkynox.com",
                        "<strong>Response Time:</strong> We aim to respond to all inquiries within 48 hours."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
