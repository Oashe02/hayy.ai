// "use client";

// import React from "react";
// import Head from "next/head";
// import { useTranslations } from "next-intl";

// export default function PrivacyPolicyPage() {
//   const t = useTranslations();
//   const data = t.raw("MainPrivacyPolicy");

//   return (
//     <>
//       <Head>
//         <link
//           href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&family=Amiri:wght@400;700&display=swap"
//           rel="stylesheet"
//         />
//       </Head>

//       <div
//         className="min-h-screen w-full bg-black font-inter text-white"
//         dir={t("locale") === "ar" ? "rtl" : "ltr"}
//         style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "Inter, sans-serif" }}
//       >
//         <div className="w-full flex justify-center py-16 px-1">
//           <div className="w-full max-w-6xl px-2 md:px-4 lg:px-6">
//             <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-10 text-center tracking-tight">
//               {data.title}
//             </h1>
//             <p className="mb-10 text-xl text-gray-300 italic leading-relaxed max-w-3xl ml-10 pl-1 md:pl-2 lg:pl-4">
//               <span className="font-semibold text-white">{data.companyName}</span>{" "}
//               {data.intro.description}{" "}
//               <a
//                 href="https://KLUGSYSUG.com/"
//                 className="text-purple-400 underline hover:text-purple-200"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 https://KLUGSYSUG.com/
//               </a>
//               . {data.intro.details}{" "}
//               <span className="text-purple-400">{data.intro.languages}</span>
//             </p>

//             {/* 1. Introduction */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.introduction.title}
//             </h2>
//             <p className="mb-8 text-gray-300">
//               {data.sections.introduction.description}{" "}
//               <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
//                 privacy@KLUGSYSUG.com
//               </a>.
//             </p>

//             {/* 2. Data We Collect */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.dataWeCollect.title}
//             </h2>
//             <ul className="list-disc list-inside mb-4 text-gray-300">
//               {data.sections.dataWeCollect.items.map((item, index) => (
//                 <li key={index}>
//                   <b>{item.label}:</b> {item.description}
//                 </li>
//               ))}
//             </ul>

//             <h3 className="text-xl font-semibold text-white mt-8 mb-2">
//               {data.sections.dataWeCollect.methods.title}
//             </h3>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.dataWeCollect.methods.items.map((item, index) => (
//                 <li key={index}>
//                   <b>{item.label}:</b> {item.description}
//                 </li>
//               ))}
//             </ul>

//             {/* 3. Legal Basis for Processing */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.legalBasis.title}
//             </h2>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.legalBasis.items.map((item, index) => (
//                 <li key={index}>
//                   <b>{item.label}:</b> {item.description}
//                 </li>
//               ))}
//             </ul>

//             {/* 4. How We Use Your Data */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.howWeUseData.title}
//             </h2>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.howWeUseData.items.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>

//             {/* 5. Data Sharing */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.dataSharing.title}
//             </h2>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.dataSharing.items.map((item, index) => (
//                 <li key={index}>
//                   <b>{item.label}:</b> {item.description}
//                 </li>
//               ))}
//             </ul>
//             <p className="mb-8 text-gray-300">{data.sections.dataSharing.details}</p>

//             {/* 6. Your Rights */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.yourRights.title}
//             </h2>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.yourRights.items.map((item, index) => (
//                 <li key={index}>
//                   <b>{item.label}:</b> {item.description}
//                 </li>
//               ))}
//             </ul>
//             <p className="mb-8 text-gray-300">
//               {data.sections.yourRights.contact}{" "}
//               <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
//                 privacy@KLUGSYSUG.com
//               </a>.
//             </p>

//             {/* 7. Cookies and Tracking Technologies */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.cookies.title}
//             </h2>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.cookies.items.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>
//             <p className="mb-8 text-gray-300">
//               {data.sections.cookies.details}{" "}
//               <a
//                 href="https://KLUGSYSUG.com/cookie-policy"
//                 className="text-purple-400 underline hover:text-purple-200"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 {data.sections.cookies.cookiePolicyLink}
//               </a>.
//             </p>

//             {/* 8. Data Security */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.dataSecurity.title}
//             </h2>
//             <p className="mb-8 text-gray-300">{data.sections.dataSecurity.description}</p>

//             {/* 9. International Data Transfers */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.internationalTransfers.title}
//             </h2>
//             <p className="mb-8 text-gray-300">{data.sections.internationalTransfers.description}</p>

//             {/* 10. Data Retention */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.dataRetention.title}
//             </h2>
//             <p className="mb-2 text-gray-300">{data.sections.dataRetention.description}</p>
//             <ul className="list-disc list-inside mb-8 text-gray-300">
//               {data.sections.dataRetention.items.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>

//             {/* 11. Updates */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.updates.title}
//             </h2>
//             <p className="mb-8 text-gray-300">{data.sections.updates.description}</p>

//             {/* 12. Contact Us */}
//             <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
//               {data.sections.contactUs.title}
//             </h2>
//             <p className="mb-2 text-gray-300">{data.sections.contactUs.description}</p>
//             <ul className="list-none mb-8 text-gray-300">
//               <li>
//                 <b>{data.sections.contactUs.items.contact.label}:</b>{" "}
//                 {data.sections.contactUs.items.contact.value}
//               </li>
//               <li>
//                 <b>{data.sections.contactUs.items.phone.label}:</b>{" "}
//                 {data.sections.contactUs.items.phone.value}
//               </li>
//               <li>
//                 <b>{data.sections.contactUs.items.email.label}:</b>{" "}
//                 <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
//                   {data.sections.contactUs.items.email.value}
//                 </a>
//               </li>
//               <li>
//                 <b>{data.sections.contactUs.items.address.label}:</b>{" "}
//                 {data.sections.contactUs.items.address.value}
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }



import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-48 max-w-full mx-auto text-gray-800 bg-white">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
        Privacy Policy for KLUGSYS Proptech LLC
      </h1>
      

      <div className="space-y-6">
        <p>
          <span className="font-bold text-[#22B1B7]">1. Data Collection</span><br />
          We may collect the following categories of personal data:<br />
          - Identity Data: Full name, date of birth, nationality.<br />
          - Contact Data: Email address, phone number, postal address.<br />
          - Property Preferences: Budget, location, property type, number of bedrooms, amenities.<br />
          - Technical Data: IP address, device type, browser type, operating system.<br />
          - Usage Data: Your activity on our platform (pages visited, time spent, searches).<br />
          - Communication Data: Interactions with our support and inquiry forms.<br />
          We collect this data:<br />
          - Directly from you when you sign up, search for properties, or communicate with us.<br />
          - Automatically via cookies and tracking technologies.<br />
          - From third-party sources (e.g., real estate partners with your consent).<br />
          Guests may access limited parts of the platform without logging in. Full features require user registration.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">2. Data Usage</span><br />
          We use your data to:<br />
          - Provide and personalize AI-powered property search and recommendations.<br />
          - Improve and enhance our platform’s functionality and user experience.<br />
          - Communicate with you about listings, updates, and promotional offers (with consent).<br />
          - Process transactions or inquiries made through our platform.<br />
          - Analyze trends and gather insights to optimize our services.<br />
          - Comply with legal obligations and enforce our terms.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">3. Data Sharing</span><br />
          We may share your data with:<br />
          - Real estate brokers and developers to connect you with relevant property listings.<br />
          - Technology service providers (e.g., hosting, analytics, CRM) operate our platform.<br />
          - Legal and regulatory authorities where required by UAE law.<br />
          - Corporate affiliates and partners, subject to data protection agreements.<br />
          We use Google services such as Google Analytics and Google Ads for analytics and marketing.<br />
          We do not sell your personal data to third parties.<br />
          All third-party data processors are contractually bound to protect your data.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">4. Data Security</span><br />
          We implement appropriate technical and organizational security measures including:<br />
          - End-to-end encryption of user data in transit and at rest.<br />
          - Role-based access control and multi-factor authentication.<br />
          - Regular penetration testing and code audits.<br />
          - Employee training on data privacy and security protocols.<br />
          However, no system is 100% secure, and we cannot guarantee absolute data protection.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">5. Data Retention</span><br />
          We retain your personal data:<br />
          - Only as long as necessary to fulfill the purposes it was collected for.<br />
          - For as long as your account remains active.<br />
          - As required by legal, accounting, or reporting obligations.<br />
          Once no longer needed, your data is securely deleted or anonymized.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">6. User Rights</span><br />
          You have the right to:<br />
          - Access your personal data and receive a copy.<br />
          - Correct inaccuracies in your data.<br />
          - Request deletion of your data (“<strong>right to be forgotten</strong>”), under certain conditions.<br />
          - Restrict or object to specific processing.<br />
          - Data portability: request your data in a machine-readable format.<br />
          - Withdraw consent at any time where processing is based on consent.<br />
          To exercise any of these rights, contact us at: <a href="mailto:info@hayy.ai" className="text-[#22B1B7] underline">info@hayy.ai</a>
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">7. Cookies and Tracking</span><br />
          We use cookies and similar technologies to:<br />
          - Remember user preferences.<br />
          - Understand user behavior to improve services.<br />
          - Retarget and market via Google Ads (only with user consent).<br />
          You can manage your cookie preferences through your browser or our cookie consent tool.<br />
          Essential cookies cannot be disabled.<br />
          We use Google Analytics to track site performance and user interactions. Google may collect IP addresses and usage data, subject to their own privacy policy.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">8. Contact Information</span><br />
          For any privacy-related inquiries, data access, or complaints, please contact:<br />

          KLUGSYS Proptech LLC Contact Person <br />
          <strong>Sufian Ashraf Mazhari</strong><br />
          Email: <a href="mailto:info@hayy.ai" className="text-[#22B1B7] underline">info@hayy.ai</a><br />
          Business Address: Meydan FZ<br />
          Phone: <a href="tel:+971524780353" className="text-[#22B1B7] underline">+971524780353</a>
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">9. Governing Law</span><br />
          This Privacy Policy and all related data processing activities are governed by the <strong>United
          Arab Emirates Federal Decree-Law No. 45 of 2021</strong> on the <strong>Protection of Personal Data
          (PDPL)</strong>, and other applicable UAE regulations.<br />
          Any disputes shall be subject to the jurisdiction of the UAE courts.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">10. Artificial Intelligence and Automated Decisions</span><br />
          Our platform uses AI algorithms to recommend properties based on your preferences and behavior.<br />
          - You will be informed when an AI system is involved in significant decisions.<br />
          - You can request human intervention or challenge decisions made by automated processes.<br />
          - Our AI systems are regularly audited for fairness, transparency, and bias mitigation.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">11. International Data Transfers</span><br />
          Where your data is transferred outside the UAE:<br />
          - We ensure the destination country offers adequate data protection.<br />
          - Alternatively, we use legally binding agreements (e.g., Standard Contractual Clauses).<br />
          - You will be informed and asked for consent where required.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">12. Data Breach Notification</span><br />
          In case of a data breach:<br />
          - We will notify the UAE Data Office as required by law.<br />
          - Affected users will be informed without undue delay if the breach is likely to result in high risk to their rights and freedoms.
        </p>

        <p>
          <span className="font-bold text-[#22B1B7]">13. Policy Updates</span><br />
          We may update this policy to reflect changes in our practices or legal requirements.<br />
          - Significant changes will be notified to you via email or platform notice.<br />
          - We encourage you to review this policy periodically.
        </p>

        <p>
          <span className="italic">Last revision: July 26, 2025</span>
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
