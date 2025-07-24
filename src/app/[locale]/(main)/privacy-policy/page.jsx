"use client";

import React from "react";
import Head from "next/head";
import { useTranslations } from "next-intl";

export default function PrivacyPolicyPage() {
  const t = useTranslations();
  const data = t.raw("MainPrivacyPolicy");

  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&family=Amiri:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div
        className="min-h-screen w-full bg-black font-inter text-white"
        dir={t("locale") === "ar" ? "rtl" : "ltr"}
        style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "Inter, sans-serif" }}
      >
        <div className="w-full flex justify-center py-16 px-1">
          <div className="w-full max-w-6xl px-2 md:px-4 lg:px-6">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-10 text-center tracking-tight">
              {data.title}
            </h1>
            <p className="mb-10 text-xl text-gray-300 italic leading-relaxed max-w-3xl ml-10 pl-1 md:pl-2 lg:pl-4">
              <span className="font-semibold text-white">{data.companyName}</span>{" "}
              {data.intro.description}{" "}
              <a
                href="https://KLUGSYSUG.com/"
                className="text-purple-400 underline hover:text-purple-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://KLUGSYSUG.com/
              </a>
              . {data.intro.details}{" "}
              <span className="text-purple-400">{data.intro.languages}</span>
            </p>

            {/* 1. Introduction */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.introduction.title}
            </h2>
            <p className="mb-8 text-gray-300">
              {data.sections.introduction.description}{" "}
              <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
                privacy@KLUGSYSUG.com
              </a>.
            </p>

            {/* 2. Data We Collect */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.dataWeCollect.title}
            </h2>
            <ul className="list-disc list-inside mb-4 text-gray-300">
              {data.sections.dataWeCollect.items.map((item, index) => (
                <li key={index}>
                  <b>{item.label}:</b> {item.description}
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-white mt-8 mb-2">
              {data.sections.dataWeCollect.methods.title}
            </h3>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.dataWeCollect.methods.items.map((item, index) => (
                <li key={index}>
                  <b>{item.label}:</b> {item.description}
                </li>
              ))}
            </ul>

            {/* 3. Legal Basis for Processing */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.legalBasis.title}
            </h2>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.legalBasis.items.map((item, index) => (
                <li key={index}>
                  <b>{item.label}:</b> {item.description}
                </li>
              ))}
            </ul>

            {/* 4. How We Use Your Data */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.howWeUseData.title}
            </h2>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.howWeUseData.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            {/* 5. Data Sharing */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.dataSharing.title}
            </h2>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.dataSharing.items.map((item, index) => (
                <li key={index}>
                  <b>{item.label}:</b> {item.description}
                </li>
              ))}
            </ul>
            <p className="mb-8 text-gray-300">{data.sections.dataSharing.details}</p>

            {/* 6. Your Rights */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.yourRights.title}
            </h2>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.yourRights.items.map((item, index) => (
                <li key={index}>
                  <b>{item.label}:</b> {item.description}
                </li>
              ))}
            </ul>
            <p className="mb-8 text-gray-300">
              {data.sections.yourRights.contact}{" "}
              <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
                privacy@KLUGSYSUG.com
              </a>.
            </p>

            {/* 7. Cookies and Tracking Technologies */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.cookies.title}
            </h2>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.cookies.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <p className="mb-8 text-gray-300">
              {data.sections.cookies.details}{" "}
              <a
                href="https://KLUGSYSUG.com/cookie-policy"
                className="text-purple-400 underline hover:text-purple-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                {data.sections.cookies.cookiePolicyLink}
              </a>.
            </p>

            {/* 8. Data Security */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.dataSecurity.title}
            </h2>
            <p className="mb-8 text-gray-300">{data.sections.dataSecurity.description}</p>

            {/* 9. International Data Transfers */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.internationalTransfers.title}
            </h2>
            <p className="mb-8 text-gray-300">{data.sections.internationalTransfers.description}</p>

            {/* 10. Data Retention */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.dataRetention.title}
            </h2>
            <p className="mb-2 text-gray-300">{data.sections.dataRetention.description}</p>
            <ul className="list-disc list-inside mb-8 text-gray-300">
              {data.sections.dataRetention.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            {/* 11. Updates */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.updates.title}
            </h2>
            <p className="mb-8 text-gray-300">{data.sections.updates.description}</p>

            {/* 12. Contact Us */}
            <h2 className="text-2xl font-bold text-white mt-12 mb-4 border-l-4 border-purple-700 pl-4">
              {data.sections.contactUs.title}
            </h2>
            <p className="mb-2 text-gray-300">{data.sections.contactUs.description}</p>
            <ul className="list-none mb-8 text-gray-300">
              <li>
                <b>{data.sections.contactUs.items.contact.label}:</b>{" "}
                {data.sections.contactUs.items.contact.value}
              </li>
              <li>
                <b>{data.sections.contactUs.items.phone.label}:</b>{" "}
                {data.sections.contactUs.items.phone.value}
              </li>
              <li>
                <b>{data.sections.contactUs.items.email.label}:</b>{" "}
                <a href="mailto:privacy@KLUGSYSUG.com" className="text-purple-400 underline">
                  {data.sections.contactUs.items.email.value}
                </a>
              </li>
              <li>
                <b>{data.sections.contactUs.items.address.label}:</b>{" "}
                {data.sections.contactUs.items.address.value}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}