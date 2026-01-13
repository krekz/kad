import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CardForm from "@/components/card/card-form/CardForm";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

export const metadata: Metadata = {
	title: "Choose Card Design",
	description: "Choose a card design for your invitation",
};

async function BrowseCardDetailPage() {
	const session = await getServerSession();
	if (!session) notFound();

	return <CardForm />;
}

export default BrowseCardDetailPage;
