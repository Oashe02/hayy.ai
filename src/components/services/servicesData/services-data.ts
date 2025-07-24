export type ServiceProps = {
	id: string;
	title: string;
	slug: string;
	shortDescription: string;
	headline: string;
	headline2: string;
	headline2Data: { title: string; description: string }[];
	headline3: string;
	shortDescription2: string;
	headline4: string;
	ctadescription: string;
	keyBenefits: string[];
	headline5: string;
	shortDescription3: string;
	carouselData: { title: string; imgsrc: string; data: string[] }[];
	hoverCardData: { title: string; desc: string; slug: string }[];
	primaryImage: string;
	secondaryImage: string;
	thirdImg: string;
	fourthImg: string;
};

export const servicesData = [
	{
		id: "custom-ai-agent-development",
		title: "Custom AI Agent Development",
		slug: "custom-ai-agent-development",
		shortDescription:
			"Designing and building bespoke autonomous AI agents capable of advanced reasoning, planning, and executing complex multi-step tasks across systems, tailored to your business needs for efficiency and innovation.",
		headline:
			"Custom AI Agent Development – Intelligence Tailored to Your Toughest Challenges",
		headline2: "Transforming Business with Intelligent Automation",
		headline2Data: [
			{
				title: "Seamless Workflow Integration",
				description:
					"AI agents seamlessly integrate with existing enterprise systems to streamline complex processes, boosting efficiency, reducing errors, and enabling cohesive automation tailored to your unique operational workflows and business requirements.",
			},
			{
				title: "Adaptive Decision-Making",
				description:
					"Empowering businesses with AI-driven insights and automation.",
			},
		],
		headline3: "Pioneering Next-Generation AI Solutions",
		shortDescription2:
			"Delivering scalable, secure AI agents for enterprise-grade automation.",
		headline4: "Why Choose Our AI Agents?",
		ctadescription:
			"Partner with our AI experts to design and deploy tailored automation solutions that enhance efficiency, reduce errors, and drive innovation. Contact us to transform your business with intelligent AI agents today.",
		keyBenefits: [
			"Significantly enhanced operational efficiency through intelligent automation",
			"Drastic reduction in manual workload and human errors",
			"Accelerated decision-making with real-time insights",
			"Scalable automation solutions that evolve with your business needs",
			"Competitive advantage through proprietary, tailor-made AI capabilities",
		],
		headline5: "Real-World AI Impact",
		shortDescription3:
			"Explore how AI is solving real-world challenges—optimizing operations, enhancing decision-making, and driving innovation across industries like healthcare, finance, and logistics through practical, measurable, and transformative impact.",
		primaryImage: "/assets/services/7.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:06:16.753Z-Custom%20AI%20Agent%20Dev.webp",
		thirdImg: "/woman-with-AI-agent.webp",
		fourthImg:"https://d33609liqwio9r.cloudfront.net/2025-07-19T14:58:10.814Z-ai-image1.webp",
		keywords: [
			"Custom AI Agents",
			"Autonomous AI",
			"AI Automation",
			"Intelligent Agents",
			"Enterprise AI Solutions",
			"Multi-Agent Systems",
			"AI Integration",
		],
		carouselData: [
			{
				title: "Multi-Agent Systems",
				imgsrc: "/assets/ai/multi-agent.jpg",
				data: [
					"Collaborative AI Automation",
					"Multi-Agent Systems",
					"Sophisticated agents for cohesive automation across enterprise systems.",
					"Collaborative task coordination",
					"Integration with CRM and ERP",
					"Fault-tolerant distributed intelligence",
					"Adaptable to diverse environments",
					"Real-time data sharing",
				],
			},
			{
				title: "Workflow Optimization",
				imgsrc: "/assets/ai/workflow.jpg",
				data: [
					"Streamlined Operations",
					"Workflow Optimization",
					"Automating complex, multi-step workflows for efficiency.",
					"Intelligent decision-making",
					"Scalable process automation",
					"Real-time workflow adjustments",
					"Reduces operational bottlenecks",
					"Customizable workflow logic",
				],
			},
			{
				title: "Custom Architecture",
				imgsrc: "https://d33609liqwio9r.cloudfront.net/2025-07-21T11:08:32.928Z-student-building-it-sequence-on-laptop-2025-03-08-20-05-20-utc.webp",
				data: [
					"Tailored AI Solutions",
					"Custom Architecture",
					"Tailored AI architectures for unique business needs.",
					"Customized system integration",
					"Flexible design frameworks",
					"Supports legacy systems",
					"Future-proof scalability",
					"Optimized performance tuning",
				],
			},
			{
				title: "Secure Integration",
				imgsrc: "/assets/ai/security.jpg",
				data: [
					"Robust System Security",
					"Secure Integration",
					"Robust protocols for secure system integration.",
					"Compliance with industry standards",
					"End-to-end data protection",
					"Legacy system compatibility",
					"Secure API connectivity",
					"Encrypted data workflows",
				],
			},
			{
				title: "Real-Time Monitoring",
				imgsrc: "/assets/ai/monitoring.jpg",
				data: [
					"Actionable AI Insights",
					"Real-Time Monitoring",
					"Analytics tools for tracking AI agent performance in real time.",
					"Real-time insights",
					"Performance dashboards",
					"Actionable analytics",
					"Proactive issue detection",
					"Custom reporting metrics",
				],
			},
		],
		hoverCardData: [
			{
				title: "Supply Chain Automation",
				desc: "Streamline logistics and inventory management with intelligent AI agents for enhanced efficiency.",
				slug: "supply-chain-automation",
				icon: "Bot",
			},
			{
				title: "Customer Service AI",
				desc: "Enhance customer support with natural language AI agents for seamless, responsive interactions.",
				slug: "customer-service-ai",
				icon: "Bot",
			},
			{
				title: "Analytics Solutions",
				desc: "Deliver real-time insights with AI-driven analytics for data-informed decision-making.",
				slug: "analytics-solutions",
				icon: "Bot",
			},
			{
				title: "Process Optimization",
				desc: "Automate complex workflows with AI agents to boost operational efficiency and reduce errors.",
				slug: "process-optimization",
				icon: "Bot",
			},
			{
				title: "Decision Support Systems",
				desc: "Empower strategic decisions with AI-driven insights and natural language reasoning capabilities.",
				slug: "decision-support-systems",
				icon: "Bot",
			},
			{
				title: "Custom AI Integration",
				desc: "Seamlessly integrate tailored AI solutions into enterprise systems for maximum impact.",
				slug: "custom-ai-integration",
				icon: "Bot",
			},
		],
	},
	{
		id: "secure-self-hosted-ai",
		title: "Secure, Self-Hosted AI & Hybrid Solutions",
		slug: "secure-self-hosted-ai",
		shortDescription:
			"Deploying secure, self-hosted AI agents and hybrid solutions to ensure data sovereignty, privacy, and compliance in regulated environments like finance, healthcare, and government.",
		headline: "Data Sovereignty & Control – Secure, Self-Hosted AI Deployments",
		headline2: "Empowering Secure AI in Regulated Environments",
		headline2Data: [
			{
				title: "Data Privacy Assurance",
				description:
					"Maintain full control over sensitive data with on-premises AI deployments, ensuring privacy, compliance, and sovereignty while leveraging advanced AI capabilities for enterprise-grade automation and insights.",
			},
			{
				title: "Regulatory Compliance",
				description:
					"Ensuring data sovereignty and compliance with cutting-edge AI.",
			},
		],
		headline3: "Redefining Secure AI Deployments",
		shortDescription2:
			"Robust AI solutions tailored for privacy and compliance.",
		headline4: "Why Choose Our Secure AI Solutions?",
		ctadescription:
			"Secure your AI infrastructure with our expert team, delivering self-hosted and hybrid solutions that ensure data sovereignty and compliance. Contact us to protect your sensitive operations today.",
		keyBenefits: [
			"Full data ownership and control",
			"Enhanced security and privacy",
			"Compliance with industry regulations (GDPR, HIPAA, etc.)",
			"Reduced risk of data leaks",
			"Ability to deploy advanced AI in regulated or sensitive environments",
		],
		headline5: "Impactful Secure AI Solutions",
		shortDescription3:
			"Delivering secure and impactful AI solutions that prioritize data privacy, regulatory compliance, and real-world effectiveness—empowering organizations to innovate confidently while protecting sensitive information and ensuring responsible, ethical AI deployment.",
		primaryImage: "/assets/services/2.png",
		secondaryImage: "/assets/services/secure-ai.jpg",
		thirdImg: "/assets/services/services2.jpg",
		fourthImg: "/assets/services/ai-image2.png",
		keywords: [
			"On-Premises AI",
			"Data Sovereignty",
			"Hybrid Cloud AI",
			"Regulatory Compliance",
			"Enterprise AI Security",
			"Private AI Deployment",
			"Data Privacy",
		],
		carouselData: [
			{
				title: "On-Premises Deployment",
				imgsrc: "https://d33609liqwio9r.cloudfront.net/2025-07-21T11:08:32.928Z-student-building-it-sequence-on-laptop-2025-03-08-20-05-20-utc.webp",
				data: [
					"Maximum Data Control",
					"On-Premises Deployment",
					"Fully self-hosted AI solutions running on your own infrastructure for maximum control and data sovereignty.",
					"Integration with ERP and CRM",
					"Air-gapped environment support",
					"Low-latency performance",
					"Robust access controls",
					"Optimized resource utilization",
				],
			},
			{
				title: "Hybrid Cloud Integration",
				imgsrc: "/assets/ai/monitoring.jpg",
				data: [
					"Balanced Scalability",
					"Hybrid Cloud Integration",
					"Secure hybrid cloud setups that balance on-premises control with cloud scalability.",
					"Seamless cloud connectivity",
					"Secure data transfer protocols",
					"Scalable infrastructure design",
					"High availability configurations",
					"Cost-efficient scaling",
				],
			},
			{
				title: "Regulatory Compliance",
				imgsrc: "/assets/home/ai_intro_1.jpeg",
				data: [
					"Industry-Standard Compliance",
					"Regulatory Compliance",
					"Robust data governance frameworks for GDPR, HIPAA, and other standards.",
					"Audit trails implementation",
					"Consent management systems",
					"Data residency controls",
					"Sector-specific compliance",
					"Continuous compliance monitoring",
				],
			},
			{
				title: "Advanced Security Protocols",
				imgsrc: "/assets/home/ai_intro_2.jpeg",
				data: [
					"Robust Data Protection",
					"Advanced Security Protocols",
					"End-to-end encryption and secure data handling to protect sensitive information.",
					"Secure authentication mechanisms",
					"Data encryption at rest",
					"Intrusion detection systems",
					"Secure API integrations",
					"Regular security audits",
				],
			},
			{
				title: "Customizable Infrastructure",
				imgsrc: "/assets/ai/ai-chip.jpg",
				data: [
					"Flexible AI Deployment",
					"Customizable Infrastructure",
					"Flexible infrastructure configurations for optimized AI performance.",
					"Tailored hardware integration",
					"Network optimization",
					"Scalable system design",
					"Custom performance tuning",
					"Support for legacy systems",
				],
			},
		],
		hoverCardData: [
			{
				title: "Healthcare Data Processing",
				desc: "Securely process sensitive healthcare data with compliant AI solutions for enhanced efficiency.",
				slug: "healthcare-data-processing",
				icon: "Shield",
			},
			{
				title: "Financial Risk Modeling",
				desc: "Deploy AI for secure financial modeling and risk analysis in regulated environments.",
				slug: "financial-risk-modeling",
				icon: "Shield",
			},
			{
				title: "Government Intelligence Analysis",
				desc: "Analyze sensitive data with air-gapped AI deployments for government applications.",
				slug: "government-intelligence-analysis",
				icon: "Shield",
			},
			{
				title: "Secure Customer Data Management",
				desc: "Protect customer data with privacy-first AI solutions for compliant operations.",
				slug: "secure-customer-data-management",
				icon: "Shield",
			},
			{
				title: "Compliance-Driven Automation",
				desc: "Automate processes while ensuring regulatory compliance with secure AI solutions.",
				slug: "compliance-driven-automation",
				icon: "Shield",
			},
			{
				title: "Secure AI Integration",
				desc: "Integrate AI securely with enterprise systems for compliant, efficient operations.",
				slug: "secure-ai-integration",
				icon: "Shield",
			},
		],
	},
	{
		id: "generative-ai-llm-integration",
		title: "Generative AI & LLM Integration",
		slug: "generative-ai-llm-integration",
		shortDescription:
			"Integrating advanced Large Language Models and generative AI to create intelligent, conversational agents with human-like reasoning, content generation, and context-aware responses for enterprise applications.",
		headline:
			"Advanced Reasoning & Creativity – Powering Agents with Generative AI and LLMs",
		headline2: "Unlocking Intelligent Conversations and Content Creation",
		headline2Data: [
			{
				title: "Human-Like Interactions",
				description:
					"AI agents powered by advanced LLMs deliver natural, conversational interactions, enhancing user engagement, improving customer support, and enabling seamless communication across diverse enterprise applications and use cases.",
			},
			{
				title: "Dynamic Content Generation",
				description:
					"Delivering cutting-edge AI for smarter interactions and content.",
			},
		],
		headline3: "Revolutionizing AI with Advanced LLMs",
		shortDescription2:
			"Empowering businesses with conversational and creative AI solutions.",
		headline4: "Why Choose Our LLM Solutions?",
		ctadescription:
			"Transform your business with our generative AI and LLM integration expertise, delivering intelligent agents for enhanced user experiences and content creation. Contact us to explore tailored AI solutions today.",
		keyBenefits: [
			"More natural and intelligent interactions with users",
			"Dynamic content generation on demand",
			"Improved decision-making through context-aware reasoning",
			"Enhanced user experience with conversational, helpful AI",
			"Ability to unlock new use cases like automated report writing or complex customer support",
		],
		headline5: "Transforming Business with Generative AI",
		shortDescription3:
			"Harnessing the power of Generative AI to transform business processes, boost creativity, automate workflows, and deliver personalized experiences—driving innovation, efficiency, and competitive advantage across industries.",
		primaryImage: "/assets/services/1.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:19:09.107Z-AI.webp",
		thirdImg: "/assets/services/services (3).jpg",
		fourthImg: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:47:08.504Z-ai-image3.png",
		keywords: [
			"Large Language Models",
			"Generative AI",
			"LLM Integration",
			"NLP Solutions",
			"Model Fine-Tuning",
			"RAG (Retrieval-Augmented Generation)",
			"Natural Language Processing",
			"Conversational AI",
		],
		carouselData: [
			{
				title: "LLM Fine-Tuning",
				imgsrc: "/assets/services/ai-image2.png",
				data: [
					"Customized AI Models",
					"LLM Fine-Tuning",
					"Customized state-of-the-art language models tailored to your specific domain and data.",
					"Hyperparameter optimization",
					"Industry-specific terminology",
					"Transfer learning techniques",
					"Continuous model validation",
					"Personalized AI outputs",
				],
			},
			{
				title: "RAG Architectures",
				imgsrc: "/assets/ai/ai-chip.jpg",
				data: [
					"Context-Aware AI",
					"RAG Architectures",
					"Retrieval-Augmented Generation for real-time, context-aware responses from knowledge bases.",
					"Dynamic data retrieval",
					"Accurate response generation",
					"Real-time knowledge integration",
					"Scalable knowledge bases",
					"Enhanced response relevance",
				],
			},
			{
				title: "Conversational AI",
				imgsrc: "/assets/ai/conversation.jpg",
				data: [
					"Natural Interactions",
					"Conversational AI",
					"Natural, human-like interactions for customer support and internal queries.",
					"Multi-turn dialogue handling",
					"Contextual understanding",
					"Personalized responses",
					"Multilingual support",
					"Seamless user engagement",
				],
			},
			{
				title: "Content Generation",
				imgsrc: "/assets/ai/ai-weighting.jpg",
				data: [
					"Automated Content Creation",
					"Content Generation",
					"Automated creation of reports, summaries, and recommendations with high accuracy.",
					"Report automation",
					"Summary generation",
					"Recommendation systems",
					"High-accuracy outputs",
					"Customizable content formats",
				],
			},
			{
				title: "Multi-Modal Integration",
				imgsrc: "/assets/ai/future-ai.jpg",
				data: [
					"Versatile AI Solutions",
					"Multi-Modal Integration",
					"Seamless incorporation of text, images, and other data types into LLM-driven solutions.",
					"Text-image integration",
					"Cross-modal processing",
					"Enhanced output versatility",
					"Rich data handling",
					"Multi-format compatibility",
				],
			},
		],
		hoverCardData: [
			{
				title: "Automated Report Writing",
				desc: "Generate detailed, accurate reports automatically with AI-driven insights for enterprise efficiency.",
				slug: "automated-report-writing",
				icon: "Chat",
			},
			{
				title: "Customer Support Automation",
				desc: "Enhance customer support with intelligent, conversational AI agents for seamless interactions.",
				slug: "customer-support-automation",
				icon: "Chat",
			},
			{
				title: "Intelligent Chatbots",
				desc: "Develop chatbots with human-like reasoning for seamless, engaging user interactions.",
				slug: "intelligent-chatbots",
				icon: "Chat",
			},
			{
				title: "Document Summarization",
				desc: "Summarize complex documents quickly with high accuracy using advanced LLMs.",
				slug: "document-summarization",
				icon: "Chat",
			},
			{
				title: "Decision Support Systems",
				desc: "Support strategic decisions with AI-driven natural language insights for enterprises.",
				slug: "decision-support-systems",
				icon: "Chat",
			},
			{
				title: "LLM-Driven Analytics",
				desc: "Leverage LLMs for advanced data analysis and actionable insights across industries.",
				slug: "llm-driven-analytics",
				icon: "Chat",
			},
		],
	},
	{
		id: "ai-strategy-consulting",
		title: "AI Strategy & Consulting",
		slug: "ai-strategy-consulting",
		shortDescription:
			"Providing strategic guidance and actionable roadmaps for enterprise AI adoption, ensuring ethical, high-ROI transformation aligned with business goals and stakeholder needs.",
		headline:
			"Strategic AI Roadmaps – Guiding Your Journey to Autonomous Transformation",
		headline2: "Driving Ethical and Effective AI Adoption",
		headline2Data: [
			{
				title: "Strategic Alignment",
				description:
					"Align AI initiatives with core business objectives through comprehensive analysis, stakeholder collaboration, and tailored strategies, ensuring high-impact use cases that drive measurable value and long-term enterprise success.",
			},
			{
				title: "Ethical Implementation",
				description:
					"Empowering businesses with tailored AI strategies and execution plans.",
			},
		],
		headline3: "Building Your AI-Powered Future",
		shortDescription2:
			"Strategic guidance for seamless and impactful AI integration.",
		headline4: "Why Choose Our AI Strategy Expertise?",
		ctadescription:
			"Partner with our AI strategy experts to craft a tailored roadmap for ethical, high-ROI transformation, aligning stakeholders and driving innovation. Contact us to start your AI journey today.",
		keyBenefits: [
			"A clear AI/digital transformation roadmap aligned to business objectives",
			"Reduced risk and uncertainty in technology adoption",
			"Maximized ROI by focusing on the most valuable applications first",
			"Ensured ethical and compliant AI use",
			"Organizational alignment with stakeholders and teams moving forward with a shared vision",
		],
		headline5: "Transforming Enterprises with Strategic AI",
		shortDescription3:
			"Empowering enterprises through strategic AI integration—aligning technology with business goals to optimize operations, drive innovation, enhance decision-making, and create scalable, future-ready solutions tailored to evolving market demands.",

		primaryImage: "/assets/services/6.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:36:42.602Z-Strategic%20consulting.webp",
		thirdImg: "https://d33609liqwio9r.cloudfront.net/2025-07-21T14:30:47.026Z-electronic-factory-worker-with-new-cpu-2025-02-14-13-43-40-utc.webp",
		fourthImg: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:50:10.210Z-ai-image4.png",
		keywords: [
			"AI Consulting",
			"Digital Transformation Strategy",
			"AI Roadmap",
			"Use Case Identification",
			"AI Governance",
			"Ethical AI",
			"Technology Advisory",
			"Enterprise AI Planning",
		],
		carouselData: [
			{
				title: "Strategic Use Case Identification",
				imgsrc: "/assets/ai/future-watch.jpg",
				data: [
					"High-ROI AI Opportunities",
					"Strategic Use Case Identification",
					"Pinpointing high-ROI AI applications tailored to your business needs through a comprehensive analysis.",
					"Stakeholder workshops",
					"Feasibility studies",
					"ROI projections",
					"Pain point analysis",
					"Business goal alignment",
				],
			},
			{
				title: "Phased Adoption Roadmaps",
				imgsrc: "/assets/ai/multi-agent.jpg",
				data: [
					"Scalable AI Plans",
					"Phased Adoption Roadmaps",
					"Actionable plans starting with pilots and scaling to enterprise-wide deployment.",
					"Pilot implementation",
					"Scalability planning",
					"Resource allocation",
					"Timeline optimization",
					"Stakeholder alignment",
				],
			},
			{
				title: "Ethical AI Governance",
				imgsrc: "/assets/ai/conversation.jpg",
				data: [
					"Responsible AI Use",
					"Ethical AI Governance",
					"Frameworks to ensure responsible, compliant, and transparent AI use.",
					"Compliance frameworks",
					"Transparency protocols",
					"Ethical AI policies",
					"Risk management strategies",
					"Audit-ready governance",
				],
			},
			{
				title: "Change Management",
				imgsrc: "/assets/ai/ai-chip.jpg",
				data: [
					"Smooth AI Integration",
					"Change Management",
					"Strategies to align teams and culture for smooth technology integration.",
					"Team training programs",
					"Cultural alignment plans",
					"Stakeholder engagement",
					"Change adoption metrics",
					"Continuous support",
				],
			},
			{
				title: "Performance Metrics Design",
				imgsrc: "/assets/ai/workflow.jpg",
				data: [
					"Measuring AI Success",
					"Performance Metrics Design",
					"Defining and implementing KPIs and metrics to measure AI initiative success.",
					"Custom KPI development",
					"Real-time performance tracking",
					"Continuous improvement metrics",
					"ROI measurement",
					"Data-driven insights",
				],
			},
		],
		hoverCardData: [
			{
				title: "Enterprise AI Strategy",
				desc: "Develop comprehensive AI strategies aligned with business goals for enterprise transformation.",
				slug: "enterprise-ai-strategy",
				icon: "Strategy",
			},
			{
				title: "Digital Transformation Planning",
				desc: "Plan and execute seamless digital transformation with tailored AI strategies.",
				slug: "digital-transformation-planning",
				icon: "Strategy",
			},
			{
				title: "AI Pilot Implementation",
				desc: "Launch AI pilots to test and validate high-impact use cases efficiently.",
				slug: "ai-pilot-implementation",
				icon: "Strategy",
			},
			{
				title: "Ethical AI Policy",
				desc: "Create policies for responsible, compliant AI use in enterprise settings.",
				slug: "ethical-ai-policy",
				icon: "Strategy",
			},
			{
				title: "Stakeholder Alignment",
				desc: "Align teams and stakeholders for unified, effective AI adoption strategies.",
				slug: "stakeholder-alignment",
				icon: "Strategy",
			},
			{
				title: "AI Transformation Consulting",
				desc: "Guide enterprises through end-to-end AI transformation with expert strategies.",
				slug: "ai-transformation-consulting",
				icon: "Strategy",
			},
		],
	},
	{
		id: "full-stack-development",
		title: "Full Stack Development & Custom Software",
		slug: "full-stack-development",
		shortDescription:
			"Delivering end-to-end custom software solutions with modern web, mobile, and cloud technologies, creating seamless, scalable, user-centric applications tailored to your business needs.",
		headline:
			"Robust Foundations – Full Stack Development & Bespoke Software Solutions",
		headline2: "Building Scalable, User-Centric Software",
		headline2Data: [
			{
				title: "Seamless Integration",
				description:
					"Custom software integrates flawlessly with existing systems, streamlining workflows, enhancing productivity, and ensuring compatibility with enterprise tools like ERP and CRM for cohesive operations.",
			},
			{
				title: "Scalable Growth",
				description:
					"Delivering high-performance, tailored software solutions.",
			},
		],
		headline3: "Crafting Tailored Software for Your Success",
		shortDescription2:
			"End-to-end development for intuitive and scalable applications.",
		headline4: "Why Choose Our Full Stack Expertise?",
		ctadescription:
			"Build tailored software with our full stack experts, leveraging modern technologies for seamless, scalable solutions that boost productivity. Contact us to create your custom application today.",
		keyBenefits: [
			"Software that fits like a glove, boosting productivity and effectiveness",
			"Improved user experience for customers and employees",
			"Scalability and future-proofing for tomorrow’s growth",
			"Elimination of manual workarounds",
			"Maintainable codebase following industry best practices, lowering total cost of ownership",
		],
		headline5: "Transforming Businesses with Custom Software",
		shortDescription3:
			"Driving business transformation with custom software—delivering tailored digital solutions that streamline operations, enhance customer experiences, and enable scalability through innovative design, seamless integration, and long-term technological adaptability.",
		primaryImage: "/assets/services/robot-hand.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:25:18.345Z-Fullstack%20dev.webp",
		thirdImg: "/assets/services/services (5).jpg",
		fourthImg: "https://d33609liqwio9r.cloudfront.net/2025-07-21T11:08:32.928Z-student-building-it-sequence-on-laptop-2025-03-08-20-05-20-utc.webp",
		keywords: [
			"Full Stack Development",
			"Custom Software Development",
			"Web Application Development",
			"Mobile App Development",
			"Enterprise Software",
			"UI/UX Design",
			"Cloud-Native Architecture",
			"Microservices",
			"Scalable Systems",
			"DevOps",
		],
		carouselData: [
			{
				title: "End-to-End Development",
				imgsrc: "/assets/ai/security.jpg",
				data: [
					"Comprehensive Software Solutions",
					"End-to-End Development",
					"Comprehensive solutions covering front-end, back-end, and database development for integrated software.",
					"React, Angular, Vue front-ends",
					"Node.js, Python, .NET back-ends",
					"SQL/NoSQL database optimization",
					"Seamless system integration",
					"High-performance workflows",
				],
			},
			{
				title: "User-Centric Design",
				imgsrc: "/assets/ai/future-ai.jpg",
				data: [
					"Intuitive User Experiences",
					"User-Centric Design",
					"Intuitive UI/UX tailored to your users’ needs and workflows.",
					"Responsive design",
					"User journey mapping",
					"Accessibility compliance",
					"Engaging interfaces",
					"User feedback integration",
				],
			},
			{
				title: "Scalable Architecture",
				imgsrc: "/assets/ai/ai-chip.jpg",
				data: [
					"Future-Proof Systems",
					"Scalable Architecture",
					"Cloud-native and microservices-based systems designed for growth.",
					"Microservices architecture",
					"Cloud-native deployment",
					"Horizontal scaling",
					"High availability",
					"Performance optimization",
				],
			},
			{
				title: "DevOps Integration",
				imgsrc: "https://d33609liqwio9r.cloudfront.net/2025-07-21T11:08:32.928Z-student-building-it-sequence-on-laptop-2025-03-08-20-05-20-utc.webp",
				data: [
					"Seamless Deployment",
					"DevOps Integration",
					"Best practices for seamless deployment, monitoring, and maintenance.",
					"CI/CD pipelines",
					"Automated testing",
					"Real-time monitoring",
					"Infrastructure as code",
					"Continuous deployment",
				],
			},
			{
				title: "API-Driven Development",
				imgsrc: "/assets/home/ai_intro_1.jpeg",
				data: [
					"Connected Systems",
					"API-Driven Development",
					"Building robust APIs to enable seamless integration with third-party services and extensibility.",
					"RESTful API design",
					"Third-party integration",
					"API security",
					"Scalable endpoints",
					"Future-proof connectivity",
				],
			},
		],
		hoverCardData: [
			{
				title: "Customer Web Portals",
				desc: "Build engaging, user-friendly web portals for enhanced customer experiences.",
				slug: "customer-web-portals",
				icon: "Code",
			},
			{
				title: "Internal Operations Platforms",
				desc: "Streamline operations with tailored software for internal efficiency and productivity.",
				slug: "internal-operations-platforms",
				icon: "Code",
			},
			{
				title: "Mobile App Suites",
				desc: "Develop intuitive mobile apps for diverse enterprise and customer use cases.",
				slug: "mobile-app-suites",
				icon: "Code",
			},
			{
				title: "Data Integration Solutions",
				desc: "Integrate data across systems for seamless, efficient business operations.",
				slug: "data-integration-solutions",
				icon: "Code",
			},
			{
				title: "E-commerce Applications",
				desc: "Create scalable, user-centric e-commerce platforms for enhanced sales.",
				slug: "e-commerce-applications",
				icon: "Code",
			},
			{
				title: "Custom Software Solutions",
				desc: "Develop tailored software to address unique business challenges effectively.",
				slug: "custom-software-solutions",
				icon: "Code",
			},
		],
	},
	{
		id: "blockchain-dlt-solutions",
		title: "Blockchain & Distributed Ledger Solutions",
		slug: "blockchain-dlt-solutions",
		shortDescription:
			"Building secure, transparent blockchain and DLT solutions for enterprise, enabling trust, efficiency, and fraud prevention in multi-party processes like supply chains and financial transactions.",
		headline: "Immutable Trust – Blockchain & DLT Solutions for Enterprise",
		headline2: "Empowering Secure and Transparent Processes",
		headline2Data: [
			{
				title: "Decentralized Trust",
				description:
					"Ensure transparency and security with tamper-proof blockchain solutions, creating a single source of truth for multi-party ecosystems, reducing fraud, and enhancing trust across stakeholders.",
			},
			{
				title: "Process Efficiency",
				description:
					"Enabling trust and efficiency with cutting-edge DLT solutions.",
			},
		],
		headline3: "Revolutionizing Enterprise Trust with Blockchain",
		shortDescription2:
			"Delivering scalable and secure blockchain solutions for multi-party ecosystems.",
		headline4: "Why Choose Our Blockchain Expertise?",
		ctadescription:
			"Transform your enterprise with our blockchain experts, delivering secure, transparent DLT solutions for multi-party efficiency. Contact us to build trust-driven systems for your business today.",
		keyBenefits: [
			"Enhanced security and fraud prevention with tamper-proof data",
			"Improved transparency across stakeholders with a single source of truth",
			"Streamlined operations by removing intermediaries or manual checks",
			"Automation of agreements and processes via smart contracts",
			"Ability to unlock new business models like tokenization and decentralized marketplaces",
		],
		headline5: "Transforming Industries with Blockchain",
		shortDescription3:
			"Revolutionizing industries with blockchain—enhancing transparency, security, and efficiency through decentralized systems that streamline operations, reduce fraud, enable trustless transactions, and create new value across finance, supply chain, and beyond.",
		primaryImage: "/assets/services/3.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:27:51.560Z-Blockchain%20and%20distributed%20ledger.webp",
		thirdImg: "https://d33609liqwio9r.cloudfront.net/2025-07-21T14:55:58.759Z-molecular-abstract-network-dark-background-3d-il-2024-12-07-20-07-02-utc.webp",
		fourthImg: "/assets/services/blockchain.jpg",
		keywords: [
			"Blockchain Development",
			"Distributed Ledger Technology",
			"Smart Contracts",
			"Hyperledger",
			"Ethereum",
			"Supply Chain Transparency",
			"Tokenization",
			"Blockchain for Business",
			"Decentralized Applications (D-Apps)",
		],
		carouselData: [
			{
				title: "Smart Contract Development",
				imgsrc: "/assets/ai/blockchain.jpg",
				data: [
					"Automated Trust",
					"Smart Contract Development",
					"Custom smart contracts on platforms like Ethereum and Hyperledger Fabric for secure transactions.",
					"Payment automation",
					"Escrow functionality",
					"Security audits",
					"Gas optimization",
					"System compatibility",
				],
			},
			{
				title: "Consortium Ledgers",
				imgsrc: "/assets/ai/blockchain1.jpg",
				data: [
					"Multi-Party Collaboration",
					"Consortium Ledgers",
					"Tailored permissioned blockchains for multi-party ecosystems, such as financial consortia.",
					"Custom governance models",
					"Secure data sharing",
					"Scalable network design",
					"Stakeholder alignment",
					"High availability",
				],
			},
			{
				title: "Immutable Audit Trails",
				imgsrc: "/assets/ai/monitoring.jpg",
				data: [
					"Transparent Tracking",
					"Immutable Audit Trails",
					"Transparent, tamper-proof tracking for supply chains and critical processes.",
					"Real-time audit logs",
					"Data integrity assurance",
					"Supply chain visibility",
					"Regulatory compliance",
					"Traceability reporting",
				],
			},
			{
				title: "System Integration",
				imgsrc: "/assets/ai/robot.jpg",
				data: [
					"Seamless Connectivity",
					"System Integration",
					"Seamless integration of blockchain solutions with existing enterprise systems and APIs.",
					"API-driven connectivity",
					"Legacy system support",
					"Real-time data sync",
					"Secure integrations",
					"Scalable interfaces",
				],
			},
			{
				title: "Decentralized Identity Management",
				imgsrc: "/assets/ai/blockchain3.jpg",
				data: [
					"Secure Authentication",
					"Decentralized Identity Management",
					"Secure, blockchain-based identity solutions for verifiable authentication.",
					"Privacy-preserving identity",
					"Verifiable credentials",
					"Cross-platform compatibility",
					"User-controlled data",
					"Fraud prevention",
				],
			},
		],
		hoverCardData: [
			{
				title: "Supply Chain Transparency",
				desc: "Track goods with immutable blockchain records for enhanced transparency and efficiency.",
				slug: "supply-chain-transparency",
				icon: "Chain",
			},
			{
				title: "Secure Financial Transactions",
				desc: "Enable secure, automated financial transactions with blockchain-based smart contracts.",
				slug: "secure-financial-transactions",
				icon: "Chain",
			},
			{
				title: "Decentralized Identity",
				desc: "Implement secure, privacy-preserving identity management with blockchain solutions.",
				slug: "decentralized-identity",
				icon: "Chain",
			},
			{
				title: "Smart Contract Automation",
				desc: "Automate agreements and processes with secure, blockchain-based smart contracts.",
				slug: "smart-contract-automation",
				icon: "Chain",
			},
			{
				title: "Tokenized Asset Management",
				desc: "Manage and trade tokenized assets securely on blockchain platforms for efficiency.",
				slug: "tokenized-asset-management",
				icon: "Chain",
			},
			{
				title: "Blockchain for Enterprises",
				desc: "Deliver tailored blockchain solutions for enterprise-grade trust and efficiency.",
				slug: "blockchain-for-enterprises",
				icon: "Chain",
			},
		],
	},
	{
		id: "vr-ar-experiences",
		title: "Virtual Reality & Augmented Reality Experiences",
		slug: "vr-ar-experiences",
		shortDescription:
			"Creating immersive VR and AR solutions for enterprise training, visualization, and customer engagement, delivering high-fidelity, interactive experiences tailored to business needs.",
		headline:
			"Immersive Innovation – Virtual Reality & Augmented Reality Solutions",
		headline2: "Transforming Engagement with Immersive Technology",
		headline2Data: [
			{
				title: "Enhanced Training",
				description:
					"Immersive VR simulations provide hands-on, risk-free learning, improving skill retention and reducing training costs for complex scenarios in industries like healthcare and manufacturing.",
			},
			{
				title: "Interactive Marketing",
				description:
					"Empowering enterprises with cutting-edge VR and AR solutions.",
			},
		],
		headline3: "Redefining Reality with VR and AR",
		shortDescription2:
			"Delivering high-fidelity, immersive solutions for enterprise success.",
		headline4: "Why Choose Our VR/AR Expertise?",
		ctadescription:
			"Transform training and engagement with our VR/AR specialists, crafting immersive solutions for enterprise success. Contact us to create tailored, high-impact XR experiences for your business today.",
		keyBenefits: [
			"Enhanced learning and retention through immersive training",
			"Increased customer engagement and brand differentiation with interactive AR",
			"Improved design and collaboration with scalable 3D visualization",
			"Forward-thinking company image as an innovator in XR technologies",
		],
		headline5: "Impactful XR Experiences for Business",
		shortDescription3:
			"Creating impactful XR experiences for businesses—leveraging augmented, virtual, and mixed reality to enhance training, collaboration, customer engagement, and product visualization, driving innovation and immersive digital transformation across industries.",

		primaryImage: "/assets/services/4.png",
		secondaryImage: "https://d33609liqwio9r.cloudfront.net/2025-07-19T14:31:53.845Z-VR.webp",
		thirdImg: "https://d33609liqwio9r.cloudfront.net/2025-07-21T15:02:16.274Z-diverse-group-of-business-colleagues-using-vr-head-2025-04-03-14-56-06-utc.webp",
		fourthImg: "https://d33609liqwio9r.cloudfront.net/2025-07-22T05:32:29.393Z-pexels-darlene-alderson-4389739.jpg",
		keywords: [
			"Virtual Reality Development",
			"Augmented Reality Development",
			"XR Solutions",
			"Immersive Training Simulators",
			"AR Marketing Experiences",
			"3D Visualization",
			"Interactive Media",
			"Extended Reality in Enterprise",
			"VR/AR Development Company",
		],
		carouselData: [
			{
				title: "Immersive VR Training",
				imgsrc: "/assets/ai/conversation.jpg",
				data: [
					"Hands-On Learning",
					"Immersive VR Training",
					"Virtual reality simulations for safe, hands-on practice in real-world scenarios.",
					"High-fidelity visuals",
					"Interactive scenarios",
					"Skill retention enhancement",
					"Cost-effective training",
					"Real-world replication",
				],
			},
			{
				title: "Interactive AR Applications",
				imgsrc: "/assets/ai/blockchain2.jpg",
				data: [
					"Engaging AR Experiences",
					"Interactive AR Applications",
					"Augmented reality apps for engaging product demos and customer experiences.",
					"Real-time object tracking",
					"Spatial mapping",
					"Interactive overlays",
					"Mobile AR optimization",
					"Enhanced user engagement",
				],
			},
			{
				title: "3D Modeling and Visualization",
				imgsrc: "/assets/ai/security.jpg",
				data: [
					"Advanced Visualization",
					"3D Modeling and Visualization",
					"High-fidelity 3D models for design, collaboration, and interactive visualization.",
					"Realistic rendering",
					"Collaborative design tools",
					"Scalable 3D assets",
					"Interactive prototypes",
					"Cross-platform compatibility",
				],
			},
			{
				title: "Hardware Optimization",
				imgsrc: "/assets/ai/future-watch.jpg",
				data: [
					"Optimized XR Performance",
					"Hardware Optimization",
					"Optimized experiences for VR headsets and mobile AR platforms.",
					"Oculus/Meta compatibility",
					"HoloLens optimization",
					"ARCore/ARKit support",
					"High-performance rendering",
					"Low-latency interactions",
				],
			},
			{
				title: "Real-Time Collaboration",
				imgsrc: "/assets/ai/future-ai.jpg",
				data: [
					"Collaborative XR Environments",
					"Real-Time Collaboration",
					"VR and AR environments that enable real-time, multi-user collaboration.",
					"Remote team collaboration",
					"Interactive design reviews",
					"Multi-user environments",
					"Real-time data sharing",
					"Cross-device support",
				],
			},
		],
		hoverCardData: [
			{
				title: "VR Training Solutions",
				desc: "Immersive VR simulations for employee training and skill development in risk-free environments.",
				slug: "vr-training-solutions",
				icon: "Headset",
			},
			{
				title: "Interactive Product Marketing",
				desc: "Engage customers with AR-powered product demos and interactive marketing campaigns.",
				slug: "interactive-product-marketing",
				icon: "Headset",
			},
			{
				title: "3D Design and Prototyping",
				desc: "Visualize and prototype designs with high-fidelity 3D models for collaboration.",
				slug: "3d-design-prototyping",
				icon: "Headset",
			},
			{
				title: "Customer Engagement Campaigns",
				desc: "Create memorable AR experiences to boost brand engagement and loyalty.",
				slug: "customer-engagement-campaigns",
				icon: "Headset",
			},
			{
				title: "Virtual Collaboration Environments",
				desc: "Enable remote teams to collaborate in immersive VR/AR environments effectively.",
				slug: "virtual-collaboration-environments",
				icon: "Headset",
			},
			{
				title: "AR/VR Innovation",
				desc: "Pioneer cutting-edge XR solutions for enterprise training and engagement.",
				slug: "ar-vr-innovation",
				icon: "Headset",
			},
		],
	},
	{
		id: "mvp-development",
		title: "MVP Development & Rapid Prototyping",
		slug: "mvp-development",
		shortDescription:
			"Delivering lean, scalable Minimum Viable Products (MVPs) and rapid prototypes to validate innovative ideas swiftly, enabling startups and enterprises to test market fit, attract stakeholders, and iterate efficiently with agile, user-focused development.",
		headline:
			"Launch Fast, Learn Fast – MVP Development for Startups & Innovation",
		headline2: "Accelerating Innovation with Lean MVPs",
		headline2Data: [
			{
				title: "Rapid Validation",
				description:
					"Quickly test core business ideas with lean, functional prototypes designed to validate assumptions, engage early adopters, and gather critical user feedback, enabling startups and enterprises to refine concepts efficiently and make data-driven decisions for market success.",
			},
			{
				title: "Scalable Foundations",
				description: "Driving innovation with rapid, scalable prototypes",
			},
		],
		headline3: "Empowering Ideas with Rapid Prototyping",
		shortDescription2: "Fast-tracking innovation with lean, user-focused MVPs.",
		headline4: "Why Choose Our MVP Development Services?",
		ctadescription:
			"Launch your innovative idea with our expert MVP development team, leveraging agile methodologies and scalable architectures to validate concepts quickly and position your startup or enterprise for market success. Contact us today to get started.",
		keyBenefits: [
			"Faster time-to-market to stay ahead of competitors",
			"Cost-effective development by prioritizing core features",
			"Validated learning through early user feedback",
			"Scalable architecture to support future growth",
			"Investor-ready demo to showcase to stakeholders",
		],
		headline5: "From Vision to Victory with MVPs",
		shortDescription3:
			"Turning ideas into success with MVPs—rapidly building Minimum Viable Products to validate concepts, gather user feedback, reduce risk, and accelerate time-to-market for impactful, scalable digital solutions.",
		primaryImage: "/assets/services/5.png",
		secondaryImage: "/assets/services/mvp-development.jpg",
		thirdImg: "https://d33609liqwio9r.cloudfront.net/2025-07-22T05:03:53.969Z-mvp.jpg",
		fourthImg: "/assets/services/ai-image8.jpg",
		keywords: [
			"MVP Development",
			"Rapid Prototyping",
			"Lean Startup",
			"Product-Market Fit",
			"Startup Prototype",
			"Agile Development",
			"Early User Testing",
			"Scalable MVP",
			"Proof of Concept",
		],
		carouselData: [
			{
				title: "Lean MVP Development",
				imgsrc: "/assets/ai/ai-chip.jpg",
				data: [
					"Fast-Track Innovation",
					"Lean MVP Development",
					"Building minimal, functional products to test core value propositions quickly and efficiently.",
					"Critical feature prioritization",
					"Agile development cycles",
					"User story alignment",
					"Cost-efficient prototyping",
					"Early adopter engagement",
				],
			},
			{
				title: "Agile Development Practices",
				imgsrc: "/assets/ai/blockchain1.jpg",
				data: [
					"Iterative Development",
					"Agile Development Practices",
					"Iterative development to adapt to feedback and changing requirements.",
					"Sprint-based delivery",
					"User feedback integration",
					"Flexible requirement adjustments",
					"Continuous iteration",
					"Rapid delivery cycles",
				],
			},
			{
				title: "Scalable Architecture",
				imgsrc: "/assets/ai/ai-weighting.jpg",
				data: [
					"Future-Proof MVPs",
					"Scalable Architecture",
					"Designing MVPs with future-proof foundations to avoid rework.",
					"Cloud-native design",
					"Microservices architecture",
					"Scalable infrastructure",
					"Performance optimization",
					"Extensible frameworks",
				],
			},
			{
				title: "User Feedback Integration",
				imgsrc: "/assets/home/ai_intro_2.jpeg",
				data: [
					"Data-Driven Insights",
					"User Feedback Integration",
					"Instrumentation for collecting actionable usage data and insights.",
					"Analytics integration",
					"User behavior tracking",
					"Feedback loop design",
					"Actionable metrics",
					"Iterative improvements",
				],
			},
			{
				title: "Rapid Iteration Support",
				imgsrc: "/assets/ai/multi-agent.jpg",
				data: [
					"Continuous Evolution",
					"Rapid Iteration Support",
					"Tools and processes to quickly refine and enhance the MVP based on user feedback.",
					"Quick iteration cycles",
					"Feedback-driven updates",
					"Market insight integration",
					"Feature enhancement tools",
					"Agile refinement processes",
				],
			},
		],
		hoverCardData: [
			{
				title: "Startup Product Validation",
				desc: "Validate startup ideas quickly with lean MVPs, enabling rapid testing of market fit and user engagement.",
				slug: "startup-product-validation",
				icon: "Rocket",
			},
			{
				title: "Enterprise Innovation Pilots",
				desc: "Launch pilot projects to test innovative solutions, driving enterprise transformation with agile MVPs.",
				slug: "enterprise-innovation-pilots",
				icon: "Rocket",
			},
			{
				title: "Investor Pitch Prototypes",
				desc: "Build compelling prototypes to secure investor buy-in, showcasing your vision with functional MVPs.",
				slug: "investor-pitch-prototypes",
				icon: "Rocket",
			},
			{
				title: "Market-Fit Testing",
				desc: "Test product-market fit with rapid MVPs, gathering critical user feedback for iterative improvements.",
				slug: "market-fit-testing",
				icon: "Rocket",
			},
			{
				title: "Proof-of-Concept Development",
				desc: "Develop rapid proofs of concept to validate technical feasibility and drive innovation forward.",
				slug: "proof-of-concept-development",
				icon: "Rocket",
			},
			{
				title: "Rapid MVP Solutions",
				desc: "Fast-track innovation with tailored MVP development, designed for scalability and market impact.",
				slug: "rapid-mvp-solutions",
				icon: "Rocket",
			},
		],
	},
];

export const getServiceBySlug = (slug: string) => {
	return servicesData.find((service) => service.slug === slug);
};

export const getRelatedServices = (currentSlug: string, limit = 6) => {
	return servicesData
		.filter((service) => service.slug !== currentSlug)
		.slice(0, limit);
};
