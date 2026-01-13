import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
	try {
		const designs = await prisma.cardDesign.findMany({
			select: {
				id: true,
				name: true,
				category: true,
				tags: true,
				style: true,
				thumbnailUrl: true,
				createdAt: true,
				_count: {
					select: {
						cards: true,
					},
				},
			},
			orderBy: {
				createdAt: "desc",
			},
		});

		return NextResponse.json({ designs });
	} catch (error) {
		console.error("Failed to fetch designs:", error);
		return NextResponse.json(
			{ error: "Failed to fetch designs" },
			{ status: 500 },
		);
	}
}
