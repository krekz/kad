import { notFound } from "next/navigation";
import CardPreviewHydrator from "@/components/card/CardPreviewHydrator";
import { cardDetails } from "@/lib/constants/global";
import { prisma } from "@/lib/prisma";
import { slugToSearchName } from "@/lib/utils/slug";

export default async function DemoCardPage({
	params,
}: {
	params: Promise<{ name: string }>;
}) {
	const { name } = await params;

	// Convert URL slug back to searchable name
	const searchName = slugToSearchName(name);

	// Find design by name (case-insensitive, handles spaces)
	const design = await prisma.cardDesign.findFirst({
		where: {
			name: {
				contains: searchName,
				mode: "insensitive",
			},
		},
	});

	if (!design) notFound();
	if (!cardDetails) notFound();

	// Create demo card details with proper structure
	const demoCardDetails = {
		...cardDetails,
		cardDesign: design,
	};

	return (
		<CardPreviewHydrator
			cardDetails={demoCardDetails}
			cardId={`demo-${design.id}`}
		/>
	);
}
