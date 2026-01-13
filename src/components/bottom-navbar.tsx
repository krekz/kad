"use client";

import {
	Calendar as CalendarIcon,
	Copy,
	Download,
	Gift,
	MapPin,
	MessageCircle,
	Phone,
	Share2,
	UserPlus,
	X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { RsvpForm } from "@/components/rsvp-form";
import { Button } from "@/components/ui/button";
import { Calendar as ShadcnCalendar } from "@/components/ui/calendar";
import { cardDetailsStore } from "@/lib/store/cardDetailsStore";
import { cn } from "@/lib/utils";

interface DrawerContent {
	title: string;
	content: React.ReactNode;
}

interface BottomNavbarProps {
	show: boolean;
}

function BottomNavbar({ show }: BottomNavbarProps) {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [activeDrawer, setActiveDrawer] = useState<DrawerContent | null>(null);
	const [copySuccess, setCopySuccess] = useState(false);
	const cardDetails = cardDetailsStore((s) => s.cardDetails);
	if (!cardDetails) return null;

	// Get current page URL for sharing
	const currentUrl = typeof window !== "undefined" ? window.location.href : "";
	const shareText = `Jemput hadir ke majlis perkahwinan ${cardDetails.namaComboPasangan}! 💒✨`;

	// Premium/RSVP gating
	const isPremiumPlan = cardDetails.pakej === "premium";
	const isRsvpOn = Boolean(cardDetails.rsvp);
	const isRsvpAllowed = isPremiumPlan && isRsvpOn;

	const drawerContents: Record<string, DrawerContent> = {
		hubungi: {
			title: "Hubungi",
			content: (
				<div className="space-y-4">
					{cardDetails.hubungi.map((item) => (
						<div
							key={item.nama}
							className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border"
						>
							<div className="space-y-1">
								<p className="font-semibold text-foreground">{item.nama}</p>
								<p className="text-sm text-muted-foreground">{item.nombor}</p>
							</div>
							<Button
								asChild
								size="sm"
								className="bg-green-600 hover:bg-green-700"
							>
								<Link
									target="_blank"
									href={`https://wa.me/${item.nombor}`}
									className="flex items-center gap-2"
								>
									<MessageCircle className="w-4 h-4" />
									WhatsApp
								</Link>
							</Button>
						</div>
					))}
				</div>
			),
		},
		lokasi: {
			title: "Lokasi",
			content: (
				<div className="space-y-4">
					<div className="p-4 bg-muted/50 rounded-lg border space-y-3">
						<div className="space-y-2">
							<h4 className="font-semibold text-foreground text-lg">
								{cardDetails.lokasi}
							</h4>
							<p className="text-muted-foreground leading-relaxed">
								{cardDetails.alamatLokasi}
							</p>
						</div>
						{cardDetails.linkGmap && (
							<Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
								<Link
									href={cardDetails.linkGmap}
									target="_blank"
									className="flex items-center justify-center gap-2"
								>
									<MapPin className="w-4 h-4" />
									Buka di Google Maps
								</Link>
							</Button>
						)}
					</div>
				</div>
			),
		},
		salamKaut: {
			title: "Salam Kaut",
			content: (
				<div className="space-y-6">
					{/* QR Code Section */}
					{cardDetails.qrCode && (
						<div className="flex flex-col items-center space-y-4">
							<div className="w-64 h-64 bg-muted/30 rounded-lg border-2 border-dashed border-muted-foreground/20 flex items-center justify-center">
								<Image
									width={256}
									height={256}
									src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL}/${process.env.NEXT_PUBLIC_R2_BUCKET}/${cardDetails.qrCode}`}
									alt="QR Code untuk Salam Kaut"
									className="max-w-full max-h-full object-contain rounded-md"
								/>
							</div>
							<Button
								variant="outline"
								size="sm"
								onClick={() => {
									const link = document.createElement("a");
									link.href = `${process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL}/${process.env.NEXT_PUBLIC_R2_BUCKET}/${cardDetails.qrCode}`;
									link.download = `QR-${cardDetails.namaComboPasangan}.jpg`;
									link.click();
								}}
								className="flex items-center gap-2"
							>
								<Download className="w-4 h-4" />
								Muat Turun QR
							</Button>
						</div>
					)}

					{/* Bank Details Section */}
					<div className="space-y-4">
						<div className="text-center">
							<h4 className="font-semibold text-foreground mb-2">
								Maklumat Bank
							</h4>
						</div>

						<div className="space-y-3">
							<div className="p-3 bg-muted/50 rounded-lg border">
								<p className="text-sm text-muted-foreground mb-1">Nama Bank</p>
								<p className="font-medium text-foreground">
									{cardDetails.namaBank}
								</p>
							</div>

							<div className="p-3 bg-muted/50 rounded-lg border">
								<p className="text-sm text-muted-foreground mb-2">
									Nombor Akaun
								</p>
								<div className="flex items-center justify-between bg-background p-3 rounded-md border">
									<p className="font-mono font-medium text-foreground">
										{cardDetails.noAkaunBank}
									</p>
									<CopyToClipboard text={cardDetails.noAkaunBank}>
										<Button
											variant="ghost"
											size="sm"
											className="h-8 w-8 p-0 hover:bg-muted"
										>
											<Copy className="w-4 h-4" />
										</Button>
									</CopyToClipboard>
								</div>
							</div>

							<div className="p-3 bg-muted/50 rounded-lg border">
								<p className="text-sm text-muted-foreground mb-1">
									Nama Penerima
								</p>
								<p className="font-medium text-foreground">
									{cardDetails.namaPenerimaAkaun}
								</p>
							</div>
						</div>
					</div>
				</div>
			),
		},
		kalendar: {
			title: "Kalendar",
			content: (
				<div className="space-y-4">
					<div className="p-4 bg-muted/50 rounded-lg border space-y-3">
						<div className="flex items-center gap-3">
							<CalendarIcon className="w-5 h-5 text-primary" />
							<h4 className="font-semibold text-foreground">
								Tarikh & Masa Majlis
							</h4>
						</div>
						<div className="space-y-4 pl-8">
							{/* Calendar showing highlighted date */}
							{(() => {
								const toDate = (d: unknown): Date | undefined => {
									if (d instanceof Date) return d;
									if (typeof d === "string" || typeof d === "number") {
										const dd = new Date(d);
										return Number.isNaN(dd.getTime()) ? undefined : dd;
									}
									return undefined;
								};
								const eventDate = toDate(cardDetails.tarikh);

								return (
									<div className="flex flex-col items-start gap-3">
										<ShadcnCalendar
											mode="single"
											selected={eventDate}
											defaultMonth={eventDate}
											onSelect={() => {}}
											className="rounded-md border"
										/>
										<div className="flex justify-between items-center w-full">
											<span className="text-muted-foreground">Masa:</span>
											<span className="font-medium text-foreground">
												{cardDetails.masa}
											</span>
										</div>
									</div>
								);
							})()}
						</div>
					</div>
				</div>
			),
		},
		rsvp: {
			title: "RSVP",
			content: (
				<RsvpForm
					cardId={cardDetails.id || ""}
					onSuccess={() => {
						setIsDrawerOpen(false);
						setActiveDrawer(null);
					}}
				/>
			),
		},
		share: {
			title: "Kongsi",
			content: (
				<div className="space-y-4">
					<div className="text-center mb-6">
						<p className="text-muted-foreground text-sm">
							Kongsi kad jemputan ini dengan rakan dan keluarga
						</p>
					</div>

					<div className="space-y-3">
						{/* WhatsApp Share */}
						<Button
							asChild
							size="lg"
							className="w-full bg-green-600 hover:bg-green-700 text-white h-14 flex items-center justify-center gap-3"
						>
							<Link
								href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${currentUrl}`)}`}
								target="_blank"
								rel="noopener noreferrer"
							>
								<MessageCircle className="w-5 h-5" />
								<span className="font-medium">Kongsi di WhatsApp</span>
							</Link>
						</Button>

						{/* Copy Link */}
						<CopyToClipboard
							text={currentUrl}
							onCopy={() => {
								setCopySuccess(true);
								setTimeout(() => setCopySuccess(false), 2000);
							}}
						>
							<Button
								size="lg"
								variant="outline"
								className={cn(
									"w-full h-14 flex items-center justify-center gap-3 transition-all duration-200",
									copySuccess
										? "bg-green-50 border-green-200 text-green-700"
										: "hover:bg-muted",
								)}
							>
								{copySuccess ? (
									<>
										<svg
											className="w-5 h-5"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-hidden="true"
										>
											<path
												strokeLinecap="round"
												strokeLinejoin="round"
												strokeWidth={2}
												d="M5 13l4 4L19 7"
											/>
										</svg>
										<span className="font-medium">Link Disalin!</span>
									</>
								) : (
									<>
										<Copy className="w-5 h-5" />
										<span className="font-medium">Salin Link</span>
									</>
								)}
							</Button>
						</CopyToClipboard>
					</div>

					{copySuccess && (
						<div className="text-center">
							<p className="text-sm text-green-600 font-medium">
								Link telah disalin ke clipboard!
							</p>
						</div>
					)}
				</div>
			),
		},
	};

	const handleButtonClick = (key: string) => {
		// prevent opening RSVP when not allowed
		if (key === "rsvp" && !isRsvpAllowed) return;
		setActiveDrawer(drawerContents[key]);
		setIsDrawerOpen(true);
	};

	const handleKeyPress = (key: string, event: React.KeyboardEvent) => {
		if (event.key === "Enter" || event.key === " ") {
			handleButtonClick(key);
		}
	};

	return (
		<>
			{/* Bottom Navigation */}
			<div
				className={cn(
					"fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
					show ? "translate-y-0" : "translate-y-full",
				)}
			>
				<div className="max-w-[420px] mx-auto w-full px-2 pb-1">
					<div className="flex justify-around items-center bg-background/95 backdrop-blur-sm border border-border rounded-sm shadow-lg p-1">
						{[
							{ key: "hubungi", icon: Phone, label: "Hubungi" },
							{ key: "lokasi", icon: MapPin, label: "Lokasi" },
							{ key: "salamKaut", icon: Gift, label: "Gift" },
							{ key: "kalendar", icon: CalendarIcon, label: "Kalendar" },
							// RSVP only for premium + enabled
							...(isRsvpAllowed
								? ([{ key: "rsvp", icon: UserPlus, label: "RSVP" }] as const)
								: ([] as const)),
							{ key: "share", icon: Share2, label: "Kongsi" },
						].map(({ key, icon: Icon, label }) => (
							<Button
								key={key}
								variant="ghost"
								size="sm"
								className="flex flex-col items-center justify-center h-auto p-2 hover:bg-muted/50 rounded-xl transition-all duration-200 min-w-0 flex-1"
								onClick={() => handleButtonClick(key)}
								onKeyDown={(e) => handleKeyPress(key, e)}
							>
								<Icon className="h-5 w-5 mb-1 text-foreground/70" />
								<span className="text-[10px] font-medium text-foreground/80 leading-tight">
									{label}
								</span>
							</Button>
						))}
					</div>
				</div>
			</div>

			{/* Drawer */}
			<div
				className={cn(
					"fixed inset-0 z-50 transition-all duration-500 ease-linear",
					isDrawerOpen ? "visible" : "invisible",
				)}
			>
				<div className="max-w-md mx-auto w-full h-full relative">
					{/* Overlay */}
					<div
						className={cn(
							"absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-150 ease-linear",
							isDrawerOpen ? "opacity-100" : "opacity-0",
						)}
						onClick={() => setIsDrawerOpen(false)}
						onKeyDown={(e) => {
							if (e.key === "Escape") {
								setIsDrawerOpen(false);
							}
						}}
						role="button"
						tabIndex={0}
					/>

					{/* Drawer Content */}
					<div
						className={cn(
							"absolute bottom-0 left-0 right-0 bg-background border-t border-border rounded-t-3xl shadow-2xl transform transition-all duration-300 ease-in-out will-change-transform max-h-[80vh] overflow-hidden",
							isDrawerOpen
								? "translate-y-0 opacity-100"
								: "translate-y-full opacity-0",
						)}
					>
						{/* Drawer Handle */}
						<div className="flex justify-center pt-3 pb-2">
							<div className="w-12 h-1.5 bg-muted-foreground/20 rounded-full" />
						</div>

						<div className="px-6 pb-8 overflow-y-auto max-h-[calc(80vh-4rem)]">
							<div className="relative mb-6">
								<h3 className="text-2xl font-bold text-foreground mx-auto uppercase text-center">
									{activeDrawer?.title}
								</h3>
								<Button
									variant="ghost"
									size="sm"
									className="absolute top-0 right-0 h-8 w-8 p-0 rounded-full hover:bg-muted"
									onClick={() => setIsDrawerOpen(false)}
									onKeyDown={(e) => {
										if (e.key === "Enter" || e.key === " ") {
											setIsDrawerOpen(false);
										}
									}}
								>
									<X className="h-4 w-4" />
								</Button>
							</div>
							{activeDrawer?.content}
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default BottomNavbar;
