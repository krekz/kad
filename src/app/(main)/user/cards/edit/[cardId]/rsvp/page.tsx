import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import type { RsvpEntry } from "@/components/card/RsvpTableClient";
import { RsvpTableClient } from "@/components/card/RsvpTableClient";
import { RsvpToggle } from "@/components/card/rsvp-toggle";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { prisma } from "@/lib/prisma";
import { isEventLocked } from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import { ExportButton } from "./ExportButton";

const getRsvpData = cache(async (cardId: string, userId: string) => {
	if (!cardId || !userId) return null;

	const [card, rsvps] = await Promise.all([
		prisma.card.findFirst({
			where: { id: cardId, userId: userId },
			select: {
				id: true,
				namaComboPasangan: true,
				pakej: true,
				rsvp: true,
				tarikh: true,
			},
		}),
		prisma.rsvp.findMany({
			where: { cardId },
			orderBy: { createdAt: "desc" },
		}),
	]);

	return { card, rsvps };
});

type Props = {
	params: Promise<{ cardId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { cardId } = await params;
	const session = await getServerSession();

	if (!session) {
		return {
			title: "RSVP",
		};
	}

	const data = await getRsvpData(cardId, session.user.id);

	if (!data?.card) {
		return {
			title: "RSVP Not Found",
		};
	}

	return {
		title: `RSVP - ${data.card.namaComboPasangan}`,
		description: `Manage RSVP for ${data.card.namaComboPasangan} invitation`,
	};
}

export default async function RSVPpage(props: Props) {
	const { cardId } = await props.params;
	const session = await getServerSession();
	if (!session) notFound();

	const data = await getRsvpData(cardId, session.user.id);

	// If card not found or not owned by user, 404
	if (!data?.card) notFound();

	const { card, rsvps } = data;

	// Gate: Only premium cards can view RSVP page contents
	if (card.pakej !== "premium") {
		return (
			<div className="max-w-2xl mx-auto p-6 rounded-xl border bg-card">
				<h2 className="text-xl font-semibold">
					RSVP tersedia untuk pelan Premium
				</h2>
				<p className="mt-2 text-sm text-muted-foreground">
					Naik taraf ke pelan Premium untuk melihat dan mengurus RSVP tetamu
					anda.
				</p>
			</div>
		);
	}

	const rsvpsForClient: RsvpEntry[] = rsvps.map((r) => ({
		id: r.id,
		nama: r.nama,
		status: r.status as "hadir" | "tidak_hadir",
		bilangan: r.bilangan,
		createdAt: r.createdAt.toISOString(),
	}));

	return (
		<div className="max-w-4xl mx-auto p-4 space-y-6">
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink asChild>
							<Link href={`/user/cards/edit/${card.id}`}>
								{card.namaComboPasangan}
							</Link>
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>RSVP</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
			<div className="space-y-1">
				<div className="flex items-center justify-between gap-3">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight">RSVP</h1>
						<p className="text-sm text-muted-foreground">
							{card ? card.namaComboPasangan : "Kad"}
						</p>
					</div>
					<div className="flex items-center gap-3">
						<RsvpToggle
							cardId={card.id}
							initialEnabled={card.rsvp}
							initialLocked={isEventLocked(card.tarikh)}
						/>
						<ExportButton
							cardId={card.id}
							coupleName={card.namaComboPasangan}
						/>
					</div>
				</div>
			</div>

			<RsvpTableClient
				cardId={card.id}
				initialRsvps={rsvpsForClient}
				locked={isEventLocked(card.tarikh)}
			/>
		</div>
	);
}
