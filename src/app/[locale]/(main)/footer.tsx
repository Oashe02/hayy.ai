// "use client";
// import { GlowingEffect } from "@/components/services/ui/glowing-effect";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, easeInOut } from "framer-motion";
// import { useTranslations } from "next-intl";
// import ContactPurple from "@/components/homepage/contactpurple";

// const columnVariants = {
// 	hidden: { opacity: 0, y: 40 },
// 	visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
// };

// export default function MainFooter() {
// 	const t = useTranslations("mainFooter");
// 	const services = t.raw("services.list");

// 	return (
// 		<div
// 			className="relative flex w-full flex-col items-center overflow-hidden bg-[#000] px-4 py-8 sm:px-6 md:px-12"
// 			dir={t("locale") === "ar" ? "rtl" : "ltr"}
// 			style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
// 		>
// 			<ContactPurple />

// 			<footer className="mx-auto mb-8 flex w-full flex-col items-center overflow-x-hidden px-2 py-8 sm:px-4 md:px-6">
// 				<div className="relative flex h-auto w-full flex-col gap-8 overflow-hidden rounded-2xl bg-black px-4 py-8 sm:px-6 md:h-[400px] md:flex-row md:justify-between md:gap-10 md:py-10">
// 					<GlowingEffect
// 						proximity={100}
// 						spread={120}
// 						blur={4}
// 						movementDuration={1.5}
// 						borderWidth={5}
// 					/>
// 					{/* Logo and description */}
// 					<motion.div
// 						className="flex min-w-[140px] flex-1 flex-col items-center md:items-start"
// 						variants={columnVariants}
// 						initial="hidden"
// 						whileInView="visible"
// 						viewport={{ once: true }}
// 					>
// 						<div className="mb-4 flex cursor-pointer items-center gap-2">
// 							<Link href="/">
// 								<img
// 									src="/assets/home/logo.png"
// 									alt="KLUGSYS"
// 									className="h-[60px] w-auto max-w-[140px] object-contain"
// 								/>
// 							</Link>
// 						</div>
// 						<motion.p
// 							className="mb-6 text-center text-sm text-gray-300 md:text-left md:text-base"
// 							initial={{ opacity: 0, y: 20 }}
// 							whileInView={{ opacity: 1, y: 0 }}
// 							transition={{ delay: 0.3, duration: 0.7 }}
// 							viewport={{ once: true }}
// 						>
// 							{t("description")}
// 						</motion.p>
// 						<div className="flex justify-center gap-4 md:justify-start">

// 							<Link href="https://www.linkedin.com/company/107979985/">
// 								<span className="sr-only">LinkedIn</span>
// 								<Image
// 									src="/assets/home/linked-in.png"
// 									alt="LinkedIn"
// 									width={26}
// 									height={26}
// 									className="h-6 w-6 object-contain md:h-8 md:w-8"
// 								/>
// 							</Link>
// 						</div>
// 					</motion.div>

// 					{/* Useful Links & Company: grid on mobile */}
// 					<div className="grid w-full grid-cols-2 gap-4 md:flex md:w-auto md:flex-1">
// 						<motion.div
// 							className="mt-8 flex min-w-[90px] flex-1 flex-col items-start md:mt-0"
// 							variants={columnVariants}
// 							initial="hidden"
// 							whileInView="visible"
// 							viewport={{ once: true }}
// 						>
// 							<h3 className="mb-4 font-semibold text-white">
// 								{t("usefulLinks.title")}
// 							</h3>
// 							<ul className="space-y-2 text-base text-gray-300">
// 								<motion.li whileHover={{ y: -4 }} key="home">
// 									<Link href="/">{t("usefulLinks.home")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="about-us">
// 									<Link href="/about-us">{t("usefulLinks.aboutUs")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="careers">
// 									<Link href="/careers">{t("usefulLinks.careers")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="contact-us">
// 									<Link href="/contact-us">{t("usefulLinks.contactUs")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="blog">
// 									<Link href="/blog">{t("usefulLinks.blog")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="terms-and-conditions">
// 									<Link href="/terms-and-conditions">
// 										{t("usefulLinks.termsAndConditions")}
// 									</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="privacy-policy">
// 									<Link href="/privacy-policy">
// 										{t("usefulLinks.privacyPolicy")}
// 									</Link>
// 								</motion.li>
// 							</ul>
// 						</motion.div>

// 						<motion.div
// 							className="mt-8 flex min-w-[90px] flex-1 flex-col items-start md:mt-0"
// 							variants={columnVariants}
// 							initial="hidden"
// 							whileInView="visible"
// 							viewport={{ once: true }}
// 						>
// 							<h3 className="mb-4 font-semibold text-white">
// 								{t("company.title")}
// 							</h3>
// 							<ul className="space-y-2 text-base text-gray-300">
// 								<motion.li whileHover={{ y: -4 }} key="portfolio">
// 									<Link href="/portfolio">{t("company.portfolio")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="key-services">
// 									<Link href="/services">{t("company.keyServices")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="webinars">
// 									<Link href="/webinars">{t("company.webinars")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="insights">
// 									<Link href="/insights">{t("company.insights")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="guides">
// 									<Link href="/whitepapers">{t("company.guides")}</Link>
// 								</motion.li>
// 								<motion.li whileHover={{ y: -4 }} key="case-studies">
// 									<Link href="/case-studies">{t("company.caseStudies")}</Link>
// 								</motion.li>
// 							</ul>
// 						</motion.div>
// 					</div>

// 					{/* Our Services: always below, left-aligned links */}
// 					<motion.div
// 						className="flex-2 mt-8 flex min-w-[160px] flex-col items-start md:mt-0"
// 						variants={columnVariants}
// 						initial="hidden"
// 						whileInView="visible"
// 						viewport={{ once: true }}
// 					>
// 						<h3 className="mb-4 font-semibold text-white">
// 							{t("services.title")}
// 						</h3>
// 						<ul className="space-y-2 text-start text-sm text-gray-300 lg:text-start">
// 							{services.map((service: any, idx: any) => (
// 								<motion.li
// 									key={service.slug}
// 									initial={{ opacity: 0, x: -20 }}
// 									whileInView={{ opacity: 1, x: 0 }}
// 									whileHover={{ y: -4 }}
// 									transition={{ delay: 0.1 * idx, duration: 0.5 }}
// 									viewport={{ once: true }}
// 								>
// 									<Link
// 										href={`/services/${service.slug}`}
// 										className="transition-colors hover:text-white"
// 									>
// 										{service.title}
// 									</Link>
// 								</motion.li>
// 							))}
// 						</ul>
// 					</motion.div>
// 				</div>

// 				<div
// 					className="mt-4 flex w-screen flex-row items-center justify-center gap-8 px-4 py-0 text-base font-medium text-white"
// 					style={{ marginLeft: 0, marginRight: 0, left: 0, right: 0 }}
// 				>
// 					<Link
// 						href="/impressum"
// 						className="cursor-pointer transition hover:underline"
// 					>
// 						{t("legal.impressum")}
// 					</Link>
// 					<Link
// 						href="/datenschutz"
// 						className="cursor-pointer transition hover:underline"
// 					>
// 						{t("legal.datenschutz")}
// 					</Link>
// 				</div>
// 			</footer>
// 		</div>
// 	);
// }






"use client";
import { GlowingEffect } from "@/components/services/ui/glowing-effect";
import Image from "next/image";
import Link from "next/link";
import { motion, easeInOut } from "framer-motion";
import { useTranslations } from "next-intl";
import ContactPurple from "@/components/homepage/contactpurple";

const columnVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
};

export default function MainFooter() {
  const t = useTranslations("mainFooter");

  return (
    <div
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#000] px-4 py-8 sm:px-6 md:px-12"
      dir={t("locale") === "ar" ? "rtl" : "ltr"}
      style={{ fontFamily: t("locale") === "ar" ? "Amiri, serif" : "inherit" }}
    >
      <ContactPurple />

      <footer className="mx-auto mb-8 flex w-full flex-col items-center overflow-x-hidden px-2 py-8 sm:px-4 md:px-6">
        <div className="relative flex h-auto w-full flex-col gap-8 overflow-hidden rounded-2xl bg-black px-4 py-8 sm:px-6 md:h-[400px] md:flex-row md:justify-between md:gap-10 md:py-10">
          <GlowingEffect
            proximity={100}
            spread={120}
            blur={4}
            movementDuration={1.5}
            borderWidth={5}
          />

          {/* Logo and description */}
          <motion.div
            className="flex min-w-[140px] flex-1 flex-col items-center md:items-start"
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-4 flex cursor-pointer items-center gap-2">
              <Link href="/">
                <img
                  src="/assets/home/logo.png"
                  alt="KLUGSYS"
                  className="h-[60px] w-auto max-w-[140px] object-contain"
                />
              </Link>
            </div>
            <motion.p
              className="mb-6 text-center text-sm text-gray-300 md:text-left md:text-base"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              viewport={{ once: true }}
            >
              {t("description")}
            </motion.p>
          </motion.div>

          {/* Useful Links */}
          <motion.div
            className="mt-8 flex min-w-[90px] flex-1 flex-col items-start md:mt-0"
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="mb-4 font-semibold text-white">
              {t("usefulLinks.title")}
            </h3>
            <ul className="space-y-2 text-base text-gray-300">
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">{t("usefulLinks.home")}</Link>
              </motion.li>
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">{t("usefulLinks.aboutUs")}</Link>
              </motion.li>
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">{t("usefulLinks.blog")}</Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            className="mt-8 flex min-w-[90px] flex-1 flex-col items-start md:mt-0"
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="mb-4 font-semibold text-white">
              {t("company.title")}
            </h3>
            <ul className="space-y-2 text-base text-gray-300">
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">{t("company.contact")}</Link>
              </motion.li>
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">
                  {t("usefulLinks.termsAndConditions")}
                </Link>
              </motion.li>
              <motion.li whileHover={{ y: -4 }}>
                <Link href="/">
                  {t("usefulLinks.privacyPolicy")}
                </Link>
              </motion.li>
            </ul>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            className="flex-2 mt-8 flex min-w-[160px] flex-col items-start md:mt-0"
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="mb-4 font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#">
                <Image
                  src="/assets/home/linked-in.png"
                  alt="LinkedIn"
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain md:h-8 md:w-8"
                />
              </Link>
              {/* Add more icons below if needed */}
              {/* Example:
              <Link href="https://twitter.com/yourcompany">
                <Image
                  src="/assets/home/twitter.png"
                  alt="Twitter"
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain md:h-8 md:w-8"
                />
              </Link> 
              */}
            </div>
          </motion.div>
        </div>

        {/* <div
          className="mt-4 flex w-screen flex-row items-center justify-center gap-8 px-4 py-0 text-base font-medium text-white"
        >
          <Link href="/impressum" className="hover:underline">
            {t("legal.impressum")}
          </Link>
          <Link href="/datenschutz" className="hover:underline">
            {t("legal.datenschutz")}
          </Link>
        </div> */}
      </footer>
    </div>
  );
}

