"use client";

import { motion } from "motion/react";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { setCurrentFont } from "@/lib/utils/fonts";
import { dateToDay, formatDateToMY } from "@/lib/utils/global-util";
import CardCarousel from "./CardCarousel";
import CountdownTimer from "./Countdown";
import MusicPlayer from "./MusicPlayer";

interface CardContentProps {
	isLoaded?: boolean;
}

function CardContent({ isLoaded = false }: CardContentProps) {
	const cardDetails = cardDetailsStore((s) => s.cardDetails);
	const fontUtama = setCurrentFont(cardDetails?.fontUtama || "geist_sans");
	const contentBgUrl = cardDetails?.cardDesign?.contentBackgroundUrl;

	if (!cardDetails) return null;
	console.log(cardDetails.warnaCountdown);

	return (
		<section
			className="min-h-screen relative pb-20"
			style={{ color: cardDetails.warnaFontSekunder }}
		>
			{/* Gradient overlay at top to blend with previous section */}
			<div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-t from-transparent to-white/20 z-10" />

			{/* Background Image with loading state */}
			<div
				className="fixed inset-0 transition-opacity duration-500"
				style={{
					backgroundImage:
						contentBgUrl && isLoaded ? `url('${contentBgUrl}')` : "none",
					backgroundSize: "cover",
					backgroundPosition: "center",
					left: "50%",
					transform: "translateX(-50%)",
					width: "100vw",
					maxWidth: "420px",
					zIndex: -1,
					height: "100vh",
					opacity: contentBgUrl && isLoaded ? 1 : 0,
				}}
			/>

			{/* Main Content */}
			<div className="relative pt-12 px-6 z-10 text-base">
				{/* Greeting */}
				<motion.div
					className="text-center mb-10"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 2, ease: "easeInOut" }}
					viewport={{ once: true, amount: 0.2 }}
				>
					<h2 className="text-sm italic mb-2">Assalamualaikum W.B.T</h2>
				</motion.div>

				{/* Parents & Invitation Section */}
				<motion.div
					className="text-center mb-10"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
					viewport={{ once: true, amount: 0.2 }}
				>
					{/* Parents Names */}
					<div className="space-y-1 mb-8 font-medium text-lg">
						<p>{cardDetails.namaAyahLelaki}</p>
						<p>{cardDetails.namaIbuLelaki}</p>
						<div className="flex items-center justify-center my-2">
							<div
								className={`w-8 h-px bg-[${cardDetails.warnaFontSekunder}] mx-2`}
							/>
							<span className="text-2xl">&</span>
							<div
								className={`w-8 h-px bg-[${cardDetails.warnaFontSekunder}] mx-2`}
							/>
						</div>
						<p>{cardDetails.namaAyahPerempuan}</p>
						<p>{cardDetails.namaIbuPerempuan}</p>
					</div>

					{/* Invitation Message */}
					<div className="mb-8">
						<p className="leading-relaxed max-w-xs mx-auto">
							{cardDetails.ucapanAluan}
						</p>
					</div>

					{/* Couple Names */}
					<div
						className="space-y-3 text-lg"
						style={{ color: cardDetails.warnaFontUtama }}
					>
						<p className="font-bold">{cardDetails.namaPengantinLelaki}</p>
						<div className="flex items-center justify-center">
							<div className="w-12 h-px bg-gray-400 mx-3" />
							<span className="text-2xl">&</span>
							<div className="w-12 h-px bg-gray-400 mx-3" />
						</div>
						<p className="font-bold">{cardDetails.namaPengantinPerempuan}</p>
					</div>
				</motion.div>

				{/* Event Details */}
				<div className="space-y-7 py-5">
					{/* Date Section */}
					<motion.div
						className="text-center"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 2, ease: "easeInOut", delay: 0.6 }}
						viewport={{ once: true, amount: 0.2 }}
					>
						<h3
							className={`text-5xl font-semibold italic ${fontUtama.className}`}
							style={{ color: cardDetails.warnaFontUtama }}
						>
							Tarikh
						</h3>
						<div className="space-y-2">
							<p className="font-medium">{dateToDay(cardDetails.tarikh)}</p>
							<p className="font-medium">
								{formatDateToMY(cardDetails.tarikh, "string")}
							</p>
							<p className="font-medium">{cardDetails.masa}</p>
						</div>
					</motion.div>

					{/* Location Section */}
					<motion.div
						className="text-center"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 2, ease: "easeInOut", delay: 0.9 }}
						viewport={{ once: true, amount: 0.2 }}
					>
						<h3
							className={`text-5xl font-semibold italic ${fontUtama.className}`}
							style={{ color: cardDetails.warnaFontUtama }}
						>
							Lokasi
						</h3>
						<div className="space-y-2">
							<p className="font-medium">{cardDetails.lokasi}</p>
							<p className="leading-relaxed max-w-sm mx-auto">
								{cardDetails.alamatLokasi}
							</p>
						</div>
					</motion.div>

					{/* Program Schedule */}
					<motion.div
						className="text-center"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 2, ease: "easeInOut", delay: 0.8 }}
						viewport={{ once: true, amount: 0.2 }}
					>
						<h3
							className={`text-5xl font-semibold italic ${fontUtama.className}`}
							style={{ color: cardDetails.warnaFontUtama }}
						>
							Atur Cara Majlis
						</h3>
						<div className="space-y-4">
							{cardDetails.aturCara.map((item, index) => (
								<div
									key={index}
									className="flex justify-between items-center max-w-xs mx-auto"
								>
									<p className="font-medium">{item.masa}</p>
									<div className="flex-1 border-b border-dotted border-gray-300 mx-3" />
									<p>{item.acara}</p>
								</div>
							))}
						</div>
					</motion.div>
				</div>
			</div>

			{/* Countdown Section */}

			<div
				className={`text-center space-y-4 bg w-full pt-5 pb-10 px-6`}
				style={{ backgroundColor: cardDetails.warnaCountdown }}
			>
				<h4
					className={`text-5xl font-semibold italic text-center mb-3 mt-5 ${fontUtama.className}`}
					style={{ color: cardDetails.warnaFontUtama }}
				>
					- Menuju Hari Bahagia -
				</h4>
				<CountdownTimer targetDate={cardDetails.tarikh} />
			</div>

			<CardCarousel />

			{/* Prayer Section */}
			<motion.div
				className="text-center relative px-6 py-12"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 2, ease: "easeInOut", delay: 0.8 }}
				viewport={{ once: true, amount: 0.2 }}
			>
				<div className="relative inline-block px-6 py-8 bg-white/80 rounded-lg shadow-xs max-w-md mx-auto">
					<div
						className="absolute top-0 -left-4 size-20 bg-no-repeat bg-contain rotate-90 opacity-30"
						style={{ backgroundImage: "url('/border-doa.png')" }}
					/>
					<div
						className="absolute -bottom-5 -right-4 size-20 bg-no-repeat bg-contain -rotate-90 opacity-30"
						style={{ backgroundImage: "url('/border-doa.png')" }}
					/>
					<p className="relative z-10 italic text-base leading-relaxed">
						{cardDetails.doa}
					</p>
				</div>
			</motion.div>

			<motion.footer
				className="relative py-8 text-center"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 2, ease: "easeInOut", delay: 1.8 }}
				viewport={{ once: true, amount: 0.2 }}
			>
				<div
					className="absolute -top-20 left-1/2 -translate-x-1/2 size-52 bg-no-repeat bg-contain bg-center"
					style={{ backgroundImage: "url('/crown-border.png')" }}
				/>
				<div className="mt-8">
					<p className="text-xl font-semibold tracking-widest">
						<span className="font-serif text-lg text-pink-400">kad</span>
						Jemputan
					</p>
				</div>
			</motion.footer>

			{/* Music Player */}
			{cardDetails?.song?.url && (
				<MusicPlayer
					songUrl={cardDetails.song.url}
					songName={cardDetails.song.name}
				/>
			)}
		</section>
	);
}

export default CardContent;
