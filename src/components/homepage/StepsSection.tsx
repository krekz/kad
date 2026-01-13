"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface Step {
	id: number;
	title: string;
	description: string;
	icon: string;
	gradient: string;
}

const steps: Step[] = [
	{
		id: 1,
		title: "Pilih Tema",
		description:
			"Pilih dari 50+ tema premium yang elegan dan sesuai dengan majlis anda. Setiap tema boleh disesuaikan mengikut citarasa.",
		icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
		gradient: "from-blue-500 to-indigo-600",
	},
	{
		id: 2,
		title: "Isi Maklumat",
		description:
			"Masukkan butiran majlis anda - nama pasangan, tarikh, masa, lokasi dan maklumat penting lain dalam masa beberapa minit.",
		icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
		gradient: "from-emerald-500 to-teal-600",
	},
	{
		id: 3,
		title: "Kongsi",
		description:
			"Kongsi kad jemputan melalui WhatsApp, Telegram atau QR code. Jejaki RSVP tetamu secara real-time.",
		icon: "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z",
		gradient: "from-rose-500 to-pink-600",
	},
];

export function StepsSection() {
	return (
		<section className="py-10  ">
			<div className="max-w-4xl mx-auto px-4">
				{/* Header */}
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut" }}
				>
					<h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
						3 Langkah Mudah
					</h2>
					<p className="text-lg text-slate-600 max-w-2xl mx-auto">
						Cipta kad jemputan digital yang sempurna dalam masa kurang dari 10
						minit
					</p>
				</motion.div>

				{/* Steps */}
				<div className="relative">
					{/* Connecting Line */}
					<div className="absolute left-8 top-16 bottom-16 w-0.5 bg-gradient-to-b from-blue-200 via-emerald-200 to-rose-200 hidden md:block" />

					<div className="space-y-12">
						{steps.map((step, index) => (
							<motion.div
								key={step.id}
								className="relative flex flex-col md:flex-row items-start gap-6"
								initial={{ opacity: 0, y: 50 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{
									duration: 0.7,
									delay: index * 0.2,
									ease: "easeOut",
								}}
							>
								{/* Step Number & Icon */}
								<div className="flex-shrink-0 relative">
									<div
										className={cn(
											"w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center shadow-lg",
											step.gradient,
										)}
									>
										<svg
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											stroke="white"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
											aria-labelledby={`step-${step.id}-icon`}
										>
											<title id={`step-${step.id}-icon`}>
												{`${step.title} icon`}
											</title>
											<path d={step.icon} />
										</svg>
									</div>
									{/* Step Number Badge */}
									<div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border-2 border-slate-200 flex items-center justify-center">
										<span className="text-xs font-bold text-slate-700">
											{step.id}
										</span>
									</div>
								</div>

								{/* Step Content */}
								<div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
									<h3 className="text-xl font-bold text-slate-900 mb-3">
										{step.title}
									</h3>
									<p className="text-slate-600 leading-relaxed">
										{step.description}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
