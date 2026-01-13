import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { R2_BUCKET, r2Client } from "@/lib/utils/server-only/r2";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";

interface RouteParams {
	params: Promise<{ id: string }>;
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
	try {
		const user = await getServerSession(true);
		if (!user)
			return NextResponse.json(
				{ error: "You are not logged in" },
				{ status: 401 },
			);

		const isAdmin = await adminCheck("song", ["delete"], user.user.id);

		if (!isAdmin) {
			return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
		}

		const { id } = await params;

		// Find the song first
		const song = await prisma.song.findUnique({
			where: { id },
		});

		if (!song) {
			return NextResponse.json({ error: "Song not found" }, { status: 404 });
		}

		// Check if song is being used by any cards
		const cardsUsingThisSong = await prisma.card.count({
			where: { songId: id },
		});

		if (cardsUsingThisSong > 0) {
			return NextResponse.json(
				{
					error: `Cannot delete song. It is being used by ${cardsUsingThisSong} card(s)`,
				},
				{ status: 400 },
			);
		}

		// Delete from R2 if it has a key (skip for "tiada" song which has no file)
		if (song.key && song.key !== "tiada") {
			try {
				await r2Client.send(
					new DeleteObjectCommand({
						Bucket: R2_BUCKET,
						Key: song.key,
					}),
				);
			} catch (r2Error) {
				console.error("Error deleting from R2:", r2Error);
				// Continue with database deletion even if R2 deletion fails
			}
		}

		// Delete from database
		await prisma.song.delete({
			where: { id },
		});

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Error deleting song:", error);
		return NextResponse.json(
			{ error: "Failed to delete song" },
			{ status: 500 },
		);
	}
}
