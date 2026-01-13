"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface Feature {
	id: number;
	title: string;
	description: string;
	icon: string;
	gradient: string;
	highlight?: string;
	isLarge?: boolean;
	gridSpan?: string;
}

const features: Feature[] = [
	{
		id: 1,
		title: "Pelbagai Tema Menarik",
		description:
			"Lebih 50+ tema elegan yang direka khas untuk pelbagai jenis majlis. Setiap tema boleh disesuaikan mengikut citarasa dan tema warna majlis anda.",
		icon: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
		gradient: "from-rose-400 to-pink-500",
		highlight: "50+ tema tersedia",
		isLarge: true,
		gridSpan: "md:col-span-2 lg:col-span-1 lg:row-span-2",
	},
	{
		id: 2,
		title: "RSVP Tracking",
		description:
			"Jejaki kehadiran tetamu secara real-time dengan sistem RSVP automatik",
		icon: "M8 10v-1a4 4 0 118 0v1m-6 1h8a2 2 0 012 2v7a2 2 0 01-2 2H8a2 2 0 01-2-2v-7a2 2 0 012-2z",
		gradient: "from-blue-400 to-blue-500",
	},
	{
		id: 3,
		title: "Mudah Dikongsi",
		description:
			"Kongsi melalui WhatsApp, Telegram, atau QR code dengan satu klik sahaja",
		icon: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z",
		gradient: "from-green-400 to-emerald-500",
	},
	{
		id: 4,
		title: "Siap Dalam Minit",
		description: "Cipta kad jemputan lengkap dalam masa kurang dari 10 minit",
		icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
		gradient: "from-purple-400 to-purple-500",
	},
	{
		id: 5,
		title: "Responsif Mobile",
		description:
			"Kad jemputan yang cantik di semua peranti - telefon, tablet, dan desktop",
		icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
		gradient: "from-indigo-400 to-indigo-500",
	},
];

export function FeaturesSection() {
	return (
		<div className="py-10">
			<div className="max-w-7xl py-10 mx-auto rounded-2xl bg-primary/70">
				{/* Header */}
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					<h2 className="text-3xl md:text-4xl font-bold mb-4">
						Kenapa pasangan memilih kami
					</h2>
					<p className="text-lg max-w-2xl mx-auto">
						Platform kad jemputan digital terpercaya dengan ciri-ciri terbaik
						untuk majlis impian anda
					</p>
				</motion.div>

				{/* Features Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-w-6xl mx-auto px-2 lg:px-0">
					{features.map((feature, index) => (
						<motion.div
							key={feature.id}
							className={cn(
								"bg-white rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300",
								feature.gridSpan,
								feature.isLarge ? "p-8" : "p-6",
							)}
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true }}
							transition={{
								duration: 0.6,
								delay: index * 0.1,
								ease: "easeOut",
							}}
						>
							<div
								className={cn(
									"bg-gradient-to-br rounded-xl flex items-center justify-center",
									feature.gradient,
									feature.isLarge ? "w-12 h-12 mb-6" : "w-10 h-10 mb-4",
								)}
							>
								<svg
									width={feature.isLarge ? "24" : "20"}
									height={feature.isLarge ? "24" : "20"}
									viewBox="0 0 24 24"
									fill="white"
									aria-hidden="true"
								>
									<path d={feature.icon} />
								</svg>
							</div>

							<h3
								className={cn(
									"font-bold text-slate-900",
									feature.isLarge ? "text-xl mb-3" : "text-lg mb-2",
								)}
							>
								{feature.title}
							</h3>

							<p
								className={cn(
									"text-slate-600 leading-relaxed",
									feature.isLarge ? "mb-4" : "text-sm",
								)}
							>
								{feature.description}
							</p>

							{feature.highlight && (
								<div className="flex items-center gap-2 text-sm text-rose-600 font-medium">
									<span className="w-2 h-2 bg-rose-400 rounded-full"></span>
									{feature.highlight}
								</div>
							)}
						</motion.div>
					))}
				</div>
			</div>
		</div>
	);
}
