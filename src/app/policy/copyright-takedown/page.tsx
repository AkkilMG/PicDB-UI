"use client";

import Footer from "@/components/main/footer";
import Header from "@/components/main/header";
import { PolicyBody } from "@/components/policy/body";

export default function CopyrightTakedownPolicyPage() {
    return (
        <div>
            <Header />
            <div className="font-sans antialiased bg-cream text-ink">
                <div className="max-w-4xl mx-auto px-4 py-10 sm:py-20">
                    
                    {/* Copyright & Takedown Policy Badge */}
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block bg-leaf-soft text-leaf text-sm py-2 px-4 rounded-full font-medium">
                            Copyright & Takedown Policy
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl lg:text-5xl font-bold text-center text-ink mb-6">
                        Copyright & Takedown Policy for PikDB
                    </h1>

                    {/* Subtitle */}
                    <p className="text-ink-soft text-center mb-12">
                        PikDB respects intellectual property rights. This policy explains how we handle copyright claims and takedown requests.
                    </p>

                    {/* Updated Date */}
                    <p className="text-xs font-semibold uppercase text-mutedInk mb-8">
                        Updated November 4, 2026
                    </p>

                    {/* Section 1 */}
                    <PolicyBody no={1} title="Respect for Intellectual Property" body={[
                        "PikDB, operated by Arkynox, respects the intellectual property rights of others and expects its users to do the same. We maintain a zero-tolerance policy toward copyright infringement and comply with applicable intellectual property laws across all jurisdictions in which we operate.",
                        "This Copyright & Takedown Policy describes how rights holders can report infringing content, how we process takedown requests, and how users can dispute wrongful removals."
                    ]} />

                    {/* Section 2 */}
                    <PolicyBody no={2} title="Ownership of Content" body={[
                        "PikDB is a storage and sharing platform. We do not claim ownership of any content uploaded by users:"
                    ]} points={[
                        "<strong>User Ownership:</strong> You retain all ownership rights to the images and content you upload to PikDB. By uploading content, you do not transfer any ownership rights to PikDB or Arkynox.",
                        "<strong>Platform Only:</strong> PikDB only owns the software platform, technology, and infrastructure used to provide our services.",
                        "<strong>User Responsibility:</strong> You are solely responsible for ensuring you have the legal right to upload and share any content submitted to PikDB. This includes ensuring you own the content or have proper licenses or permissions.",
                        "<strong>No Monitoring Obligation:</strong> PikDB does not actively monitor user-uploaded content for copyright infringement. We act as a neutral intermediary and respond to valid takedown requests in accordance with applicable laws.",
                        "<strong>License to Operate:</strong> By uploading content, you grant PikDB a limited, non-exclusive license to host, store, and transmit your content solely for the purpose of providing our services to you."
                    ]} />

                    {/* Section 3 */}
                    <PolicyBody no={3} title="DMCA Compliance (United States)" body={[
                        "PikDB complies with the Digital Millennium Copyright Act (DMCA), 17 U.S.C. § 512. We have implemented the following procedures for copyright owners and their agents to report alleged copyright infringement."
                    ]} details={[
                        { title: "Safe Harbor Designation", body: "PikDB has designated a copyright agent with the U.S. Copyright Office in accordance with 17 U.S.C. § 512(c)(2)." },
                        { title: "DMCA Takedown Procedure", body: "If you believe content hosted on PikDB infringes your copyright, you may submit a DMCA takedown notice. We will respond expeditiously to remove or disable access to the allegedly infringing content." },
                        { title: "Counter-Notification", body: "If you believe your content was removed or disabled by mistake or misidentification, you may submit a counter-notification in accordance with 17 U.S.C. § 512(g)." },
                        { title: "Repeat Infringer Policy", body: "PikDB maintains a policy of terminating accounts of repeat copyright infringers as required by the DMCA. Users who receive multiple valid takedown notices may have their accounts permanently suspended." }
                    ]} />

                    {/* Section 4 */}
                    <PolicyBody no={4} title="EU Copyright Framework" body={[
                        "PikDB complies with European Union copyright laws, including:"
                    ]} points={[
                        "<strong>DSM Copyright Directive (EU) 2019/790:</strong> We comply with the Directive on Copyright in the Digital Single Market, including obligations for online content-sharing service providers under Article 17.",
                        "<strong>Digital Services Act (DSA) - Article 16:</strong> We implement notice-and-action mechanisms for illegal content, including copyright infringement, as required by the DSA. Upon receiving a sufficiently precise and adequately explained notice, we take prompt, diligent, and objective action.",
                        "<strong>E-Commerce Directive:</strong> We maintain the safe harbor protections afforded under the E-Commerce Directive for hosting services, acting expeditiously to remove or disable access to infringing content upon obtaining actual knowledge.",
                        "<strong>National Implementation:</strong> We comply with national implementations of EU copyright directives in all member states, including Germany (Urheberrechtsgesetz), France (Code de la propriété intellectuelle), and other member states."
                    ]} />

                    {/* Section 5 */}
                    <PolicyBody no={5} title="UK Copyright Compliance" body={[
                        "PikDB complies with United Kingdom copyright laws:"
                    ]} points={[
                        "<strong>Copyright, Designs and Patents Act 1988:</strong> We comply with the CDPA 1988 as amended. Copyright owners may submit takedown requests for infringing content hosted on PikDB.",
                        "<strong>Online Safety Act 2023:</strong> We comply with applicable obligations under the Online Safety Act regarding illegal content, including copyright infringement where it constitutes a criminal offense.",
                        "<strong>Intellectual Property Office (IPO):</strong> We cooperate with the UK IPO and follow guidance on copyright enforcement."
                    ]} />

                    {/* Section 6 */}
                    <PolicyBody no={6} title="India Copyright Compliance" body={[
                        "PikDB complies with Indian copyright laws and intermediary regulations:"
                    ]} points={[
                        "<strong>Copyright Act 1957:</strong> We comply with the Indian Copyright Act as amended. Section 52 outlines fair dealing exceptions. Copyright owners may submit takedown requests under Section 55 and related provisions.",
                        "<strong>Information Technology Act 2000, Section 79:</strong> As an intermediary, PikDB observes due diligence requirements under Section 79 of the IT Act.",
                        "<strong>IT (Intermediary Guidelines & Digital Media Ethics Code) Rules 2021:</strong> We comply with Rule 3(1)(d) regarding takedown of content upon receiving actual knowledge through a court order or government notification, or upon receiving a complaint from the rights holder.",
                        "<strong>Takedown Timeline:</strong> Upon receiving a valid complaint, we act to remove or disable access to the infringing content within 36 hours as prescribed by Rule 3(2)."
                    ]} />

                    {/* Section 7 */}
                    <PolicyBody no={7} title="Other Jurisdictional Compliance" body={[
                        "PikDB complies with copyright laws in all jurisdictions where we operate:"
                    ]} details={[
                        { title: "Japan", body: "Compliance with the Copyright Act of Japan (著作権法). We respond to takedown requests in accordance with the Act on the Civil Liability of Specified Telecommunications Service Providers (Provider Liability Limitation Act)." },
                        { title: "Australia", body: "Compliance with the Copyright Act 1968 (Cth) and the Copyright Amendment (Service Providers) Act. We implement the safe harbor scheme and respond to infringement notices under the Copyright Regulations 2017." },
                        { title: "Canada", body: "Compliance with the Copyright Act (R.S.C., 1985, c. C-42) as amended by the Copyright Modernization Act. We implement notice-and-notice obligations under Sections 41.25-41.26." },
                        { title: "Brazil", body: "Compliance with Lei 9.610/98 (Brazilian Copyright Law) and Lei 12.965/14 (Internet Bill of Rights). We respond to judicial orders for content removal." },
                        { title: "Singapore", body: "Compliance with the Copyright Act 2021. We comply with notice-and-takedown procedures for copyright infringement." },
                        { title: "Indonesia", body: "Compliance with Law No. 28/2014 on Copyright. We respond to takedown requests in accordance with Minister of Communication and Informatics regulations." },
                        { title: "South Africa", body: "Compliance with the Copyright Act 1978 and the Electronic Communications and Transactions Act 25/2002. We implement notice-and-takedown procedures for information residence providers." },
                        { title: "Mexico", body: "Compliance with the Federal Copyright Law (Ley Federal del Derecho de Autor). We respond to takedown requests as required by applicable law." },
                        { title: "UAE", body: "Compliance with Federal Law No. 7/2004 on Copyrights and Neighboring Rights. We respond to takedown requests from rights holders." },
                        { title: "Saudi Arabia", body: "Compliance with the Copyright Regulations 2003 and related regulations. We cooperate with the Saudi Authority for Intellectual Property (SAIP)." },
                        { title: "Israel", body: "Compliance with the Copyright Law 5768-2007. We implement notice-and-takedown procedures in accordance with the regulations." }
                    ]} />

                    {/* Section 8 */}
                    <PolicyBody no={8} title="Filing a Takedown Notice" body={[
                        "To file a copyright takedown notice, you must provide the following information to support@arkynox.com:"
                    ]} points={[
                        "<strong>Identification of Copyrighted Work:</strong> A description of the copyrighted work you claim has been infringed. If multiple works are involved, provide a representative list.",
                        "<strong>Identification of Infringing Content:</strong> A description of the infringing content and information sufficient to locate it on PikDB, including the URL(s) or share link(s) where the content can be found.",
                        "<strong>Contact Information:</strong> Your name, address, telephone number, and email address. If you are acting on behalf of the copyright owner, include information about your authority to act.",
                        "<strong>Proof of Ownership or Authorization:</strong> Documentation demonstrating that you are the copyright owner or are authorized to act on behalf of the copyright owner.",
                        "<strong>Good Faith Statement:</strong> A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.",
                        "<strong>Statement of Accuracy:</strong> A statement, made under penalty of perjury, that the information in the notification is accurate and that you are the copyright owner or authorized to act on behalf of the owner.",
                        "<strong>Signature:</strong> A physical or electronic signature of the copyright owner or a person authorized to act on their behalf."
                    ]} />

                    {/* Section 9 */}
                    <PolicyBody no={9} title="Counter-Notification Process" body={[
                        "If you believe your content was removed or disabled by mistake or misidentification, you may file a counter-notification:"
                    ]} points={[
                        "<strong>Identification of Removed Content:</strong> A description of the content that was removed and the location (URL) where it was available before removal.",
                        "<strong>Statement Under Penalty of Perjury:</strong> A statement under penalty of perjury that you have a good faith belief that the content was removed or disabled as a result of mistake or misidentification.",
                        "<strong>Consent to Jurisdiction:</strong> A statement that you consent to the jurisdiction of the federal district court in the judicial district in which your address is located (or, if outside the United States, the relevant judicial district where PikDB operates), and that you will accept service of process from the person who submitted the original takedown notice.",
                        "<strong>Contact Information:</strong> Your name, address, telephone number, and email address.",
                        "<strong>Physical or Electronic Signature:</strong> A physical or electronic signature.",
                        "<strong>Response:</strong> Upon receipt of a valid counter-notification, we will forward it to the original complainant. If the complainant does not seek a court order within the applicable statutory period (typically 10-14 business days under US law), we may restore the removed content."
                    ]} />

                    {/* Section 10 */}
                    <PolicyBody no={10} title="Repeat Infringer Policy" body={[
                        "PikDB maintains a policy of terminating the accounts of repeat copyright infringers:"
                    ]} points={[
                        "<strong>Tracking:</strong> We maintain records of valid takedown notices received against each user account.",
                        "<strong>Escalation:</strong> The first valid takedown notice results in a warning and content removal. The second results in a formal warning and account restriction. The third typically results in account termination.",
                        "<strong>Permanent Termination:</strong> Accounts terminated for repeat copyright infringement cannot be reinstated.",
                        "<strong>Cross-Platform Tracking:</strong> We may track infringement across multiple accounts operated by the same individual.",
                        "<strong>Disputes Count:</strong> Successfully disputed takedown notices do not count toward the repeat infringer threshold."
                    ]} />

                    {/* Section 11 */}
                    <PolicyBody no={11} title="Trademark & Other IP Claims" body={[
                        "In addition to copyright, PikDB respects other forms of intellectual property:"
                    ]} points={[
                        "<strong>Trademark Claims:</strong> If you believe content on PikDB infringes your trademark, submit a notice with similar information as required for copyright claims, including proof of trademark registration.",
                        "<strong>Design Patents:</strong> Claims related to design patents or industrial designs are handled similarly to copyright claims.",
                        "<strong>Right of Publicity:</strong> Claims regarding unauthorized use of a person's name, likeness, or identity are evaluated on a case-by-case basis.",
                        "<strong>No Legal Advice:</strong> If you are unsure whether your rights have been infringed, we recommend consulting with an intellectual property attorney before filing a claim."
                    ]} />

                    {/* Section 12 */}
                    <PolicyBody no={12} title="Abuse of Takedown Process" body={[
                        "Misuse of the takedown process is taken seriously:"
                    ]} points={[
                        "<strong>False Claims:</strong> Knowingly submitting false or fraudulent takedown notices may result in legal liability. Under the DMCA (US), false claims may subject the claimant to damages under 17 U.S.C. § 512(f).",
                        "<strong>Retaliation:</strong> Submitting takedown notices to retaliate against users or suppress legitimate content is prohibited.",
                        "<strong>Account Restrictions:</strong> Users or entities that repeatedly submit abusive takedown notices may have their claims deprioritized or rejected.",
                        "<strong>Legal Remedies:</strong> PikDB reserves the right to seek legal remedies against entities that abuse the takedown process."
                    ]} />

                    {/* Section 13 */}
                    <PolicyBody no={13} title="Contact & Copyright Agent" body={[
                        "For copyright takedown notices, counter-notifications, and related inquiries:"
                    ]} points={[
                        "<strong>Email:</strong> support@arkynox.com",
                        "<strong>Subject Line:</strong> Please use 'Copyright Takedown Request' or 'Copyright Counter-Notification' in the subject line.",
                        "<strong>Response Time:</strong> We aim to acknowledge receipt of takedown notices within 24-48 hours and process them expeditiously.",
                        "<strong>Physical Mail (US):</strong> For US DMCA notices, correspondence may be sent to our designated copyright agent. Contact us for the current mailing address.",
                        "<strong>Legal Counsel:</strong> If you need legal advice regarding copyright, we recommend consulting with a qualified intellectual property attorney."
                    ]} />
                </div>
            </div>
            <Footer />
        </div>
    );
}
