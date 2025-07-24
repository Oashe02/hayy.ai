"use client";
import React from "react";
import { useTranslations } from "next-intl";

function renderContentLine(line: string, i: number) {
  // Main bullet: small purple dot, less indented
  return (
    <div key={i} className="ml-4 flex items-start">
      <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#a78bfa]"></span>
      <span className="leading-relaxed text-white">{line}</span>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-3 flex items-center">
      <span
        className="mr-4 h-10 w-1.5 min-w-[0.375rem] rounded bg-gradient-to-b from-[#a78bfa] via-[#7c3aed] to-[#4f378b]"
        style={{ height: "2.5rem" }}
      ></span>
      <h2 className="m-0 p-0 text-left text-xl font-semibold text-white sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

export default function TermsAndConditionsPage() {
  const t = useTranslations("TermsAndConditions");
  const sections = t.raw("sections") as { title: string; content: string[] }[];

  return (
    <main
      className="min-h-screen w-full bg-black"
      dir={t("locale") === "ar" ? "rtl" : "ltr"}
      style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
    >
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <h1 className="mb-6 text-left text-3xl font-bold text-white sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mb-10 text-left text-sm text-gray-300">
          {t("lastUpdated")}
        </p>
        {sections.map((section) => (
          <section key={section.title} className="mb-10">
            <SectionHeader title={section.title} />
            <div className="space-y-3 text-left text-base">
              {section.content.map((line, i) => renderContentLine(line, i))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
