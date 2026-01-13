import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureOwnership } from "@/lib/utils/server-only/card-authorization";
import { isEventLocked } from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

export async function GET(
	_req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		const own = await ensureOwnership(cardId, session.user.id);
		if (!own.ok)
			return NextResponse.json({ error: own.message }, { status: own.status });
		const locked = isEventLocked(own.card.tarikh);
		return NextResponse.json({
			rsvp: locked ? false : own.card.rsvp,
			pakej: own.card.pakej,
			locked,
		});
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function PATCH(
	req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

		const own = await ensureOwnership(cardId, session.user.id);
		if (!own.ok)
			return NextResponse.json({ error: own.message }, { status: own.status });

		// Disallow toggling after event has started (locked)
		if (isEventLocked(own.card.tarikh)) {
			return NextResponse.json({ error: "Event locked" }, { status: 423 });
		}

		const body = await req.json().catch(() => ({}));
		const enabled =
			typeof body?.enabled === "boolean" ? body.enabled : undefined;
		if (enabled === undefined) {
			return NextResponse.json(
				{ error: "Missing enabled boolean" },
				{ status: 400 },
			);
		}

		// Basic plan cannot enable RSVP; always force false
		const nextValue = own.card.pakej === "premium" ? enabled : false;

		const updated = await prisma.card.update({
			where: { id: cardId, userId: session.user.id },
			data: { rsvp: nextValue },
			select: { rsvp: true },
		});

		return NextResponse.json({ rsvp: updated.rsvp });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
