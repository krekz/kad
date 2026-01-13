import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isEventLocked } from "@/lib/utils/server-only/cardRules";
import { PrismaClient } from "../../../../../../../prisma/generated/prisma";

const prisma = new PrismaClient();

// RSVP validation schema
const rsvpSchema = z.object({
	nama: z
		.string()
		.min(2, "Nama mestilah sekurang-kurangnya 2 aksara")
		.max(100, "Nama tidak boleh melebihi 100 aksara")
		.trim(),
	bilangan: z
		.number()
		.min(1, "Bilangan tetamu mestilah sekurang-kurangnya 1")
		.max(10, "Bilangan tetamu tidak boleh melebihi 10"),
	status: z.enum(["hadir", "tidak_hadir"]),
	cardId: z.string().min(1, "Card ID diperlukan"),
});

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Validate the request body
		const validatedData = rsvpSchema.parse(body);

		// Check if card exists
		const card = await prisma.card.findUnique({
			where: { id: validatedData.cardId },
		});

		if (!card) {
			return NextResponse.json(
				{ error: "Kad jemputan tidak dijumpai" },
				{ status: 404 },
			);
		}

		// Block submissions after event date (expired)
		if (isEventLocked(card.tarikh)) {
			return NextResponse.json(
				{ error: "Acara telah berakhir. RSVP tidak lagi dibenarkan." },
				{ status: 423 },
			);
		}

		// Enforce server-side gating: RSVP must be enabled and plan must be premium
		if (!card.rsvp) {
			return NextResponse.json(
				{ error: "RSVP tidak diaktifkan untuk kad ini" },
				{ status: 403 },
			);
		}

		if (card.pakej !== "premium") {
			return NextResponse.json(
				{ error: "Fungsi RSVP hanya tersedia untuk pelan Premium" },
				{ status: 403 },
			);
		}

		// Always create new RSVP (allow duplicate names for the same card)
		const newRsvp = await prisma.rsvp.create({
			data: {
				nama: validatedData.nama,
				bilangan: validatedData.bilangan,
				status: validatedData.status,
				cardId: validatedData.cardId,
			},
		});

		return NextResponse.json({
			success: true,
			message: "RSVP anda telah dihantar berjaya!",
			data: newRsvp,
		});
	} catch (error) {
		console.error("RSVP submission error:", error);

		if (error instanceof z.ZodError) {
			const fieldErrors: Record<string, string[]> = {};
			for (const err of error.issues) {
				const field = err.path.join(".");
				if (!fieldErrors[field]) {
					fieldErrors[field] = [];
				}
				fieldErrors[field].push(err.message);
			}

			return NextResponse.json(
				{
					error: "Terdapat ralat dalam borang. Sila semak semula.",
					fieldErrors,
				},
				{ status: 400 },
			);
		}

		return NextResponse.json(
			{ error: "Ralat dalaman pelayan. Sila cuba lagi." },
			{ status: 500 },
		);
	}
}

// GET endpoint to fetch RSVPs for a card
export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const cardId = searchParams.get("cardId");

		if (!cardId) {
			return NextResponse.json(
				{ error: "Card ID diperlukan" },
				{ status: 400 },
			);
		}

		const rsvps = await prisma.rsvp.findMany({
			where: { cardId },
			orderBy: { createdAt: "desc" },
		});

		const summary = {
			total: rsvps.length,
			hadir: rsvps.filter((rsvp) => rsvp.status === "hadir").length,
			tidak_hadir: rsvps.filter((rsvp) => rsvp.status === "tidak_hadir").length,
			totalGuests: rsvps
				.filter((rsvp) => rsvp.status === "hadir")
				.reduce((sum, rsvp) => sum + rsvp.bilangan, 0),
		};

		return NextResponse.json({
			success: true,
			data: { rsvps, summary },
		});
	} catch (error) {
		console.error("Error fetching RSVPs:", error);
		return NextResponse.json(
			{ error: "Ralat mengambil data RSVP" },
			{ status: 500 },
		);
	}
}
