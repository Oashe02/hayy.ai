// "use client";
// import React from "react";
// import { useTranslations } from "next-intl";

// function renderContentLine(line: string, i: number) {
//   // Main bullet: small purple dot, less indented
//   return (
//     <div key={i} className="ml-4 flex items-start">
//       <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#a78bfa]"></span>
//       <span className="leading-relaxed text-white">{line}</span>
//     </div>
//   );
// }

// function SectionHeader({ title }: { title: string }) {
//   return (
//     <div className="mb-3 flex items-center">
//       <span
//         className="mr-4 h-10 w-1.5 min-w-[0.375rem] rounded bg-gradient-to-b from-[#a78bfa] via-[#7c3aed] to-[#4f378b]"
//         style={{ height: "2.5rem" }}
//       ></span>
//       <h2 className="m-0 p-0 text-left text-xl font-semibold text-white sm:text-2xl">
//         {title}
//       </h2>
//     </div>
//   );
// }

// export default function TermsAndConditionsPage() {
//   const t = useTranslations("TermsAndConditions");
//   const sections = t.raw("sections") as { title: string; content: string[] }[];

//   return (
//     <main
//       className="min-h-screen w-full bg-black"
//       dir={t("locale") === "ar" ? "rtl" : "ltr"}
//       style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
//     >
//       <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
//         <h1 className="mb-6 text-left text-3xl font-bold text-white sm:text-4xl">
//           {t("title")}
//         </h1>
//         <p className="mb-10 text-left text-sm text-gray-300">
//           {t("lastUpdated")}
//         </p>
//         {sections.map((section) => (
//           <section key={section.title} className="mb-10">
//             <SectionHeader title={section.title} />
//             <div className="space-y-3 text-left text-base">
//               {section.content.map((line, i) => renderContentLine(line, i))}
//             </div>
//           </section>
//         ))}
//       </div>
//     </main>
//   );
// }

import React from "react";

const TermsAndConditions = () => {
	return (
		<div className="mx-auto max-w-full bg-white px-4 py-16 text-gray-800 sm:px-20 lg:px-40">
			<h1 className="mb-8 text-center text-3xl font-bold sm:text-4xl">
				Terms and Conditions for KLUGSYS Proptech LLC
			</h1>
			<p className="mb-4 text-center text-sm italic">
				Last Updated: July 26, 2025
			</p>

			<div className="space-y-6">
				<p>
					<span className="font-bold text-[#22B1B7]">
						1. Acceptance of Terms
					</span>
					<br />
					1.1 By downloading, accessing, or using the Platform, whether as a
					registered user or guest, you confirm that you are at least 18 years
					old (or the age of majority in your jurisdiction) and have the legal
					capacity to enter into these Terms.
					<br />
					1.2 We may update these Terms periodically to reflect changes in our
					services or legal requirements. Updated Terms will be posted on the
					Platform with the effective date. Continued use of the Platform after
					updates constitutes acceptance of the revised Terms.
					<br />
					1.3 You must agree to these Terms before proceeding to use the
					Platform, either by clicking “Accept” during onboarding or by
					continuing to use the Platform as a guest.
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">2. Platform Services</span>
					<br />
					2.1 The Platform is a Proptech solution offering property listings,
					AI-driven insights (e.g., property recommendations, price
					predictions), an AI Chatbot, and related services to facilitate
					property exploration and transactions in the UAE.
					<br />
					2.2 Services are provided subject to availability and may vary based
					on your access level (guest or registered user).
					<br />
					2.3 We reserve the right to modify, suspend, or discontinue any part
					of the Platform at our discretion, with or without notice, in
					accordance with UAE Federal Law No. 34 of 2023 on Consumer Protection.
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">3. User Access</span>
					<br />
					3.1 <strong>Registered Users</strong>
					<br />
					• To access full Platform features, including AI-driven
					functionalities and personalized services, you must create an account
					by providing accurate and complete information (e.g., email address or
					phone number).
					<br />
					• You are responsible for maintaining the confidentiality of your
					account credentials and for all activities conducted under your
					account.
					<br />• You must notify us immediately of any unauthorized access or
					breach of your account via{" "}
					<a href="mailto:info@hayy.ai" className="text-[#22B1B7] underline">
						info@hayy.ai
					</a>
					<br />
					3.2 <strong>Guest Access</strong>
					<br />
					• You may explore the Platform’s Homepage as a guest without creating
					an account.
					<br />
					• Guest access is limited to viewing static content (e.g., promotional
					banners, sample property listings) and does not include interactive or
					AI-driven features.
					<br />
					• Attempting to access restricted features (e.g., property filters, AI
					Chatbot) will redirect you to the account creation screen.
					<br />• No personal data is stored for guest sessions, except
					temporary session identifiers for analytics purposes, as permitted
					under UAE Federal Law No. 45 of 2021 on Personal Data Protection.
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">
						4. Use of the Platform
					</span>
					<br />
					4.1 <strong>Permitted Use</strong>
					<br />
					• You may use the Platform to browse property listings, access
					AI-driven insights, submit inquiries, and engage in lawful activities
					related to property exploration.
					<br />
					• Use must comply with these Terms, UAE laws, and Dubai’s property and
					e-commerce regulations.
					<br />
					4.2 <strong>Prohibited Conduct</strong>
					<br />
					You must not:
					<br />
					• Engage in fraudulent, illegal, or unauthorized activities, including
					misrepresenting property details or user identity.
					<br />
					• Attempt to hack, reverse-engineer, or disrupt the Platform’s
					functionality or security.
					<br />
					• Use automated tools (e.g., bots, scrapers) to extract data without
					our prior written consent.
					<br />
					• Post or transmit harmful content, including malware, defamatory
					material, or content violating third-party rights.
					<br />• Violate UAE Cybercrime Law (Federal Decree-Law No. 34 of 2021)
					or other applicable regulations.
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">5. AI Features</span>
					<br />
					5.1 The Platform offers AI-driven features, including an AI Chatbot,
					property recommendations, and price predictions, available only to
					registered users.
					<br />
					5.2 AI features are provided “as is.” While we strive for accuracy, we
					do not guarantee the reliability, completeness, or suitability of
					AI-generated outputs for your specific needs.
					<br />
					5.3 You agree not to misuse AI features, including submitting
					inappropriate or unlawful queries to the AI Chatbot.
					<br />
					5.4 We may monitor AI interactions to improve services and ensure
					compliance with these Terms, in line with UAE data protection laws.
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">6. User Content</span>
					<br />
					6.1 Any content you submit (e.g., property inquiries, AI Chatbot
					inputs, reviews) is your responsibility. You confirm that your content
					is accurate, lawful, and does not infringe on third-party rights.
					<br />
					6.2 By submitting content, you grant KLUGSYS Proptech LLC a
					non-exclusive, worldwide, royalty-free, perpetual license to use,
					store, process, and display such content to provide and enhance
					Platform services.
					<br />
					6.3 We may remove or moderate user content that violates these Terms
					or UAE laws at our discretion.
					<br />
				</p>

        <p>
					<span className="font-bold text-[#22B1B7]">7. Data Protection</span><br />
					7.1 We collect, store, and process personal data (e.g., name, email, phone number,
location) in accordance with our Privacy Policy and UAE Federal Law No. 45 of 2021 on
Personal Data Protection.<br />
					
					7.2 By using the Platform, you consent to the collection and processing of your data as
described in the Privacy Policy.<br />
					
					7.3 We implement reasonable security measures to protect your data but cannot
guarantee absolute security. You acknowledge the inherent risks of online data
transmission.<br />
					
					7.4 For guests, no personal data is stored beyond temporary session identifiers, which are
anonymized and used solely for analytics.<br />
				</p>

        <p>
					<span className="font-bold text-[#22B1B7]">8. Intellectual Property</span><br />
					8.1 All Platform content, including text, images, logos, AI algorithms, and software, is
owned by or licensed to KLUGSYS Proptech LLC and protected by UAE Federal Law No. 38
of 2021 on Copyrights and Neighboring Rights.<br />
					
					8.2 You may not reproduce, distribute, modify, or create derivative works from Platform
content without prior written consent.<br />
					
					8.3 The “Hayy.AI” name and logo are trademarks of <strong>KLUGSYS Proptech LLC</strong>.
Unauthorized use is prohibited.<br />
				</p>

        <p>
					<span className="font-bold text-[#22B1B7]">9. Property Transactions</span>
					<br />
					9.1 The Platform provides information on properties but does not act as a real estate
broker, agent, or party to any property transaction unless explicitly stated.
					<br />
					9.2 Property listings are provided for informational purposes. We do not guarantee the
accuracy, availability, or legality of listed properties.
					<br />
					9.3 Any agreements or transactions arising from Platform use (e.g., property rentals,
purchases) are solely between you and the relevant third party (e.g., property owner,
agent). We are not liable for such transactions.
					<br />
				</p>

        <p>
					<span className="font-bold text-[#22B1B7]">10. Limitation of Liability</span>
					<br />
					10.1 To the fullest extent permitted by UAE law, KLUGSYS Proptech LLC, its affiliates, and
partners shall not be liable for any indirect, incidental, or consequential damages arising
from your use of the Platform, including loss of profits, data, or opportunities.
					<br />
					10.2 We do not guarantee uninterrupted or error-free access to the Platform and are not
liable for disruptions caused by factors beyond our control (e.g., network failures, force
majeure).

					<br />
					10.3 Our total liability for any claim arising from these Terms shall not exceed AED 1,000 or
the amount paid by you for Platform services, whichever is lower.
					<br />
				</p>


        <p>
					<span className="font-bold text-[#22B1B7]">11. Indemnification</span>
					<br />
					You agree to indemnify and hold KLUGSYS Proptech LLC, its affiliates, officers, and
employees harmless from any claims, losses, or damages (including legal fees) arising
from your breach of these Terms, misuse of the Platform, or violation of third-party rights.

					<br />
					
				</p>


        <p>
					<span className="font-bold text-[#22B1B7]">12. Termination</span>
					<br />
					12.1 You may stop using the Platform at any time. Registered users can delete their
account via the app’s settings, subject to our data retention policies.
					<br />
					12.2 We may suspend or terminate your access to the Platform at our discretion, with or
without notice, if you violate these Terms or engage in activities harmful to the Platform or
other users.

					<br />
					12.3 Upon termination, your right to access the Platform ceases, but provisions related to
intellectual property, liability, and indemnification survive.
					<br />
				</p>


        <p>
					<span className="font-bold text-[#22B1B7]">13. Governing Law and Dispute Resolution</span>
					<br />
					13.1 These Terms are governed by the laws of the United Arab Emirates, with specific
application of Dubai law where applicable.
					<br />
					13.2 Any disputes arising from these Terms shall be resolved through amicable
negotiation. If unresolved, disputes shall be referred to the Dubai Courts, unless otherwise
agreed.

					<br />
					13.3 For consumer disputes, you may also contact the Dubai Economic Department or
relevant UAE consumer protection authorities.
					<br />
				</p>


        <p>
					<span className="font-bold text-[#22B1B7]">14. Miscellaneous</span>
					<br />
					14.1 <strong>Force Majeure</strong>: We are not liable for delays or failures in Platform performance due to
events beyond our control, including natural disasters, wars, or government restrictions.
					<br />
					14.2 <strong>Severability</strong>: If any provision of these Terms is found invalid or unenforceable, the
remaining provisions remain in full effect.
					<br />
					14.3 <strong>Entire Agreement</strong>: These Terms, together with the Privacy Policy, constitute the
entire agreement between you and KLUGSYS Proptech LLC regarding Platform use.

					<br />
          14.4 <strong>Language</strong>: These Terms are provided in English and Arabic. The Arabic version is
available upon request and prevails in case of discrepancies. 
				</p>

				<p>
					<span className="font-bold text-[#22B1B7]">15. Contact Us</span>
					<br />
					For questions, complaints, or support regarding these Terms or the
					Platform, contact us at:
					<br />
					<strong>Sufian Ashraf Mazhari</strong>
					<br />
					Email:{" "}
					<a href="mailto:info@hayy.ai" className="text-[#22B1B7] underline">
						info@hayy.ai
					</a>
					<br />
					Address: KLUGSYS Proptech LLC, Meydan FZ, Dubai, United Arab Emirates
					<br />
					Phone:{" "}
					<a href="tel:+971524780353" className="text-[#22B1B7] underline">
						+971524780353
					</a>
				</p>

				<p>
					By using the Platform, you acknowledge that you have read, understood,
					and agree to be bound by these Terms and Conditions.
				</p>
			</div>
		</div>
	);
};

export default TermsAndConditions;
