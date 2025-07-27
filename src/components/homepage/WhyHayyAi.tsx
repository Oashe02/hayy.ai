import * as React from "react";
import { motion, Variants } from "framer-motion";

const CodeIcon = () => (
	<svg
		width={120}
		height={120}
		viewBox="0 0 120 120"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<rect width={120} height={120} rx={32} fill="#6C57DB" fillOpacity={0.06} />
		<path
			d="M50.7531 77.7291C50.4139 77.7291 50.0439 77.6366 49.7356 77.4825C47.3614 76.28 45.3264 74.4916 43.8464 72.2716C42.6131 70.4216 42.6131 68.0475 43.8464 66.1975C45.3264 63.9775 47.3614 62.1891 49.7356 61.0175C50.8764 60.4316 52.2639 60.925 52.8497 62.0658C53.4356 63.2066 52.9731 64.5941 51.8014 65.18C50.1364 66.0125 48.7181 67.2766 47.7006 68.8183C47.5156 69.0958 47.5156 69.4658 47.7006 69.7741C48.7181 71.3158 50.1364 72.58 51.8014 73.4125C52.9422 73.9983 53.4047 75.3858 52.8497 76.5266C52.4181 77.2666 51.5856 77.7291 50.7531 77.7291Z"
			fill="#22B1B7"
		/>
		<path
			d="M69.895 77.7285C69.0317 77.7285 68.23 77.266 67.8292 76.4643C67.2433 75.3235 67.7058 73.936 68.8775 73.3501C70.5425 72.5176 71.9608 71.2535 72.9783 69.7118C73.1633 69.4343 73.1633 69.0643 72.9783 68.756C71.9608 67.2143 70.5425 65.9501 68.8775 65.1176C67.7367 64.5318 67.2742 63.1443 67.8292 62.0035C68.415 60.8626 69.8025 60.4001 70.9433 60.9551C73.3175 62.1576 75.3525 63.946 76.8325 66.166C78.0658 68.016 78.0658 70.3901 76.8325 72.2401C75.3525 74.4601 73.3175 76.2485 70.9433 77.4201C70.5733 77.636 70.2342 77.7285 69.895 77.7285Z"
			fill="#22B1B7"
		/>
		<path
			d="M69.2498 93.1452H50.7498C34.0073 93.1452 26.854 85.9919 26.854 69.2494V50.7493C26.854 34.0068 34.0073 26.8535 50.7498 26.8535H69.2498C85.9923 26.8535 93.1457 34.0068 93.1457 50.7493V69.2494C93.1457 85.9919 85.9923 93.1452 69.2498 93.1452ZM50.7498 31.4785C36.5357 31.4785 31.479 36.5352 31.479 50.7493V69.2494C31.479 83.4635 36.5357 88.5202 50.7498 88.5202H69.2498C83.464 88.5202 88.5207 83.4635 88.5207 69.2494V50.7493C88.5207 36.5352 83.464 31.4785 69.2498 31.4785H50.7498Z"
			fill="#22B1B7"
		/>
		<path
			d="M29.8774 50.0093C28.6133 50.0093 27.5649 48.961 27.5649 47.6968C27.5649 46.4327 28.5824 45.3843 29.8774 45.3843L89.1392 45.3535C90.4034 45.3535 91.4517 46.4018 91.4517 47.666C91.4517 48.9302 90.4342 49.9785 89.1392 49.9785L29.8774 50.0093Z"
			fill="#22B1B7"
		/>
	</svg>
);

const BarChartIcon = () => (
	<svg
		width={120}
		height={120}
		viewBox="0 0 120 120"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<rect width={120} height={120} rx={32} fill="#6C57DB" fillOpacity={0.06} />
		<path
			d="M54.1736 78.9621H42.4878C41.2236 78.9621 40.1753 77.9138 40.1753 76.6496V60.863C40.1753 57.6563 42.7961 55.0352 46.0028 55.0352H54.1736C55.4378 55.0352 56.4861 56.0835 56.4861 57.3477V76.6185C56.4861 77.9135 55.4378 78.9621 54.1736 78.9621ZM44.8003 74.3371H51.8611V59.6913H46.0028C45.3553 59.6913 44.8003 60.2152 44.8003 60.8935V74.3371Z"
			fill="#22B1B7"
		/>
		<path
			d="M65.8264 78.9624H54.1406C52.8765 78.9624 51.8281 77.9141 51.8281 76.6499V46.8646C51.8281 43.658 54.4489 41.0371 57.6556 41.0371H62.3423C65.5489 41.0371 68.1698 43.658 68.1698 46.8646V76.6499C68.1389 77.9141 67.1214 78.9624 65.8264 78.9624ZM56.4839 74.3374H63.5448V46.8646C63.5448 46.2171 63.0206 45.6621 62.3423 45.6621H57.6556C57.0081 45.6621 56.4531 46.1863 56.4531 46.8646V74.3374H56.4839Z"
			fill="#22B1B7"
		/>
		<path
			d="M77.5149 78.9611H65.8291C64.5649 78.9611 63.5166 77.9128 63.5166 76.6486V62.6191C63.5166 61.355 64.5649 60.3066 65.8291 60.3066H73.9999C77.2066 60.3066 79.8274 62.9275 79.8274 66.1341V76.6486C79.8274 77.9128 78.8099 78.9611 77.5149 78.9611ZM68.1416 74.3361H75.2024V66.1341C75.2024 65.4866 74.6783 64.9316 73.9999 64.9316H68.1416V74.3361Z"
			fill="#22B1B7"
		/>
		<path
			d="M69.2498 93.1452H50.7498C34.0073 93.1452 26.854 85.9919 26.854 69.2494V50.7493C26.854 34.0068 34.0073 26.8535 50.7498 26.8535H69.2498C85.9923 26.8535 93.1457 34.0068 93.1457 50.7493V69.2494C93.1457 85.9919 85.9923 93.1452 69.2498 93.1452ZM50.7498 31.4785C36.5357 31.4785 31.479 36.5352 31.479 50.7493V69.2494C31.479 83.4635 36.5357 88.5202 50.7498 88.5202H69.2498C83.464 88.5202 88.5207 83.4635 88.5207 69.2494V50.7493C88.5207 36.5352 83.464 31.4785 69.2498 31.4785H50.7498Z"
			fill="#22B1B7"
		/>
	</svg>
);

const WalletIcon = () => (
	<svg
		width={120}
		height={120}
		viewBox="0 0 120 120"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<rect width={120} height={120} rx={32} fill="#6C57DB" fillOpacity={0.06} />
		<path
			d="M77.6985 93.1465H42.3018C34.6243 93.1465 28.396 86.9182 28.396 79.2407V58.4898C28.396 50.8123 34.6243 44.584 42.3018 44.584H77.6985C85.376 44.584 91.6043 50.8123 91.6043 58.4898V62.9298C91.6043 64.194 90.556 65.2423 89.2918 65.2423H83.0635C81.9843 65.2423 80.9977 65.6432 80.2885 66.3832L80.2577 66.414C79.3943 67.2465 78.9935 68.3873 79.086 69.559C79.271 71.594 81.2135 73.2282 83.4335 73.2282H89.2918C90.556 73.2282 91.6043 74.2765 91.6043 75.5407V79.2098C91.6043 86.9182 85.376 93.1465 77.6985 93.1465ZM42.3018 49.209C37.1835 49.209 33.021 53.3715 33.021 58.4898V79.2407C33.021 84.359 37.1835 88.5215 42.3018 88.5215H77.6985C82.8168 88.5215 86.9793 84.359 86.9793 79.2407V77.884H83.4335C78.7777 77.884 74.831 74.4307 74.461 69.9907C74.2143 67.4623 75.1393 64.9648 76.9893 63.1457C78.5927 61.5115 80.751 60.6173 83.0635 60.6173H86.9793V58.4898C86.9793 53.3715 82.8168 49.209 77.6985 49.209H42.3018Z"
			fill="#22B1B7"
		/>
		<path
			d="M30.7085 63.576C29.4443 63.576 28.396 62.5277 28.396 61.2635V47.1729C28.396 42.5787 31.2943 38.416 35.5802 36.7819L60.0618 27.5319C62.5902 26.576 65.396 26.9153 67.5852 28.457C69.8052 29.9987 71.1002 32.4962 71.1002 35.1787V46.8953C71.1002 48.1594 70.0518 49.2078 68.7877 49.2078C67.5235 49.2078 66.4752 48.1594 66.4752 46.8953V35.1787C66.4752 34.007 65.9202 32.9278 64.9335 32.2494C63.9468 31.5711 62.7752 31.4169 61.6652 31.8486L37.1835 41.0986C34.686 42.0544 32.9902 44.4904 32.9902 47.1729V61.2635C33.021 62.5585 31.9727 63.576 30.7085 63.576Z"
			fill="#22B1B7"
		/>
		<path
			d="M83.4351 77.8839C78.7792 77.8839 74.8326 74.4305 74.4626 69.9905C74.2159 67.4314 75.1409 64.9339 76.9909 63.1147C78.5634 61.5114 80.7218 60.6172 83.0343 60.6172H89.4476C92.5001 60.7097 94.8434 63.1147 94.8434 66.0747V72.4263C94.8434 75.3863 92.5001 77.7914 89.5401 77.8839H83.4351ZM89.3859 65.2422H83.0651C81.9859 65.2422 80.9992 65.643 80.2901 66.383C79.3959 67.2464 78.9642 68.418 79.0876 69.5897C79.2726 71.6247 81.2151 73.2589 83.4351 73.2589H89.4784C89.8792 73.2589 90.2492 72.8889 90.2492 72.4263V66.0747C90.2492 65.6122 89.8792 65.273 89.3859 65.2422Z"
			fill="#22B1B7"
		/>
		<path
			d="M66.1668 62.3125H44.5835C43.3193 62.3125 42.271 61.2642 42.271 60C42.271 58.7358 43.3193 57.6875 44.5835 57.6875H66.1668C67.431 57.6875 68.4793 58.7358 68.4793 60C68.4793 61.2642 67.431 62.3125 66.1668 62.3125Z"
			fill="#22B1B7"
		/>
	</svg>
);

const features = [
	{
		icon: (
			<img
				src="/assets/home/code-1 1.png"
				alt="Code Icon"
				className="h-full w-full object-contain"
			/>
		),
		title: "Truly Agentic",
		description: "Executes tasks, handles conversations, closes loops.",
	},
	{
		icon: (
			<img
				src="/assets/home/empty-wallet 1.png"
				alt="Wallet Icon"
				className="h-full w-full object-contain"
			/>
		),
		title: "AI Companion, Not Just Assistant",
		description: "Hayy.AI thinks, reacts, and follows up.",
	},
	{
		icon: (
			<img
				src="/assets/home/chart-square 1.png"
				alt="Trending chart Icon"
				className="h-full w-full object-contain"
			/>
		),
		title: "Scalable by Design",
		description: "Built for buyers, agents, and developers alike.",
	},
];

const FeatureCard = ({
	icon,
	title,
	description,
}: {
	icon: React.ReactNode;
	title: string;
	description: string;
}) => (
	<motion.div
		className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-[#22B1B7] bg-white/80 p-8 shadow-lg shadow-gray-500/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-teal-500/10"
		variants={{
			hidden: { opacity: 0, scale: 0.9 },
			visible: { opacity: 1, scale: 1 },
		}}
	>
		<div className="mb-6 flex h-12 w-12 items-center justify-center">
			{icon}
		</div>
		<h3 className="text-center text-2xl font-bold text-[#213D39]">{title}</h3>
		<p className="mt-2 text-center text-base font-light text-[#213D39]">
			{description}
		</p>
	</motion.div>
);

const WhyHayyAISection = () => {
	const sectionVariants: Variants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				duration: 0.5,
				staggerChildren: 0.2,
			},
		},
	};

	return (
		<section className="relative w-full bg-gray-50 px-4 py-24 sm:py-32">
			<div className="absolute left-0 top-0 z-0 h-96 w-96 -translate-x-1/3 -translate-y-1/3 rounded-full bg-teal-200/30 opacity-80 blur-3xl"></div>
			<div className="absolute right-0 top-0 z-0 h-[80%] w-[50%] rounded-tl-[60px] bg-[#97E1E5]/20 blur-3xl filter"></div>

			<motion.div
				className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.5 }}
				variants={sectionVariants}
			>
				<motion.div
					className="relative z-30"
					variants={{
						hidden: { opacity: 0, x: -50 },
						visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
					}}
				>
					<div
						className="absolute -bottom-48 right-16 z-0 h-48 w-96 opacity-40"
						style={{
							backgroundImage: "radial-gradient(#ace6e8 2px, transparent 2px)",
							backgroundSize: "16px 16px",
						}}
					></div>

					<div className="relative z-50">
						<div className="absolute left-0 top-0 z-10 -mt-16 h-[120px] w-40 rounded-tl-[60px] bg-[#E7F9FA]"></div>

						<div className="relative z-50">
							<h2 className="text-4xl font-bold tracking-tight text-[#213D39] sm:text-5xl lg:text-6xl">
								What Is Hayy.AI?{" "}
							</h2>
							<p className="mt-6 text-lg leading-relaxed text-[#5A5F6C]">
								Hayy.AI is your always-on, intelligent real estate companion —
								built with advanced AI agents. It’s not just smart — it acts. It
								negotiates. It follows up.
							</p>
							<p className="mt-6 text-lg leading-relaxed text-[#5A5F6C]">
								Whether you’re a first-time buyer, top agent, or developer —
								Hayy.AI helps you move faster, work smarter, and close better.
							</p>
						</div>
					</div>
				</motion.div>

				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
					<div className="mt-12 space-y-8">
						<FeatureCard {...features[0]} />
					</div>
					<div className="space-y-8">
						<FeatureCard {...features[1]} />
					</div>
					<div className="col-span-full flex justify-center">
						<FeatureCard {...features[2]} />
					</div>
				</div>
			</motion.div>
		</section>
	);
};

export default WhyHayyAISection;
