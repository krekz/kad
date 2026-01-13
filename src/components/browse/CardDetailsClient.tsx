"use client";

import { Eye, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Card = {
	id: string;
	design: string;
	namaComboPasangan: string;
	lokasi: string;
	pakej: "basic" | "premium";
};

interface CardDetailsClientProps {
	card: Card;
	initialPackage: "basic" | "premium"; // Restore this line
}

// Define features for each package
const packageFeatures = {
	basic: [
		"Standard Design Template",
		"Interactive RSVP Collection Form",
		"Guest Wish List Feature",
		"Easy Sharing via Link",
	],
	premium: [
		"Stunning Premium Design Template",
		"Interactive RSVP Collection Form",
		"Background Music Integration",
		"Beautiful Photo Gallery Showcase",
		"Guest Wish List Feature",
		"Easy Sharing via Link & QR Code",
		"Priority Support",
	],
};

export function CardDetailsClient({
	card,
	initialPackage,
}: CardDetailsClientProps) {
	// Use initialPackage from props
	const pathname = usePathname();
	const searchParams = useSearchParams();

	// Determine the current package from URL or default
	const currentPackage = (searchParams.get("package") || initialPackage) as
		| "basic"
		| "premium";

	const handlePackageChange = (selectedPackage: "basic" | "premium") => {
		const newSearchParams = new URLSearchParams(searchParams.toString());
		newSearchParams.set("package", selectedPackage);
		history.pushState(null, "", `${pathname}?${newSearchParams.toString()}`); // no router.replace coz slow af
	};

	const features = packageFeatures[currentPackage];
	// Use card details passed as props
	const cardTitle = card.namaComboPasangan || "Elegant Wedding Invitation";
	const cardDescription =
		card.lokasi || "A beautifully designed digital wedding invitation card.";
	const cardDesignIdentifier = card.design || "default"; // For preview link

	return (
		<div className="flex flex-col space-y-6">
			<h1 className="text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl">
				{cardTitle}
			</h1>

			<p className="text-lg text-base-content/80">{cardDescription}</p>

			{/* Package Selection */}
			<div className="space-y-3">
				<h3 className="text-lg font-semibold text-base-content">
					Choose Your Package:
				</h3>
				<div className="flex gap-3">
					<button
						type="button"
						onClick={() => handlePackageChange("basic")}
						className={`btn flex-1 ${currentPackage === "basic" ? "btn-primary" : "btn-outline"}`}
					>
						Basic
					</button>
					<button
						type="button"
						onClick={() => handlePackageChange("premium")}
						className={`btn flex-1 ${currentPackage === "premium" ? "btn-primary" : "btn-outline"}`}
					>
						Premium
						<div className="badge badge-secondary ml-1">PRO</div>
					</button>
				</div>
			</div>

			{/* Actions */}
			<div className="flex flex-col sm:flex-row gap-3 pt-4">
				<button type="button" className="btn btn-primary btn-lg flex-1">
					<ShoppingCart className="mr-2" />
					Use This Design ({currentPackage})
				</button>
				<Link
					href={`/preview/demo/${cardDesignIdentifier}?package=${currentPackage}`}
					className="btn btn-outline btn-lg flex-1"
				>
					<Eye className="mr-2" />
					Live Preview
				</Link>
			</div>

			<div className="divider my-2" />

			{/* Features based on selected package */}
			<div>
				<h3 className="text-xl font-semibold mb-3 text-base-content">
					{currentPackage === "basic" ? "Basic Features" : "Premium Features"}
				</h3>
				<ul className="list-disc list-inside space-y-2 text-base-content/80">
					{features.map((feature, index) => (
						<li key={index}>{feature}</li>
					))}
				</ul>
			</div>
		</div>
	);
}
