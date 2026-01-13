import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Pricing",
	description: "Choose the right plan for your needs",
};

function PricingPage() {
	const plans = [
		{
			name: "Basic Plan",
			price: "19.99",
			originalPrice: "30",
			href: "/browse?plan=basic",
			buttonText: "Get Started - Basic",
			features: [
				"Calendar",
				"Contact",
				"Font Selection",
				"Location",
				"Countdown",
				"Money Gift",
			],
		},
		{
			name: "Premium Plan",
			price: "39.99",
			originalPrice: "50",
			href: "/browse?plan=premium",
			buttonText: "Get Started - Premium",
			basicFeatures: "All Basic features, plus:",
			features: [
				"Calendar",
				"Contact",
				"Font Selection",
				"Location",
				"Countdown",
				"Changeable Card Theme",
				"Photo Gallery",
				"RSVP",
				"Songs",
			],
		},
	];

	return (
		<div className="min-h-screen bg-white">
			<div className="lg:max-w-7xl mx-auto py-12 px-4">
				<div className="text-center mb-12">
					<h1 className="text-3xl font-bold mb-4">Choose Your Plan</h1>
				</div>

				<div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
					{/* Basic Plan */}
					<div className="border rounded-lg p-6 bg-white flex flex-col h-full">
						<h2 className="text-xl font-bold mb-4">{plans[0].name}</h2>
						<div className="flex items-center gap-2 mb-6">
							<span className="text-2xl font-bold">RM{plans[0].price}</span>
							<span className="text-gray-500 line-through text-sm">
								RM{plans[0].originalPrice}
							</span>
						</div>
						<ul className="space-y-2 mb-6 flex-grow">
							{plans[0].features.map((feature, index) => (
								<li key={index} className="flex items-center gap-2">
									<Check className="text-green-500" size={16} />
									<span className="text-sm">{feature}</span>
								</li>
							))}
						</ul>
						<Link
							href={plans[0].href}
							className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors text-center block mt-auto"
						>
							{plans[0].buttonText}
						</Link>
					</div>

					{/* Premium Plan */}
					<div className="border-2 border-blue-500 rounded-lg p-6 bg-white flex flex-col h-full">
						<h2 className="text-xl font-bold mb-4">{plans[1].name}</h2>
						<div className="flex items-center gap-2 mb-6">
							<span className="text-2xl font-bold">RM{plans[1].price}</span>
							<span className="text-gray-500 line-through text-sm">
								RM{plans[1].originalPrice}
							</span>
						</div>
						<p className="text-sm text-blue-600 mb-4 font-medium">
							{plans[1].basicFeatures}
						</p>
						<ul className="space-y-2 mb-6 flex-grow">
							{plans[1].features.map((feature, index) => {
								const isPremiumFeature = index >= 5; // Features after basic 7
								return (
									<li key={index} className="flex items-center gap-2">
										<Check className="text-blue-500" size={16} />
										<span
											className={`text-sm ${isPremiumFeature ? "font-bold" : ""}`}
										>
											{feature}
										</span>
									</li>
								);
							})}
						</ul>
						<Link
							href={plans[1].href}
							className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-center block mt-auto"
						>
							{plans[1].buttonText}
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

export default PricingPage;
