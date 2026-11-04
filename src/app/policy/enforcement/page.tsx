"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";

export default function EnforcementPolicyPage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    
                    {/* Enforcement Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Enforcement Policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Enforcement Policy for PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        How PikDB enforces its policies, handles violations, and protects users and the platform.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 4, 2026
                    </p>

                    {/* Section 1 */}
                    <PolicyBody no={1} title="Purpose & Principles" body={[
                        "This Enforcement Policy describes how PikDB, operated by Arkynox, enforces its Terms of Service, Acceptable Use Policy, and all other applicable policies. Our enforcement approach is guided by the following principles:"
                    ]} points={[
                        "<strong>Fairness:</strong> Enforcement actions are applied consistently and proportionally to the severity of violations.",
                        "<strong>Transparency:</strong> We strive to be transparent about our enforcement actions, policies, and decision-making processes.",
                        "<strong>Due Process:</strong> Users have the opportunity to appeal enforcement decisions through our appeals process.",
                        "<strong>Proportionality:</strong> Enforcement actions are proportional to the nature, severity, and context of the violation.",
                        "<strong>Safety First:</strong> When user safety is at risk, we may take immediate action to protect users, including content removal and account suspension.",
                        "<strong>Legal Compliance:</strong> Enforcement actions comply with applicable laws and regulations in all jurisdictions where PikDB operates."
                    ]} />

                    {/* Section 2 */}
                    <PolicyBody no={2} title="How We Detect Violations" body={[
                        "PikDB uses multiple methods to detect policy violations:"
                    ]} points={[
                        "<strong>User Reports:</strong> Users can report content or conduct they believe violates our policies using the in-platform reporting tools or by contacting support@arkynox.com.",
                        "<strong>Automated Systems:</strong> We use automated detection systems including hash-matching for known illegal content (e.g., CSAM via hash databases), content moderation algorithms, and spam detection systems.",
                        "<strong>Legal Notices:</strong> We receive and process legal notices including copyright takedown requests (DMCA, EU Copyright Directive), court orders, and law enforcement requests.",
                        "<strong>Manual Review:</strong> Our moderation team conducts manual reviews of reported content and may proactively review content in certain contexts.",
                        "<strong>Third-Party Notifications:</strong> Trusted flaggers, government agencies, and civil society organizations may notify us of violations.",
                        "<strong>Internal Detection:</strong> Security monitoring systems may detect patterns of abuse, fraud, or unauthorized access."
                    ]} />

                    {/* Section 3 */}
                    <PolicyBody no={3} title="Enforcement Actions (Graduated Response)" body={[
                        "PikDB employs a graduated enforcement model. The specific action taken depends on the severity and nature of the violation, the user's history, and applicable legal requirements:"
                    ]} details={[
                        { title: "3.1 Verbal Warning", body: "For minor first-time violations, users may receive a verbal or written warning:", points: [
                            "Explanation of the violation and relevant policy",
                            "Guidance on how to comply with policies going forward",
                            "No immediate restriction on account features",
                            "Warning is recorded in the user's account history"
                        ]},
                        { title: "3.2 Written Warning", body: "For more significant violations or repeated minor violations:", points: [
                            "Formal written notice of the violation",
                            "Requirement to remove violating content within a specified timeframe",
                            "Clear explanation of potential consequences for further violations",
                            "Recorded in the user's account history"
                        ]},
                        { title: "3.3 Content Removal", body: "Content that violates our policies may be removed:", points: [
                            "The violating content is removed or access is disabled",
                            "The user is notified of the removal and the reason",
                            "The user may appeal the removal through our appeals process",
                            "For illegal content (e.g., CSAM), removal is immediate and may be accompanied by law enforcement notification"
                        ]},
                        { title: "3.4 Account Restrictions", body: "Temporary limitations may be placed on account features:", points: [
                            "Upload restrictions (temporary inability to upload new content)",
                            "Sharing restrictions (temporary inability to share content publicly)",
                            "Group restrictions (temporary limitations on group or album features)",
                            "Feature limitations (specific features disabled temporarily)",
                            "Duration varies based on severity (24 hours to 30 days)"
                        ]},
                        { title: "3.5 Temporary Suspension", body: "For serious or repeated violations, accounts may be temporarily suspended:", points: [
                            "Complete loss of access to the account for a defined period",
                            "Existing content may be hidden or inaccessible",
                            "Duration varies based on severity (7 days to 90 days)",
                            "Reinstatement may require agreement to policy terms or other conditions"
                        ]},
                        { title: "3.6 Permanent Ban", body: "For the most severe violations or repeated offenses, accounts may be permanently banned:", points: [
                            "Complete and permanent termination of account access",
                            "All account data may be deleted",
                            "Banned accounts cannot be reinstated",
                            "Users who create new accounts after being banned may face immediate termination of the new account",
                            "IP addresses and device identifiers may be blocked"
                        ]}
                    ]} />

                    {/* Section 4 */}
                    <PolicyBody no={4} title="Violation Severity Levels" body={[
                        "Violations are categorized by severity to guide enforcement decisions:"
                    ]} details={[
                        { title: "Minor Violations", body: "Low-severity violations that cause limited harm:", points: [
                            "First-time minor spam",
                            "Inappropriate usernames",
                            "Low-level policy misunderstandings",
                            "Result: Warning (verbal or written)"
                        ]},
                        { title: "Moderate Violations", body: "Violations that cause measurable harm or violate clear policies:", points: [
                            "Repeated spam after warning",
                            "Harassment or bullying",
                            "Copyright infringement (first offense)",
                            "Moderate policy violations",
                            "Result: Content removal + written warning or account restriction"
                        ]},
                        { title: "Severe Violations", body: "High-severity violations that cause significant harm:", points: [
                            "Hate speech or discriminatory content",
                            "Distribution of non-consensual intimate imagery",
                            "Repeated copyright infringement",
                            "Attempts to circumvent security measures",
                            "Malware distribution",
                            "Result: Immediate content removal + temporary suspension"
                        ]},
                        { title: "Critical Violations", body: "The most severe violations requiring immediate action:", points: [
                            "Child Sexual Abuse Material (CSAM)",
                            "Terrorism or violent extremism content",
                            "Active threats of violence",
                            "Large-scale illegal activity",
                            "Result: Immediate permanent ban + law enforcement referral + data preservation"
                        ]}
                    ]} />

                    {/* Section 5 */}
                    <PolicyBody no={5} title="Appeals Process" body={[
                        "Users have the right to appeal enforcement decisions they believe were made in error:"
                    ]} points={[
                        "<strong>Eligibility:</strong> Users who have received a written warning, had content removed, received account restrictions, or been temporarily suspended may appeal the decision.",
                        "<strong>How to Appeal:</strong> Submit an appeal to support@arkynox.com within 30 days of the enforcement action. Include your account details, the enforcement action being appealed, and the reasons you believe the decision was incorrect.",
                        "<strong>Review Process:</strong> Appeals are reviewed by a member of our moderation team who was not involved in the original decision. In complex cases, appeals may be reviewed by a panel.",
                        "<strong>Timeline:</strong> We aim to respond to appeals within 14 business days. Complex cases may take longer, and we will notify you of any delays.",
                        "<strong>Outcomes:</strong> Appeals may result in: (a) the original decision being upheld, (b) the enforcement action being reduced or modified, or (c) the enforcement action being reversed.",
                        "<strong>Final Decision:</strong> Appeals decisions are final. If your appeal is denied, you may contact us for further information but additional appeals will not be considered.",
                        "<strong>Permanent Bans:</strong> Permanent bans are generally not subject to appeal, except in cases where new evidence demonstrates the ban was issued in clear error."
                    ]} />

                    {/* Section 6 */}
                    <PolicyBody no={6} title="Repeat Offenses" body={[
                        "Users with a history of violations face escalating consequences:"
                    ]} points={[
                        "<strong>Escalation Matrix:</strong> Each subsequent violation within a rolling 12-month period results in more severe enforcement actions.",
                        "<strong>First Offense:</strong> Warning (for minor violations) or content removal (for moderate+ violations).",
                        "<strong>Second Offense:</strong> Written warning or account restriction.",
                        "<strong>Third Offense:</strong> Temporary suspension.",
                        "<strong>Fourth Offense:</strong> Extended suspension or permanent ban.",
                        "<strong>Zero Tolerance:</strong> Critical violations (CSAM, terrorism) result in immediate permanent ban regardless of history.",
                        "<strong>Cross-Account Tracking:</strong> We track violations across multiple accounts operated by the same individual. Creating new accounts to evade enforcement is itself a violation."
                    ]} />

                    {/* Section 7 */}
                    <PolicyBody no={7} title="Law Enforcement Cooperation" body={[
                        "PikDB cooperates with law enforcement agencies when required by law or when necessary to protect users:"
                    ]} points={[
                        "<strong>Legal Process:</strong> We respond to valid legal process including subpoenas, court orders, and search warrants. We review all legal requests for validity and scope before compliance.",
                        "<strong>Mandatory Reporting:</strong> We are required by law in many jurisdictions to report certain types of illegal content, particularly CSAM, to law enforcement agencies including NCMEC (US), IWF (UK), and equivalent agencies globally.",
                        "<strong>Data Preservation:</strong> When required by law enforcement or in connection with an investigation, we may preserve account data even if the account has been deleted or banned.",
                        "<strong>Emergency Requests:</strong> In emergencies involving imminent danger of death or serious physical injury, we may disclose user information to law enforcement without legal process as permitted by applicable law.",
                        "<strong>Transparency:</strong> We publish transparency reports detailing the number and types of law enforcement requests received, to the extent permitted by law.",
                        "<strong>User Notification:</strong> We notify users of legal requests for their data unless prohibited by law, court order, or where notification would endanger individuals or compromise an investigation.",
                        "<strong>International Cooperation:</strong> We cooperate with law enforcement requests from recognized international authorities, subject to applicable mutual legal assistance treaties and local laws."
                    ]} />

                    {/* Section 8 */}
                    <PolicyBody no={8} title="Expedited Content Removal" body={[
                        "Certain types of content require immediate removal without the standard process:"
                    ]} points={[
                        "<strong>Child Sexual Abuse Material (CSAM):</strong> Immediate removal upon detection, with mandatory reporting to law enforcement and preservation of related data for investigation purposes.",
                        "<strong>Terrorism & Violent Extremism:</strong> Immediate removal upon detection, with potential reporting to counter-terrorism authorities.",
                        "<strong>Imminent Threats of Violence:</strong> Content containing credible threats of imminent violence is removed immediately.",
                        "<strong>Court Orders:</strong> Content subject to valid court orders for removal is removed within the timeframe specified by the order, or immediately if no timeframe is specified.",
                        "<strong>Government Requests:</strong> Content removal requests from government agencies that comply with applicable legal standards are processed on an expedited basis."
                    ]} />

                    {/* Section 9 */}
                    <PolicyBody no={9} title="Transparency & Reporting" body={[
                        "PikDB is committed to transparency in enforcement:"
                    ]} points={[
                        "<strong>Transparency Reports:</strong> We publish periodic transparency reports detailing enforcement statistics, including the number of content removals, account actions, and categories of violations.",
                        "<strong>Policy Updates:</strong> Material changes to enforcement policies are communicated to users through our website or email notifications.",
                        "<strong>Appeals Statistics:</strong> Transparency reports include information about appeals volumes and outcomes.",
                        "<strong>User Notification:</strong> Users are notified when enforcement actions are taken against their accounts, including the reason and the specific policy violated.",
                        "<strong>Trusted Flaggers:</strong> We work with trusted flagger organizations and may identify them in transparency reports."
                    ]} />

                    {/* Section 10 */}
                    <PolicyBody no={10} title="Jurisdictional Obligations" body={[
                        "PikDB's enforcement practices comply with legal requirements in each jurisdiction where we operate:"
                    ]} details={[
                        { title: "European Union - Digital Services Act (DSA)", body: "As required by the DSA, we:", points: [
                            "Process notices of illegal content in a timely, diligent, and objective manner (Article 16)",
                            "Provide statement of reasons for content moderation decisions (Article 17)",
                            "Allow internal complaint handling for content moderation decisions (Article 20)",
                            "Participate in out-of-court dispute settlement (Article 21)",
                            "Prioritize content moderation by trusted flaggers (Article 22)",
                            "Take immediate action for the most serious content (Articles 22-23)"
                        ]},
                        { title: "India - IT Rules 2021", body: "Under the IT (Intermediary Guidelines & Digital Media Ethics Code) Rules 2021:", points: [
                            "We remove or disable access to content within 36 hours of receiving a court order or government notification",
                            "We appoint a Grievance Officer to handle complaints",
                            "We acknowledge complaints within 24 hours and resolve them within 15 days",
                            "We publish monthly compliance reports"
                        ]},
                        { title: "United Kingdom - Online Safety Act 2023", body: "We comply with duties under the Online Safety Act including:", points: [
                            "Illegal content duties: taking down illegal content promptly upon becoming aware",
                            "Transparency obligations: reporting on content moderation actions",
                            "Cooperation with Ofcom as the regulatory authority"
                        ]},
                        { title: "Australia - Online Safety Act 2021", body: "We comply with the Online Safety Act including:", points: [
                            "Responding to takedown notices from the eSafety Commissioner",
                            "Removing abhorrent violent material within 24 hours as required by the Criminal Code Act 1995",
                            "Cooperating with the eSafety Commissioner's investigations"
                        ]},
                        { title: "United States", body: "We comply with:", points: [
                            "DMCA safe harbor requirements including prompt content removal upon valid notice",
                            "Section 230 of the Communications Decency Act (while maintaining voluntary content moderation)",
                            "FOSTA-SESTA obligations regarding sex trafficking content",
                            "State-specific content moderation laws as applicable"
                        ]}
                    ]} />

                    {/* Section 11 */}
                    <PolicyBody no={11} title="Changes to This Policy" body={[
                        "We may update this Enforcement Policy from time to time to reflect changes in our enforcement practices, legal requirements, or platform features. Material changes will be communicated via our website or email notification. Continued use of PikDB after updates constitutes acceptance of the revised policy."
                    ]} />

                    {/* Section 12 */}
                    <PolicyBody no={12} title="Contact Us" body={[
                        "For questions about enforcement actions, to file an appeal, or to report violations:"
                    ]} points={[
                        "<strong>Email:</strong> support@arkynox.com",
                        "<strong>Appeals:</strong> Include 'Appeal' in the subject line and provide your account details, the action being appealed, and your reasons.",
                        "<strong>Reports:</strong> Use the in-platform reporting tools or email with details about the violation.",
                        "<strong>Response Time:</strong> We aim to respond within 14 business days for appeals and 48 hours for reports.",
                        "<strong>Legal Inquiries:</strong> For law enforcement and legal process, please reference the Law Enforcement Cooperation section above."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
