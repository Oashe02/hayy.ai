"use client";

import React, {
	useEffect,
	useRef,
	useState,
	createContext,
	useContext,
} from "react";
import { ArrowLeft, ArrowRight, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { ServiceProps } from "../servicesData/services-data";

interface CarouselProps {
	items: JSX.Element[];
	initialScroll?: number;
}

type Card = {
	src: string;
	title: string;
	category: string;
	content: React.ReactNode;
};

export const CarouselContext = createContext<{
	onCardClose: (index: number) => void;
	currentIndex: number;
}>({ onCardClose: () => {}, currentIndex: 0 });

export const Carousel = ({ items, initialScroll = 0 }: CarouselProps) => {
	const carouselRef = React.useRef<HTMLDivElement>(null);
	const [canScrollLeft, setCanScrollLeft] = React.useState(false);
	const [canScrollRight, setCanScrollRight] = React.useState(true);
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		if (carouselRef.current) {
			carouselRef.current.scrollLeft = initialScroll;
			checkScrollability();
		}
	}, [initialScroll]);

	const checkScrollability = () => {
		if (carouselRef.current) {
			const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
			setCanScrollLeft(scrollLeft > 0);
			setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
		}
	};

	const scrollLeft = () => {
		if (carouselRef.current) {
			const { scrollLeft } = carouselRef.current;
			const scrollAmount = Math.min(300, scrollLeft);

			carouselRef.current.scrollBy({
				left: -scrollAmount,
				behavior: "smooth",
			});
		}
	};

	const scrollRight = () => {
		if (carouselRef.current) {
			const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
			const remainingScroll = scrollWidth - clientWidth - scrollLeft;

			// Only scroll if there's enough space
			if (remainingScroll > 0) {
				carouselRef.current.scrollBy({
					left: Math.min(300, remainingScroll),
					behavior: "smooth",
				});
			}
		}
	};

	const handleCardClose = (index: number) => {
		if (carouselRef.current) {
			const card = carouselRef.current.querySelectorAll("button")[index];
			if (!card) return;

			const scrollOffset = card.offsetLeft;
			carouselRef.current.scrollTo({
				left: scrollOffset,
				behavior: "smooth",
			});
			setCurrentIndex(index);
		}
	};

	const isMobile = () => {
		return window && window.innerWidth < 768;
	};

	return (
		<CarouselContext.Provider
			value={{ onCardClose: handleCardClose, currentIndex }}
		>
			<div className="relative w-full">
				<div
					className="flex w-full snap-x snap-mandatory overflow-x-scroll scroll-smooth py-10 [scrollbar-width:none] md:py-20"
					ref={carouselRef}
					onScroll={checkScrollability}
				>
					<div
						className={cn(
							"absolute right-0 z-[1000] h-auto w-[5%] overflow-hidden bg-gradient-to-l",
						)}
					></div>
					<div
						className={cn(
							"flex flex-row justify-start gap-4 pl-4",
							"mx-auto max-w-7xl",
						)}
					>
						{items.map((item, index) => (
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{
									opacity: 1,
									y: 0,
									transition: {
										duration: 0.5,
										delay: 0.2 * index,
										ease: "easeOut",
										// @ts-ignore
										once: true,
									},
								}}
								key={"card" + index}
								className="rounded-3xl"
							>
								{item}
							</motion.div>
						))}
					</div>
				</div>
				<div className="mr-10 flex justify-end gap-2">
					<button
						className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 disabled:opacity-50"
						onClick={scrollLeft}
						disabled={!canScrollLeft}
					>
						<ArrowLeft className="h-6 w-6 text-gray-500" />
					</button>
					<button
						className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 disabled:opacity-50"
						onClick={scrollRight}
						disabled={!canScrollRight}
					>
						<ArrowRight className="h-6 w-6 text-gray-500" />
					</button>
				</div>
			</div>
		</CarouselContext.Provider>
	);
};

export const Card = ({
	card,
	index,
	layout = false,
}: {
	card: Card;
	index: number;
	layout?: boolean;
}) => {
	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const { onCardClose, currentIndex } = useContext(CarouselContext);

	useEffect(() => {
		function onKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				handleClose();
			}
		}
		if (open) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);

	useOutsideClick(containerRef, () => handleClose());

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
		onCardClose(index);
	};

	return (
		<>
			<AnimatePresence>
				{open && (
					<div className="fixed inset-0 z-50 h-screen overflow-auto">
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 h-full w-full bg-black/80 backdrop-blur-lg"
						/>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							ref={containerRef}
							layoutId={layout ? `card-${card.title}` : undefined}
							className="relative z-[60] mx-auto my-10 h-fit max-w-5xl rounded-3xl bg-white p-4 font-sans dark:bg-neutral-900 md:p-10"
						>
							<button
								className="sticky right-0 top-4 ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-black dark:bg-white"
								onClick={handleClose}
							>
								<X className="h-6 w-6 text-neutral-100 dark:text-neutral-900" />
							</button>
							<motion.p
								layoutId={layout ? `category-${card.title}` : undefined}
								className="text-base font-medium text-black dark:text-white"
							>
								{card.category}
							</motion.p>
							<motion.p
								layoutId={layout ? `title-${card.title}` : undefined}
								className="mt-4 text-2xl font-semibold text-neutral-700 dark:text-white md:text-5xl"
							>
								{card.title}
							</motion.p>
							<div className="py-10">{card.content}</div>
						</motion.div>
					</div>
				)}
			</AnimatePresence>
			<motion.button
				layoutId={layout ? `card-${card.title}` : undefined}
				onClick={handleOpen}
				className="relative z-10 flex h-80 w-56 flex-col items-start justify-end overflow-hidden rounded-3xl bg-gray-100 dark:bg-neutral-900 md:h-96 md:w-80"
			>
				<div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
				<div className="relative z-40 w-full p-6">
					<motion.p
						layoutId={layout ? `category-${card.category}` : undefined}
						className="text-left font-sans text-sm font-medium text-white/80 md:text-base"
					>
						{card.category}
					</motion.p>
					<motion.p
						layoutId={layout ? `title-${card.title}` : undefined}
						className="mt-1 text-left font-sans text-lg font-semibold text-white [text-wrap:balance] md:text-xl"
					>
						{card.title}
					</motion.p>
				</div>
				<div
					className="absolute inset-0 z-10 bg-gradient-to-br from-blue-500/20 to-purple-600/20"
					style={{
						backgroundImage: `url(${card.src})`,
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
				/>
			</motion.button>
		</>
	);
};

export const BlurImage = ({
	height,
	width,
	src,
	className,
	alt,
	...rest
}: any) => {
	const [isLoading, setLoading] = useState(true);
	return (
		<img
			className={cn(
				"h-full w-full transition duration-300",
				isLoading ? "blur-sm" : "blur-0",
				className,
			)}
			onLoad={() => setLoading(false)}
			src={(src as string) || "/placeholder.svg"}
			width={width}
			height={height}
			loading="lazy"
			decoding="async"
			blurDataURL={typeof src === "string" ? src : undefined}
			alt={alt ? alt : "Background of a beautiful view"}
			{...rest}
		/>
	);
};

export default function ServiceCarousel({
	service,
}: {
	service: ServiceProps;
}) {
	// Use service.carouselData to generate cards
	const cards = service.carouselData.map((card, index) => (
		<Card
			key={card.title}
			card={{
				src: card.imgsrc,
				title: card.title,
				category: card.title,
				content: (
					<div className="space-y-4">
						{card.data.map((line, idx) => (
							<p
								key={idx}
								className="text-sm text-neutral-600 dark:text-neutral-400"
							>
								{line}
							</p>
						))}
					</div>
				),
			}}
			index={index}
			layout={true}
		/>
	));

	return (
		<div className="relative min-h-screen overflow-hidden bg-[#040711]">
			{/* Background Pattern */}
			<div className="absolute inset-0 opacity-10">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
			</div>

			<div className="relative z-10 mx-auto max-w-7xl px-8 py-20">
				<div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
					{/* Left Content */}
					<div className="space-y-8">
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6 }}
							className="space-y-6"
						>
							<h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
								{service.headline5}
							</h1>

							<p className="max-w-lg text-lg leading-relaxed text-gray-300">
								{service.shortDescription3}
							</p>
						</motion.div>
					</div>

					<div className="relative">
						<motion.div
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.8, delay: 0.3 }}
						>
							<Carousel items={cards} />
						</motion.div>
					</div>
				</div>
			</div>
		</div>
	);
}
