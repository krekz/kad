import { Suspense } from "react";
import FeaturedDesigns from "@/components/homepage/FeaturedDesigns";
import FeaturedDesignsLoading from "@/components/homepage/FeaturedDesignsLoading";
import { FeaturesSection } from "@/components/homepage/FeaturesSection";
import { Hero } from "@/components/homepage/Hero";
import { StepsSection } from "@/components/homepage/StepsSection";
import LoginButton from "./LoginButton";

export default async function Home() {
	return (
		<div className="min-h-screen bg-base-100">
			{/* Hero Section */}
			<LoginButton />
			<Hero />

			{/* Featured Designs Section */}
			<Suspense fallback={<FeaturedDesignsLoading />}>
				<FeaturedDesigns />
			</Suspense>

			{/* Features Section */}
			<FeaturesSection />

			{/* Steps Section */}
			<StepsSection />

			{/* Footer */}
			<footer className="footer footer-center p-10 bg-base-200 text-base-content rounded">
				<div>
					<p className="font-bold">Kad Jemputan Kahwin Digital</p>
					<p>Copyright © 2024 - All rights reserved</p>
				</div>
			</footer>
		</div>
	);
}
