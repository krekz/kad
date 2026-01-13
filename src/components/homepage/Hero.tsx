"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function Hero() {
	return (
		<section className="mx-auto w-full relative flex items-center justify-center overflow-hidden bg-primary/10 py-10">
			<div className="w-full max-w-7xl px-2 md:px-0">
				{/* Centered Hero content */}
				<motion.div
					className="text-center space-y-8"
					initial={{ opacity: 0, y: 50 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<div className="space-y-6 w-full lg:max-w-3xl mx-auto">
						<h1 className="text-4xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto">
							Cipta kad jemputan dengan rekaan sedia ada
						</h1>
					</div>

					{/* Social proof */}
					<div className="flex items-center justify-center gap-6 text-sm">
						<div className="flex items-center gap-2">
							<div className="w-2 h-2 rounded-full bg-green-500"></div>
							<span>1,200+ Pasangan</span>
						</div>
						<div className="flex items-center gap-2">
							<div className="w-2 h-2 rounded-full bg-blue-500"></div>
							<span>4.6★ Rating</span>
						</div>
						<div className="flex items-center gap-2">
							<div className="w-2 h-2 rounded-full bg-purple-500"></div>
							<span>Premium Design</span>
						</div>
					</div>
				</motion.div>

				{/* Centered Hero visual with floating elements */}
				<motion.div
					className="relative flex justify-center"
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
				>
					<div className="relative">
						{/* Main mockup image - centered */}
						<Image
							src="/mockup.png"
							alt="Kad Jemputan Digital Mockup"
							width={500}
							height={500}
							// className="scale-125"
							priority
							draggable={false}
						/>

						{/* Top Left - Couple Card */}
						<motion.div
							className="absolute top-10 lg:top-20 -left-3 bg-white rounded-xl shadow-lg border border-rose-100 p-3 transform -rotate-3 hover:rotate-0 transition-transform duration-300"
							initial={{ opacity: 0, y: -20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.4 }}
						>
							<div className="flex items-center gap-2">
								<div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
									<svg
										width="14"
										height="14"
										viewBox="0 0 24 24"
										fill="white"
										aria-hidden="true"
									>
										<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
									</svg>
								</div>
								<div>
									<div className="text-xs font-semibold text-slate-800">
										Fadlan & Ayu
									</div>
									<div className="text-xs text-slate-500">
										Majlis Perkahwinan
									</div>
								</div>
							</div>
						</motion.div>

						{/* Top Right - RSVP Status */}
						<motion.div
							className="absolute top-10 lg:top-5 -right-10 lg:-right-14 bg-white rounded-xl shadow-lg border border-rose-100 p-3 transform rotate-3 hover:rotate-0 transition-transform duration-300"
							initial={{ opacity: 0, y: -20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.6 }}
						>
							<div className="text-center">
								<div className="text-xs font-medium text-slate-600 mb-1">
									RSVP Status
								</div>
								<div className="flex gap-1 justify-center">
									<div className="w-6 h-6 rounded bg-green-100 flex items-center justify-center text-xs">
										✓
									</div>
									<div className="w-6 h-6 rounded bg-yellow-100 flex items-center justify-center text-xs">
										⏳
									</div>
									<div className="w-6 h-6 rounded bg-red-100 flex items-center justify-center text-xs">
										✗
									</div>
								</div>
								<div className="flex justify-between text-xs mt-2">
									<span>85</span>
									<span>12</span>
									<span>3</span>
								</div>
							</div>
						</motion.div>

						{/* Bottom Right - Status Card */}
						<motion.div
							className="absolute -bottom-4 right-1/2 lg:right-10 bg-white rounded-xl shadow-lg border border-rose-100 p-3 transform rotate-6 hover:rotate-0 transition-transform duration-300"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 1.0 }}
						>
							<div className="flex items-center gap-2 mb-2">
								<span className="text-xs font-medium">Kad #001</span>
								<span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded">
									Active
								</span>
							</div>
							<div className="text-xs text-slate-600">Created: 2 days ago</div>
						</motion.div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}

export default Hero;
