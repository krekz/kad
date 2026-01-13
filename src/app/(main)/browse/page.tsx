import type { Metadata } from "next";
import BrowseClient from "@/components/browse/BrowseClient";

export const metadata: Metadata = {
	title: "Browse",
	description:
		"Discover beautiful and elegant invitation designs. Browse through our collection of premium templates perfect for your special day.",
};

export default function BrowsePage() {
	return <BrowseClient />;
}
