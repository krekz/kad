import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ensureOwnership } from "@/lib/utils/server-only/card-authorization";
import { isEventLocked } from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

// DELETE /api/card/[cardId]/rsvp/entries
// Body: { ids: string[] } to delete selected, or { all: true } to delete all
export async function DELETE(
	req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const own = await ensureOwnership(cardId, session.user.id);
		if (!own.ok) {
			return NextResponse.json({ error: own.message }, { status: own.status });
		}

		// Disallow modifications after event has started (locked)
		if (isEventLocked(own.card.tarikh)) {
			return NextResponse.json({ error: "Event locked" }, { status: 423 });
		}

		// Only premium cards can manage RSVPs
		if (own.card.pakej !== "premium") {
			return NextResponse.json({ error: "Premium required" }, { status: 403 });
		}

		const deleteSchema = z.union([
			z.object({ all: z.literal(true) }),
			z.object({ ids: z.array(z.string()).min(1) }),
		]);

		const parsed = deleteSchema.safeParse(await req.json().catch(() => ({})));
		if (!parsed.success) {
			return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
		}

		if ("all" in parsed.data) {
			const result = await prisma.rsvp.deleteMany({ where: { cardId } });
			return NextResponse.json({ success: true, deleted: result.count });
		}

		// Guard: limit deletions to the card scope
		const result = await prisma.rsvp.deleteMany({
			where: {
				cardId,
				id: { in: parsed.data.ids },
			},
		});

		return NextResponse.json({ success: true, deleted: result.count });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
