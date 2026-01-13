import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureOwnershipAndPremium } from "@/lib/utils/server-only/card-authorization";
import { getServerSession } from "@/lib/utils/server-only/server-auth";

function csvEscape(value: string | number | null | undefined): string {
	if (value === null || value === undefined) return "";
	const str = String(value);
	if (/[",\n]/.test(str)) {
		return `"${str.replace(/"/g, '""')}"`;
	}
	return str;
}

export async function GET(
	_req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return new NextResponse("Unauthorized", { status: 401 });

		const own = await ensureOwnershipAndPremium(cardId, session.user.id);
		if (!own.ok) return new NextResponse(own.message, { status: own.status });

		const rsvps = await prisma.rsvp.findMany({
			where: { cardId },
			orderBy: { createdAt: "desc" },
			select: {
				nama: true,
				status: true,
				bilangan: true,
				createdAt: true,
			},
		});

		if (!rsvps.length)
			return new NextResponse("No RSVPs found", { status: 404 });

		const header = ["Nama", "Status", "Bilangan", "Dihantar"];

		const rows = rsvps.map((r) =>
			[
				csvEscape(r.nama),
				csvEscape(r.status === "hadir" ? "Hadir" : "Tidak Hadir"),
				csvEscape(r.bilangan),
				csvEscape(r.createdAt.toISOString()),
			].join(","),
		);

		const csv = [header.join(","), ...rows].join("\n");

		return new NextResponse(csv, {
			status: 200,
			headers: {
				"Content-Type": "text/csv; charset=utf-8",
				"Content-Disposition": `attachment; filename="rsvp-${own.card.id}.csv"`,
				"Cache-Control": "no-store",
			},
		});
	} catch (e) {
		console.error(e);
		return new NextResponse("Failed", { status: 500 });
	}
}
