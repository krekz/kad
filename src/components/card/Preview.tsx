"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCardPreview } from "@/hooks/useCardPreview";
import { cardDesignStore } from "@/lib/store/cardDesignStore";
import { dateToDay, formatDateToMY } from "@/lib/utils/global-util";

interface PreviewProps {
	showFrontCard?: boolean;
}

export default function Preview({ showFrontCard = true }: PreviewProps) {
	const {
		namaComboPasangan,
		lokasi,
		masa,
		fontUtama,
		fontSekunder,
		warnaFontUtama,
		warnaFontSekunder,
		namaAyahLelaki,
		namaIbuLelaki,
		namaAyahPerempuan,
		namaIbuPerempuan,
		ucapanAluan,
		namaPengantinLelaki,
		namaPengantinPerempuan,
		alamatLokasi,
		aturCara,
		tarikh,
		cardDesignId,
	} = useCardPreview();

	const { getDesignById, isLoading } = cardDesignStore();
	const designDetail = cardDesignId ? getDesignById(cardDesignId) : null;
	const frontBgUrl = designDetail?.backgroundFrontUrl;
	const contentBgUrl = designDetail?.contentBackgroundUrl;

	const frontCardContent = (
		<motion.div
			key="front-card"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
			className="rounded-[2.8rem] h-full w-full overflow-y-auto flex flex-col items-center justify-center relative text-center break-words"
			style={{
				backgroundImage: `url('${frontBgUrl}')`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
			}}
		>
			{designDetail?.cornerTopLeftUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute top-4 left-4 z-10"
					initial={{ opacity: 0, y: -20, x: -20, rotate: -6 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={designDetail.cornerTopLeftUrl}
						alt="Corner top-left"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90 drop-shadow-sm"
						priority={false}
					/>
				</motion.div>
			) : null}
			{designDetail?.cornerTopRightUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute top-4 right-4 z-10"
					initial={{ opacity: 0, y: -20, x: 20, rotate: 6 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
					transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={designDetail.cornerTopRightUrl}
						alt="Corner top-right"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90 drop-shadow-sm"
						priority={false}
					/>
				</motion.div>
			) : null}
			{designDetail?.cornerBottomLeftUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute bottom-4 left-4 z-10"
					initial={{ opacity: 0, y: 20, x: -20, rotate: 6 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
					transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={designDetail.cornerBottomLeftUrl}
						alt="Corner bottom-left"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90 drop-shadow-sm"
						priority={false}
					/>
				</motion.div>
			) : null}
			{designDetail?.cornerBottomRightUrl ? (
				<motion.div
					className="pointer-events-none select-none absolute bottom-4 right-4 z-10"
					initial={{ opacity: 0, y: 20, x: 20, rotate: -6 }}
					whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
					transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
					viewport={{ once: false, amount: 0.3 }}
				>
					<Image
						src={designDetail.cornerBottomRightUrl}
						alt="Corner bottom-right"
						width={96}
						height={96}
						className="w-16 md:w-24 opacity-90 drop-shadow-sm"
						priority={false}
					/>
				</motion.div>
			) : null}
			<div className="flex flex-col max-w-2xs opacity-70 space-y-6 break-words">
				<p
					className="text-xs md:text-lg font-medium"
					style={{ color: warnaFontSekunder }}
				>
					Walimatulurus
				</p>
				<h1
					className={`font-bold flex flex-col space-y-2 text-5xl md:text-6xl leading-8 break-words ${fontUtama.className}`}
					style={{
						color: warnaFontUtama,
					}}
				>
					<p className="break-words">
						{namaComboPasangan.split("&")[0]?.trim() || "Ahmad"}
					</p>
					<span className="text-2xl">&</span>
					<p className="break-words">
						{namaComboPasangan.split("&")[1]?.trim() || "Sarah"}
					</p>
				</h1>
				<div
					className="flex items-center justify-center gap-1 font-semibold text-xs md:text-sm"
					style={{ color: warnaFontSekunder }}
				>
					<div className="space-y-2 text-center">
						<hr className={`border-[${warnaFontSekunder}] border-t-2 w-20`} />
						<p>{dateToDay(tarikh ?? new Date())}</p>
						<hr className={`border-[${warnaFontSekunder}] border-t-2 w-20`} />
					</div>
					<div className="flex flex-col items-center gap-2">
						{(
							formatDateToMY(tarikh ?? new Date(), "array") as [
								string,
								string,
								string,
							]
						).map((part) => (
							<p key={`${part}`}>{part}</p>
						))}
					</div>
					<div className="space-y-2 text-center">
						<hr className={`border-[${warnaFontSekunder}] border-t-2 w-20`} />
						<p>{masa || "10:00 AM"}</p>
						<hr className={`border-[${warnaFontSekunder}] border-t-2 w-20`} />
					</div>
				</div>
				<p
					className="text-sm md:text-lg font-semibold mt-4 break-words"
					style={{ color: warnaFontSekunder }}
				>
					{lokasi || "Dewan Luxury"}
				</p>
			</div>
		</motion.div>
	);

	const contentCardContent = (
		<motion.div
			key="content-card"
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -20 }}
			transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
			className="pb-32 rounded-[2.8rem] h-full w-full overflow-y-auto relative pt-12 text-center text-xs md:text-base mx-auto max-w-sm px-4 break-words"
			style={{
				color: warnaFontSekunder,
				backgroundImage: `url('${contentBgUrl}')`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
			}}
		>
			<h2 className="italic text-lg mb-8 break-words">Assalamualaikum W.B.T</h2>

			<div className="space-y-10">
				<div className="space-y-4">
					<div className="text-base space-y-1 break-words">
						<p className="break-words">
							{namaAyahLelaki || "Nama Ayah Lelaki"}
						</p>
						<p className="break-words">{namaIbuLelaki || "Nama Ibu Lelaki"}</p>
						<span className="text-lg">&</span>
						<p className="break-words">
							{namaAyahPerempuan || "Nama Ayah Perempuan"}
						</p>
						<p className="break-words">
							{namaIbuPerempuan || "Nama Ibu Perempuan"}
						</p>
					</div>
					<p className="text-sm leading-relaxed mt-4 break-words">
						{ucapanAluan ||
							"Dengan segala hormatnya mempersilakan ke majlis persandingan..."}
					</p>

					<div
						className="leading-8 mt-6 font-bold text-lg break-words"
						style={{ color: warnaFontUtama }}
					>
						<p className="break-words">{namaPengantinLelaki || "Ahmad"}</p>
						<span className="text-base" style={{ color: warnaFontSekunder }}>
							&
						</span>
						<p className="break-words">{namaPengantinPerempuan || "Sarah"}</p>
					</div>
				</div>

				<div className="space-y-6">
					<div>
						<h4 className="italic text-lg font-semibold mb-2 break-words">
							Tarikh
						</h4>
						<p className="text-sm break-words">Ahad</p>
						<p className="text-sm break-words">
							15 Disember 2024, {masa || "10:00 AM"}
						</p>
					</div>

					<div>
						<h4 className="italic text-lg font-semibold mb-2 break-words">
							Lokasi
						</h4>
						<p className="text-sm break-words">{lokasi || "Dewan Luxury"}</p>
						<p className="text-xs text-opacity-80 break-words">
							{alamatLokasi || "Alamat Lokasi"}
						</p>
					</div>

					<div>
						<h4 className="italic text-lg font-semibold mb-3 break-words">
							Atur Cara Majlis
						</h4>
						<div className="space-y-2">
							{aturCara && aturCara.length > 0 ? (
								aturCara.map((item, index) => (
									<div
										key={index}
										className="flex justify-between text-sm px-2"
									>
										<span className="font-medium">{item.masa}</span>
										<span>{item.acara}</span>
									</div>
								))
							) : (
								// Default schedule if no data
								<>
									<div className="flex justify-between text-sm px-2">
										<span className="font-medium">11:00 AM</span>
										<span>Ketibaan Tetamu</span>
									</div>
									<div className="flex justify-between text-sm px-2">
										<span className="font-medium">2:00 PM</span>
										<span>Majlis Bersurai</span>
									</div>
								</>
							)}
						</div>
					</div>
				</div>
			</div>
		</motion.div>
	);

	return (
		<div className="ring-6 ring-black rounded-[2.88rem] w-[20rem] h-[35rem] md:w-[22.7rem] md:h-[40rem] lg:h-[45rem] relative">
			{/* Dynamic Island */}
			<div className="md:w-28 md:h-8 w-20 h-7 bg-black rounded-full absolute top-2 left-1/2 -translate-x-1/2 flex items-center justify-center z-50">
				<div className="w-3 h-3 bg-slate-800/50 rounded-full mr-4" />
				<div className="w-2 h-2 bg-slate-800/50 rounded-full" />
			</div>
			<div
				className={`rounded-[2.8rem] h-full w-full overflow-hidden relative ${fontSekunder.className}`}
			>
				<AnimatePresence mode="wait">
					{isLoading ? (
						<div className="flex items-center justify-center h-full z-50">
							<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
						</div>
					) : showFrontCard ? (
						frontCardContent
					) : (
						contentCardContent
					)}
				</AnimatePresence>
			</div>
		</div>
	);
}
