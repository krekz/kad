"use client";

import {
	Calendar,
	Crown,
	Heart,
	Phone,
	Settings,
	Users,
	Wallet,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { existingCardStore } from "@/lib/store/existingCardStore";
import AturCara from "./AturCara";
import Hubungi from "./Hubungi";
import MaklumatMajlis from "./MaklumatMajlis";
import MaklumatPengantin from "./MaklumatPengantin";
import OthersField from "./OthersField";
import Premium from "./Premium";
import Sumbangan from "./Sumbangan";

function EditCard() {
	const pakej = existingCardStore((s) => s.pakej);
	const lockStatus = existingCardStore((s) => s.lockStatus);
	const searchParams = useSearchParams();

	const locked = lockStatus?.locked === true;
	const remainingDateChanges =
		typeof lockStatus?.remainingDateChanges === "number"
			? lockStatus.remainingDateChanges
			: null;
	const disableAll = locked;

	const currentSection = searchParams.get("section") || "pengantin";

	const handleSectionChange = (sectionId: string) => {
		// Only allow tab changes if not basic package or it's not the premium tab
		if (pakej !== "basic" || sectionId !== "premium") {
			const url = new URL(window.location.href);
			url.searchParams.set("section", sectionId);
			window.history.pushState({}, "", url.toString());
		}
	};

	const tabSections = [
		{
			id: "pengantin",
			label: "Pengantin",
			icon: <Heart className="w-4 h-4" />,
			component: <MaklumatPengantin />,
		},
		{
			id: "majlis",
			label: "Majlis",
			icon: <Calendar className="w-4 h-4" />,
			component: <MaklumatMajlis />,
		},
		{
			id: "hubungi",
			label: "Hubungi",
			icon: <Phone className="w-4 h-4" />,
			component: <Hubungi />,
		},
		{
			id: "aturcara",
			label: "Atur Cara",
			icon: <Users className="w-4 h-4" />,
			component: <AturCara />,
		},
		{
			id: "sumbangan",
			label: "Sumbangan",
			icon: <Wallet className="w-4 h-4" />,
			component: <Sumbangan />,
		},
		{
			id: "lainlain",
			label: "Lain-lain",
			icon: <Settings className="w-4 h-4" />,
			component: <OthersField />,
		},
		{
			id: "premium",
			label: "Premium",
			icon: <Crown className="w-4 h-4" />,
			component: <Premium />,
		},
	];

	return (
		<div className="w-full">
			<Tabs
				value={currentSection}
				onValueChange={handleSectionChange}
				className="w-full"
			>
				{/* Navigation Tabs */}
				<div className="bg-background">
					<div className="max-w-7xl mx-auto">
						<div className="overflow-x-auto scrollbar-hide">
							<TabsList className="flex md:flex-wrap md:justify-center gap-2 bg-transparent h-auto py-2 min-w-max md:min-w-0">
								{tabSections.map((tab) => (
									<TabsTrigger
										key={tab.id}
										value={tab.id}
										disabled={
											(pakej === "basic" && tab.id === "premium") || disableAll
										}
										className={`
                                            rounded-md px-4 py-2 text-sm font-medium
                                            text-foreground/70 hover:text-foreground 
                                            hover:bg-muted transition-colors duration-200
                                            whitespace-nowrap flex-shrink-0 border
                                            data-[state=active]:bg-primary/10
                                            data-[state=active]:border-primary/40
                                            data-[state=active]:text-primary
                                            data-[state=active]:shadow-sm
                                            data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
                                            ${tab.id === "premium" ? "relative bg-gradient-to-r from-amber-50 to-amber-100 text-amber-800 border-amber-300" : "border-border"}
                                        `}
									>
										<div className="flex items-center gap-2">
											{tab.icon}
											<span>{tab.label}</span>
										</div>
									</TabsTrigger>
								))}
							</TabsList>
						</div>
					</div>
				</div>

				{/* Lock banner */}
				{locked && (
					<div className="mx-auto max-w-7xl px-3 md:px-0 py-3">
						<div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-md p-3 text-sm">
							Kad ini telah dikunci kerana tarikh acara telah bermula.
							Penyuntingan tidak dibenarkan.
						</div>
					</div>
				)}

				{/* Tab Content */}
				<div className="mx-auto w-full max-w-7xl">
					<fieldset
						disabled={disableAll}
						className={
							disableAll ? "opacity-60 pointer-events-none" : undefined
						}
					>
						{tabSections.map((tab) => (
							<TabsContent key={tab.id} value={tab.id} className="mt-0">
								{tab.component}
							</TabsContent>
						))}
					</fieldset>
					{!locked && remainingDateChanges !== null && (
						<div className="mt-3 text-xs text-muted-foreground">
							Baki pertukaran tarikh: {remainingDateChanges} kali
						</div>
					)}
				</div>
			</Tabs>
		</div>
	);
}

export default EditCard;
