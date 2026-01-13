import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
	canChangeDate,
	isEventLocked,
} from "@/lib/utils/server-only/cardRules";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

export async function GET(
	_req: Request,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id) {
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		}

		const card = await prisma.card.findFirst({
			where: { id: cardId, userId: session.user.id },
			select: { tarikh: true, dateChangeCount: true },
		});

		if (!card) {
			return NextResponse.json({ error: "Not found" }, { status: 404 });
		}

		const locked = isEventLocked(card.tarikh);
		const dateCheck = canChangeDate(
			card.tarikh,
			card.tarikh,
			card.dateChangeCount,
		); // same date -> no increment

		return NextResponse.json({
			locked,
			remainingDateChanges: Math.max(0, 3 - card.dateChangeCount),
			freezeWindow: false,
			allowedToChangeDateToday: dateCheck.allowed,
		});
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
