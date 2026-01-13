import { PutObjectCommand } from "@aws-sdk/client-s3";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { makeSongKey, R2_BUCKET, r2Client } from "@/lib/utils/server-only/r2";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";

const songUploadSchema = z.object({
	name: z.string().min(1, "Song name is required"),
});

export async function GET() {
	try {
		const songs = await prisma.song.findMany({
			orderBy: { createdAt: "desc" },
		});

		return NextResponse.json({ songs });
	} catch (error) {
		console.error("Error fetching songs:", error);
		return NextResponse.json(
			{ error: "Failed to fetch songs" },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const user = await getServerSession(true);
		if (!user)
			return NextResponse.json(
				{ error: "You are not logged in" },
				{ status: 401 },
			);

		const isAdmin = await adminCheck("song", ["create"], user.user.id);

		if (!isAdmin) {
			return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
		}

		const formData = await request.formData();
		const name = formData.get("name") as string;
		const file = formData.get("file") as File;

		if (!name || !file) {
			return NextResponse.json(
				{ error: "Name and file are required" },
				{ status: 400 },
			);
		}

		// Validate file type
		if (!file.type.startsWith("audio/")) {
			return NextResponse.json(
				{ error: "File must be an audio file" },
				{ status: 400 },
			);
		}

		// Validate name
		const validation = songUploadSchema.safeParse({ name });
		if (!validation.success) {
			return NextResponse.json(
				{ error: validation.error.message },
				{ status: 400 },
			);
		}

		// Generate unique filename
		const fileExtension = file.name.split(".").pop() || "mp3";
		const timestamp = Date.now();
		const filename = `${name.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${timestamp}.${fileExtension}`;
		const key = makeSongKey(filename);

		// Upload to R2
		const buffer = Buffer.from(await file.arrayBuffer());
		await r2Client.send(
			new PutObjectCommand({
				Bucket: R2_BUCKET,
				Key: key,
				Body: buffer,
				ContentType: file.type,
			}),
		);

		// Save to database
		const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
		const url = publicBase
			? `${publicBase}/${R2_BUCKET}/${key}`
			: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${key}`;
		const song = await prisma.song.create({
			data: {
				name,
				key,
				url,
			},
		});

		return NextResponse.json({ song });
	} catch (error) {
		console.error("Error uploading song:", error);
		return NextResponse.json(
			{ error: "Failed to upload song" },
			{ status: 500 },
		);
	}
}
