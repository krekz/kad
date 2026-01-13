"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { fontPrimaryLists } from "@/lib/constants/fonts";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { setCurrentFont, setCurrentFontSize } from "@/lib/utils/fonts";
import { dateToDay, formatDateToMY } from "@/lib/utils/global-util";

interface CardFrontProps {
	isLoaded?: boolean;
}

function CardFront({ isLoaded = false }: CardFrontProps) {
	const cardDetails = cardDetailsStore((s) => s.cardDetails);
	const fontUtama = setCurrentFont(cardDetails?.fontUtama || "geist_sans");
	const fontUtamaSize = setCurrentFontSize(
		fontPrimaryLists,
		cardDetails?.fontUtama || "geist_sans",
	);
	const bgUrl = cardDetails?.cardDesign?.backgroundFrontUrl;

	if (!cardDetails) return null;

	return (
		<div
			className="w-full h-screen flex justify-center items-center relative transition-opacity duration-500"
			style={{
				backgroundImage: bgUrl && isLoaded ? `url(${bgUrl})` : undefined,
				backgroundSize: "cover",
				backgroundRepeat: "no-repeat",
				backgroundPosition: "center",
				opacity: bgUrl && isLoaded ? 1 : 0,
			}}
		>
			{/* Corner decorative elements (render only if provided) */}
			{cardDetails.cardDesign?.cornerTopLeftUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute top-4 left-4 z-10"
					initial={{ opacity: 0, y: -40, x: -40, rotate: -45, scale: 0.5 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
					transition={{
						duration: 1.2,
						ease: [0.25, 0.46, 0.45, 0.94],
						type: "spring",
						stiffness: 100,
						damping: 15,
					}}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={cardDetails.cardDesign.cornerTopLeftUrl}
						alt="Corner top-left"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90"
						priority={false}
					/>
				</motion.div>
			) : null}
			{cardDetails.cardDesign?.cornerTopRightUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute top-4 right-4 z-10"
					initial={{ opacity: 0, y: -40, x: 40, rotate: 45, scale: 0.5 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
					transition={{
						duration: 1.2,
						ease: [0.25, 0.46, 0.45, 0.94],
						type: "spring",
						stiffness: 100,
						damping: 15,
						delay: 0.1,
					}}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={cardDetails.cardDesign.cornerTopRightUrl}
						alt="Corner top-right"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90"
						priority={false}
					/>
				</motion.div>
			) : null}
			{cardDetails.cardDesign?.cornerBottomLeftUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute bottom-4 left-4 z-10"
					initial={{ opacity: 0, y: 40, x: -40, rotate: -45, scale: 0.5 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
					transition={{
						duration: 1.2,
						ease: [0.25, 0.46, 0.45, 0.94],
						type: "spring",
						stiffness: 100,
						damping: 15,
						delay: 0.2,
					}}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={cardDetails.cardDesign.cornerBottomLeftUrl}
						alt="Corner bottom-left"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90"
						priority={false}
					/>
				</motion.div>
			) : null}
			{cardDetails.cardDesign?.cornerBottomRightUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute bottom-4 right-4 z-10"
					initial={{ opacity: 0, y: 40, x: 40, rotate: 45, scale: 0.5 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
					transition={{
						duration: 1.2,
						ease: [0.25, 0.46, 0.45, 0.94],
						type: "spring",
						stiffness: 100,
						damping: 15,
						delay: 0.3,
					}}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={cardDetails.cardDesign.cornerBottomRightUrl}
						alt="Corner bottom-right"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90"
						priority={false}
					/>
				</motion.div>
			) : null}

			{/* Content wrapper - mimicking the perfect layout */}
			<div className="text-center w-3/4 relative z-20 rounded-2xl p-8 ">
				<motion.p
					className="text-lg"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					Walimatulurus
				</motion.p>
				<motion.h1
					className={`mt-4 font-bold flex flex-col leading-14 ${fontUtama.className}`}
					style={{
						color: cardDetails.warnaFontUtama,
						fontSize: fontUtamaSize,
					}}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.0, ease: "easeInOut", delay: 0.4 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<p>{cardDetails.namaComboPasangan.split("&")[0].trim() || "Ahmad"}</p>
					<span className="text-4xl">&</span>
					<p>
						{cardDetails.namaComboPasangan.split("&")[1]?.trim() || "Sarah"}
					</p>
				</motion.h1>
				<motion.div
					className="flex items-center justify-center gap-3 font-semibold text-xs md:text-lg mt-4"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.2, ease: "easeInOut", delay: 0.6 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<div className="space-y-2">
						<hr className="border-t-2 w-32" />
						<p>{dateToDay(cardDetails.tarikh)}</p>
						<hr className="border-t-2 w-32" />
					</div>
					<div className="flex flex-col items-center text-sm md:text-lg gap-2">
						{(
							formatDateToMY(cardDetails.tarikh, "array") as [
								string,
								string,
								string,
							]
						).map((part) => (
							<p key={`${part}`}>{part}</p>
						))}
					</div>
					<div className="space-y-2">
						<hr className="border-t-2 w-32" />
						<p>{cardDetails.masa}</p>
						<hr className="border-t-2 w-32" />
					</div>
				</motion.div>
				<motion.p
					className="text-lg md:text-xl font-semibold mt-4"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 1.4, ease: "easeInOut", delay: 0.8 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					{cardDetails.lokasi}
				</motion.p>
				{/* <motion.p
			className="text-xl md:text-xl mt-1"
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
			viewport={{ once: true, amount: 0.3 }}
		>
			{cardDetails.alamatLokasi}
		</motion.p> */}
			</div>
		</div>
	);
}

export default CardFront;
