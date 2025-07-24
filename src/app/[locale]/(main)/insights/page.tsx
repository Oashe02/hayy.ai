// "use client";
// import Image from "next/image";
// import React from "react";
// import { Boxes } from "@/components/ui/background-boxes";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
// import CTA from "@/components/CTA/cta";

// export default function insights() {
// 	return (
// 		<>
// 			<div className="relative flex h-[calc(90vh-85px)] w-full flex-col items-center justify-center overflow-hidden bg-[#040711]">
// 				<Boxes />
// 				{/* <div className="absolute inset-0 w-full h-full bg-purple-500 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" /> */}

// 				<div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:gap-16 sm:px-12 md:grid-cols-2 lg:px-20">
// 					<div className="px-2 text-center sm:px-0 md:text-left">
// 						<h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-5xl">
// 							Unleashing Intelligence & Innovation – Insights from the Forefront
// 							of Digital Transformation
// 						</h1>

// 						<div className="flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
// 							<Link href="/contact-us">
// 								<Button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-100 sm:text-base">
// 									Get qoutes
// 								</Button>
// 							</Link>
// 						</div>
// 					</div>

// 					<div className="relative h-[176px] w-full sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
// 						<Image
// 							src="/ai3.gif"
// 							alt="AI Abstract Illustration"
// 							fill
// 							className="object-contain"
// 							priority
// 						/>
// 					</div>
// 				</div>
// 			</div>

// 			{/* <section className="relative h-[calc(100vh-100px)] w-full bg-[#8743B6] text-white overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-20">
  
  
// </section> */}

// 			<section className="bg-[#040711]">
// 				<section className="relative flex w-full flex-col items-center justify-center px-4 pt-20 sm:px-8 lg:px-20">
// 					{/* Background image container */}
// 					<div className="relative h-[400px] w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl sm:h-[450px]">
// 						<Image
// 							src="/insight-container.png"
// 							alt="Hero Image"
// 							fill
// 							className="object-cover"
// 							priority
// 						/>
// 					</div>
// 					<CardContainer className="inter-var">
// 						<CardBody className="group/card w-2xl relative -mt-40 h-auto rounded-xl border border-black/[0.1] bg-gray-900 p-6 text-white dark:border-white/[0.2] dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] sm:w-[40rem]">
// 							<CardItem>
// 								<h4 className="text-l mb-6 font-bold sm:text-xl md:text-2xl">
// 									<span>Fueling the</span>{" "}
// 									<span className="text-purple-500">Future</span> of Tech with{" "}
// 									<span className="text-purple-500">Insight</span>
// 								</h4>
// 							</CardItem>
// 							<CardItem>
// 								<p className="sm:text-md text-grey-700 text-base leading-relaxed">
// 									We are passionate about advancing conversation in enterprise
// 									AI, software development, and immersive technology. In our
// 									Insights section,{" "}
// 									<span className="text-purple-600">KLUGSYS</span> experts share
// 									thought leadership, discuss emerging trends, and provide
// 									practical guidance to help you navigate the future of tech.
// 									Dive into our resources to inform and inspire your digital
// 									transformation journey.
// 								</p>
// 							</CardItem>

// 							{/* <div className="flex justify-between items-center mt-2"> */}

// 							{/* <CardItem
//             translateZ={20}
//             as="button"
//             className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
//           >
//             Read More
//           </CardItem> */}
// 							{/* </div> */}
// 						</CardBody>
// 					</CardContainer>
// 				</section>

// 				{/* <section className="w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16  text-black">
//   <div className="max-w-5xl mx-auto text-center">
//     <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
//       <span>Fueling the</span> <span className=" text-purple-500">Future</span> of Tech with <span className=" text-purple-500">Insight</span>
//     </h2>
//     <p className="text-base sm:text-lg text-grey-700 leading-relaxed">
//       We are passionate about advancing conversation in enterprise AI, software development, and immersive technology.
//       In our Insights section, <span className="text-purple-600">KLUGSYS</span> experts share thought leadership, discuss emerging trends, and provide practical
//       guidance to help you navigate the future of tech. Dive into our resources to inform and inspire your digital
//       transformation journey.
//     </p>
//   </div>
// </section> */}

// 				<section className="w-full px-4 py-16 text-white sm:px-8">
// 					<div className="mx-auto max-w-7xl lg:flex lg:gap-8">
// 						{/* Left Column */}
// 						<div className="top-8 mb-10 h-fit w-full lg:sticky lg:mb-0 lg:w-1/2">
// 							<h2 className="mb-4 text-3xl font-bold sm:text-4xl">
// 								<span className="text-purple-500">Blog</span>
// 							</h2>
// 							<p className="mb-6 text-base text-gray-300 sm:text-lg">
// 								Explore articles, updates, and expert insights on a regular
// 								basis. Our blog covers a range of timely topics and deep dives,
// 								such as:
// 							</p>
// 							<div className="relative h-[176px] w-full rounded-xl sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
// 								<Image
// 									src="/blog-hero.webp"
// 									alt="AI Abstract Illustration"
// 									fill
// 									className="rounded-xl object-contain"
// 									priority
// 								/>
// 							</div>
// 						</div>

// 						{/* Right Column */}
// 						<div className="w-full space-y-6 lg:w-1/2">
// 							{[
// 								{
// 									title: "Beyond Automation: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:49:04.681Z-colored-hexagons-with-technology-items-and-the-wor-2025-03-09-03-14-38-utc%20(1).webp",
// 									description:
// 										"Why Autonomous AI Agents Are the Future of Enterprise Efficiency.",
// 								},
// 								{
// 									title: "The Ethical Imperative: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:31:16.588Z-computer-program-on-computer-2025-02-11-15-45-13-utc%20(1).webp",
// 									description:
// 										"Building Trustworthy AI Agents with Data Privacy by Design.",
// 								},
// 								{
// 									title: "RAG vs. Fine-Tuning: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:36:08.798Z-college-students-reviewing-programing-code-2025-01-29-08-36-04-utc%20(1).webp",
// 									description:
// 										"Choosing the Right LLM Strategy for Your AI Initiative.",
// 								},
// 								{
// 									title: "Reinventing Supply Chains: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:40:26.919Z-explaining-colleague-how-lamp-works-2025-03-14-15-09-05-utc%20(1).webp",
// 									description:
// 										"How Multi-Agent Systems Are Revolutionizing Logistics.",
// 								},
// 								{
// 									title: "Self-Hosted AI: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:50:09.028Z-your-personal-ai-assistant-making-the-future-of-t-2024-12-07-01-17-02-utc%20(1).webp",
// 									description:
// 										"The Key to Data Sovereignty in Regulated Industries.",
// 								},
// 								{
// 									title: "The AI-Augmented Workforce: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:44:21.147Z-tech-support-brainstorms-ways-to-use-ai-2025-02-19-23-04-29-utc%20(1).webp",
// 									description: "Empowering Employees with Intelligent Agents.",
// 								},
// 								{
// 									title: "Scaling Software: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:45:57.093Z-data-science-specialists-working-at-office-togethe-2025-01-08-20-36-19-utc%20(1).webp",
// 									description:
// 										"Full Stack Strategies for Enterprise Applications.",
// 								},
// 								{
// 									title: "Blockchain in Business: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:42:50.543Z-blockchain-for-online-payments-and-money-transacti-2025-03-18-18-16-22-utc%20(1).webp",
// 									description:
// 										"Enhancing Transparency and Traceability in Supply Chains.",
// 								},
// 								{
// 									title: "VR for Training: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:47:23.836Z-people-wearing-virtual-reality-goggles-with-touchi-2024-12-13-04-33-26-utc%20(1).webp",
// 									description:
// 										"Transforming Industrial Education with Virtual Reality.",
// 								},
// 								{
// 									title: "AR in Marketing: ",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T11:48:15.327Z-white-collar-workers-are-meeting-at-office-2024-11-16-22-31-39-utc%20(1).webp",
// 									description:
// 										"Creating Immersive Customer Experiences with Augmented Reality.",
// 								},
// 							].map((item, index) => (
// 								<div
// 									key={index}
// 									className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1C] shadow-md transition hover:shadow-lg sm:flex-row"
// 								>
// 									{/* Image */}
// 									<div className="relative h-48 w-full sm:h-auto sm:w-1/3">
// 										<img
// 											src={item.image}
// 											alt={item.title}
// 											className="h-full w-full object-cover"
// 										/>
// 									</div>

// 									{/* Content */}
// 									<div className="flex flex-col justify-center p-5 sm:w-2/3">
// 										<h3 className="mb-2 text-base font-semibold leading-snug text-white sm:text-lg">
// 											{item.title}
// 										</h3>
// 										<p className="mb-4 text-sm leading-relaxed text-gray-400 sm:text-base">
// 											{item.description}
// 										</p>
// 										{/* <a
//               href="#" onClick={(e) => e.preventDefault()}
//               className="text-purple-500 text-sm sm:text-base font-semibold hover:underline"
//             >
//               Read More
//             </a> */}
// 									</div>
// 								</div>
// 							))}
// 						</div>
// 					</div>
// 				</section>

// 				<section className="w-full px-4 py-16 text-white sm:px-8 lg:px-20">
// 					<div className="grid grid-cols-1 gap-10 md:grid-cols-2">
// 						{/* Left Sticky Section */}
// 						<div className="top-8 h-fit w-full self-start md:sticky">
// 							<h2 className="mb-4 text-3xl font-bold sm:text-4xl">
// 								Whitepaper <span className="text-purple-500">& </span>Guide
// 							</h2>
// 							<p className="text-base text-gray-300 sm:text-lg">
// 								In-depth analyses and how-to guides for decision-makers and
// 								practitioners. Our whitepapers provide research- backed insights
// 								and strategic frameworks. Upcoming and available titles include:
// 							</p>
// 						</div>

// 						{/* Right Cards Section */}
// 						<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
// 							{[
// 								{
// 									title: "The Enterprise Guide to Autonomous AI Agent Adoption",
// 									desc: "A Phased Playbook for Success.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:39:28.916Z-researchers-collaborating-on-developing-ai-system-2025-02-20-02-30-29-utc.webp",
// 								},
// 								{
// 									title: " Securing Your AI",
// 									desc: " Best Practices for On-Premises & Hybrid AI Deployments.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:37:39.137Z-men-with-artificial-intelligence-2025-01-08-08-57-48-utc.webp",
// 								},
// 								{
// 									title: "Measuring AI ROI",
// 									desc: "A Framework for Quantifying the Value of Intelligent Automation.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:31:19.045Z-close-up-hands-holding-tablet-on-background-of-fin-2025-02-12-08-08-17-utc%20(1).webp",
// 								},
// 								{
// 									title: "Generative AI in the Enterprise",
// 									desc: "From Content Creation to Strategic Decision-Making.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:40:47.241Z-ai-generative-app-woman-chatting-with-artificial-2025-02-13-01-05-12-utc.webp",
// 								},
// 								{
// 									title: "Next-Gen Software Architecture",
// 									desc: "Building Scalable Full Stack Systems.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:26:30.872Z-revolutionizing-with-ai-expanding-horizons-throug-2024-12-07-00-02-52-utc%20(1).webp",
// 								},
// 								{
// 									title: "Blockchain for Business",
// 									desc: "Unlocking Trust and Efficiency with DLT.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:33:11.496Z-laptop-computer-with-annual-report-on-screen-stand-2025-02-18-01-27-03-utc%20(1).webp",
// 								},
// 								{
// 									title: "The Business Case for Immersive Tech",
// 									desc: "VR & AR’s Role in Enterprise Innovation.",
// 									image:
// 										"https://d33609liqwio9r.cloudfront.net/2025-07-19T12:50:45.513Z-young-professional-experiencing-advanced-virtual-r-2025-02-21-10-10-01-utc%20(3).webp",
// 								},
// 							].map((item, index) => (
// 								<div
// 									key={index}
// 									className="flex flex-col overflow-hidden rounded-xl border-b border-l border-r border-white bg-black shadow-[0_5px_15px_rgba(255,255,255,0.2)]"
// 								>
// 									<img
// 										src={item.image}
// 										alt={item.title}
// 										className="h-40 w-full object-cover"
// 									/>
// 									<div className="flex h-[120px] flex-col justify-between bg-gray-900 p-4 text-white">
// 										<h3 className="text-md font-semibold leading-snug">
// 											{item.title}
// 										</h3>
// 										<p className="mt-2 line-clamp-3 text-sm">{item.desc}</p>
// 									</div>
// 								</div>
// 							))}
// 						</div>
// 					</div>
// 				</section>

// 				<section className="w-full px-4 py-20 text-white sm:px-8 lg:px-16">
// 					<div className="mx-auto mb-12 max-w-7xl text-center">
// 						<h2 className="mb-4 text-3xl font-bold sm:text-4xl">
// 							Webinars <span className="text-purple-500">&</span> Videos
// 						</h2>
// 						<p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
// 							Live and on-demand learning opportunities from the KLUGSYS team.
// 							Join us for webinars, virtual panels, and video series such as:
// 						</p>
// 					</div>

// 					<div className="mx-auto max-w-7xl space-y-8">
// 						{[
// 							{
// 								title:
// 									"Live Demo: An Autonomous AI Agent Orchestrating a Complex Business Process (Webinar)",
// 								image: "/web1.png",
// 							},
// 							{
// 								title:
// 									"Expert Panel: The Future of AI in Highly Regulated Industries (Panel Discussion)",
// 								image: "/web2.png",
// 							},
// 							{
// 								title:
// 									"Tech Deep Dive: Building Scalable RAG Architectures for Enterprise AI (Technical Webinar)",
// 								image: "/web3.png",
// 							},
// 							{
// 								title:
// 									"Microservices 101: Architecting a Microservices-Based Enterprise Application (Webinar)",
// 								image: "/web4.png",
// 							},
// 							{
// 								title:
// 									"Exploring the Metaverse: Opportunities for Enterprises in VR/AR (Video Series)",
// 								image: "/virtual.jpg",
// 							},
// 							{
// 								title:
// 									"Case Study Walkthrough: Implementing Blockchain for Secure Data Exchange (Video)",
// 								image: "/web6.png",
// 							},
// 						]
// 							.reduce<{ title: string; image: string }[][]>(
// 								(rows, item, index) => {
// 									if (index % 2 === 0) rows.push([item]);
// 									else rows[rows.length - 1].push(item);
// 									return rows;
// 								},
// 								[],
// 							)
// 							.map((pair, rowIndex) => (
// 								<div
// 									key={rowIndex}
// 									className="flex flex-col gap-6 sm:flex-row sm:gap-8"
// 								>
// 									{pair.map((item, colIndex) => {
// 										const isWide =
// 											(rowIndex % 2 === 0 && colIndex === 0) ||
// 											(rowIndex % 2 === 1 && colIndex === 1);

// 										return (
// 											<div
// 												key={item.title}
// 												className={`${
// 													isWide ? "w-full sm:w-2/3" : "w-full sm:w-1/3"
// 												} flex transform flex-col rounded-xl border border-none bg-gray-900 p-4 text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-600 hover:shadow-[0_8px_30px_rgb(128_90_213_/_0.25)]`}
// 											>
// 												<div className="mb-4 h-48 w-full overflow-hidden rounded-xl">
// 													<img
// 														src={item.image}
// 														alt={item.title}
// 														className="h-full w-full object-cover"
// 													/>
// 												</div>
// 												<h3 className="text-base font-semibold leading-snug sm:text-lg">
// 													{item.title}
// 												</h3>
// 											</div>
// 										);
// 									})}
// 								</div>
// 							))}
// 					</div>
// 				</section>

// 				{/* <CTA/> */}
// 			</section>
// 		</>
// 	);
// }



"use client";
import Image from "next/image";
import React from "react";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import CTA from "@/components/CTA/cta";
import { useTranslations } from "next-intl";

// Define TypeScript interfaces for translation data
interface ImageData {
  src: string;
  alt: string;
}

interface BlogItem {
  title: string;
  description: string;
  image: ImageData;
}

interface WhitepaperItem {
  title: string;
  description: string;
  image: ImageData;
}

interface WebinarItem {
  title: string;
  image: ImageData;
}

interface InsightsPageData {
  hero: {
    title: string;
    button: string;
    image: ImageData;
  };
  mainSection: {
    title: string;
    description: string;
    image: ImageData;
  };
  blog: {
    title: string;
    description: string;
    image: ImageData;
    items: BlogItem[];
  };
  whitepapers: {
    title: string;
    description: string;
    items: WhitepaperItem[];
  };
  webinars: {
    title: string;
    description: string;
    items: WebinarItem[];
  };
}

export default function Insights() {
  const t = useTranslations();
  const data: InsightsPageData = t.raw("InsightsPage");

  return (
    <>
      <div
        className="relative flex h-[calc(90vh-85px)] w-full flex-col items-center justify-center overflow-hidden bg-[#040711]"
        dir={t("locale") === "ar" ? "rtl" : "ltr"}
      >
        <Boxes />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:gap-16 sm:px-12 md:grid-cols-2 lg:px-20">
          <div className="px-2 text-center sm:px-0 md:text-left">
            <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-5xl">
              {data.hero.title}
            </h1>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
              <Link href="/contact-us">
                <Button className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-100 sm:text-base">
                  {data.hero.button}
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-[176px] w-full sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
            <Image
              src={data.hero.image.src}
              alt={data.hero.image.alt}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      <section className="bg-[#040711]">
        <section className="relative flex w-full flex-col items-center justify-center px-4 pt-20 sm:px-8 lg:px-20">
          <div className="relative h-[400px] w-full max-w-5xl overflow-hidden rounded-2xl shadow-xl sm:h-[450px]">
            <Image
              src={data.mainSection.image.src}
              alt={data.mainSection.image.alt}
              fill
              className="object-cover"
              priority
            />
          </div>
          <CardContainer className="inter-var">
            <CardBody className="group/card w-2xl relative -mt-40 h-auto rounded-xl border border-black/[0.1] bg-gray-900 p-6 text-white dark:border-white/[0.2] dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] sm:w-[40rem]">
              <CardItem>
                <h4
                  className="text-l mb-6 font-bold sm:text-xl md:text-2xl"
                  dangerouslySetInnerHTML={{
                    __html: data.mainSection.title.replace(
                      /<span>(.*?)<\/span>/g,
                      '<span className="text-purple-500">$1</span>',
                    ),
                  }}
                />
              </CardItem>
              <CardItem>
                <p
                  className="sm:text-md text-grey-700 text-base leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: data.mainSection.description.replace(
                      "<span>KLUGSYS</span>",
                      '<span className="text-purple-600">KLUGSYS</span>',
                    ),
                  }}
                />
              </CardItem>
            </CardBody>
          </CardContainer>
        </section>

        <section className="w-full px-4 py-16 text-white sm:px-8">
          <div className="mx-auto max-w-7xl lg:flex lg:gap-8">
            <div className="top-8 mb-10 h-fit w-full lg:sticky lg:mb-0 lg:w-1/2">
              <h2
                className="mb-4 text-3xl font-bold sm:text-4xl"
                dangerouslySetInnerHTML={{
                  __html: data.blog.title.replace(
                    "Blog",
                    '<span className="text-purple-500">Blog</span>',
                  ),
                }}
              />
              <p className="mb-6 text-base text-gray-300 sm:text-lg">
                {data.blog.description}
              </p>
              <div className="relative h-[176px] w-full rounded-xl sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
                <Image
                  src={data.blog.image.src}
                  alt={data.blog.image.alt}
                  fill
                  className="rounded-xl object-contain"
                  priority
                />
              </div>
            </div>
            <div className="w-full space-y-6 lg:w-1/2">
              {data.blog.items.map((item: BlogItem, index: number) => (
                <div
                  key={index}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F1C] shadow-md transition hover:shadow-lg sm:flex-row"
                >
                  <div className="relative h-48 w-full sm:h-auto sm:w-1/3">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:w-2/3">
                    <h3 className="mb-2 text-base font-semibold leading-snug text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-gray-400 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full px-4 py-16 text-white sm:px-8 lg:px-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="top-8 h-fit w-full self-start md:sticky">
              <h2
                className="mb-4 text-3xl font-bold sm:text-4xl"
                dangerouslySetInnerHTML={{
                  __html: data.whitepapers.title.replace(
                    "&",
                    '<span className="text-purple-500">&</span>',
                  ),
                }}
              />
              <p className="text-base text-gray-300 sm:text-lg">
                {data.whitepapers.description}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {data.whitepapers.items.map((item: WhitepaperItem, index: number) => (
                <div
                  key={index}
                  className="flex flex-col overflow-hidden rounded-xl border-b border-l border-r border-white bg-black shadow-[0_5px_15px_rgba(255,255,255,0.2)]"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="h-40 w-full object-cover"
                  />
                  <div className="flex h-[120px] flex-col justify-between bg-gray-900 p-4 text-white">
                    <h3 className="text-md font-semibold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full px-4 py-20 text-white sm:px-8 lg:px-16">
          <div className="mx-auto mb-12 max-w-7xl text-center">
            <h2
              className="mb-4 text-3xl font-bold sm:text-4xl"
              dangerouslySetInnerHTML={{
                __html: data.webinars.title.replace(
                  "&",
                  '<span className="text-purple-500">&</span>',
                ),
              }}
            />
            <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
              {data.webinars.description}
            </p>
          </div>
          <div className="mx-auto max-w-7xl space-y-8">
            {data.webinars.items
              .reduce((rows: WebinarItem[][], item: WebinarItem, index: number) => {
                if (index % 2 === 0) rows.push([item]);
                else rows[rows.length - 1].push(item);
                return rows;
              }, [])
              .map((pair: WebinarItem[], rowIndex: number) => (
                <div
                  key={rowIndex}
                  className="flex flex-col gap-6 sm:flex-row sm:gap-8"
                >
                  {pair.map((item: WebinarItem, colIndex: number) => {
                    const isWide =
                      (rowIndex % 2 === 0 && colIndex === 0) ||
                      (rowIndex % 2 === 1 && colIndex === 1);
                    return (
                      <div
                        key={item.title}
                        className={`${
                          isWide ? "w-full sm:w-2/3" : "w-full sm:w-1/3"
                        } flex transform flex-col rounded-xl border border-none bg-gray-900 p-4 text-white transition-all duration-300 ease-in-out hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-600 hover:shadow-[0_8px_30px_rgb(128_90_213_/_0.25)]`}
                      >
                        <div className="mb-4 h-48 w-full overflow-hidden rounded-xl">
                          <img
                            src={item.image.src}
                            alt={item.image.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <h3 className="text-base font-semibold leading-snug sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              ))}
          </div>
        </section>

        {/* <CTA /> */}
      </section>
    </>
  );
}
