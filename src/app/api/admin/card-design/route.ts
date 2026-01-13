import { PutObjectCommand } from "@aws-sdk/client-s3";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { makeDesignKey, R2_BUCKET, r2Client } from "@/lib/utils/server-only/r2";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";
import { cardDesignSchema } from "@/lib/zod/card-design";

type Slot =
	| "thumbnail"
	| "backgroundFront"
	| "contentBackground"
	| "cornerTopLeft"
	| "cornerTopRight"
	| "cornerBottomLeft"
	| "cornerBottomRight";

const SlotToKey: Record<Slot, string> = {
	thumbnail: "thumbnail",
	backgroundFront: "background-front",
	contentBackground: "content-background",
	cornerTopLeft: "corner-tl",
	cornerTopRight: "corner-tr",
	cornerBottomLeft: "corner-bl",
	cornerBottomRight: "corner-br",
};

export async function GET() {
	try {
		const designs = await prisma.cardDesign.findMany({
			select: {
				id: true,
				name: true,
				thumbnailUrl: true,
				createdAt: true,
				backgroundFrontUrl: true,
				contentBackgroundUrl: true,
				cornerTopLeftUrl: true,
				cornerTopRightUrl: true,
				cornerBottomLeftUrl: true,
				cornerBottomRightUrl: true,
			},
			orderBy: { createdAt: "desc" },
		});
		return NextResponse.json({ designs }, { status: 200 });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	try {
		const user = await getServerSession(true);
		if (!user)
			return NextResponse.json(
				{ error: "You are not logged in" },
				{ status: 401 },
			);

		const isAdmin = await adminCheck("design", ["create"], user.user.id);

		if (!isAdmin) {
			return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
		}
		const form = await req.formData();

		// Extract form data
		const formData = {
			name: form.get("name") as string,
			category: form.get("category") as string,
			tags: form.get("tags") as string,
			style: form.get("style") as string,
			thumbnail: form.get("thumbnail") as File,
			backgroundFront: form.get("backgroundFront") as File,
			contentBackground: form.get("contentBackground") as File,
			cornerTopLeft: form.get("cornerTopLeft") as File | null,
			cornerTopRight: form.get("cornerTopRight") as File | null,
			cornerBottomLeft: form.get("cornerBottomLeft") as File | null,
			cornerBottomRight: form.get("cornerBottomRight") as File | null,
		};

		// Convert null to undefined for optional fields
		const validationData = {
			...formData,
			cornerTopLeft: formData.cornerTopLeft || undefined,
			cornerTopRight: formData.cornerTopRight || undefined,
			cornerBottomLeft: formData.cornerBottomLeft || undefined,
			cornerBottomRight: formData.cornerBottomRight || undefined,
		};

		// Validate with Zod
		const validationResult = cardDesignSchema.safeParse(validationData);
		if (!validationResult.success) {
			const errors = validationResult.error.issues
				.map((err) => `${err.path.join(".")}: ${err.message}`)
				.join(", ");
			return NextResponse.json(
				{ error: `Validation failed: ${errors}` },
				{ status: 400 },
			);
		}

		const validatedData = validationResult.data;
		const files: Partial<Record<Slot, File>> = {
			thumbnail: validatedData.thumbnail,
			backgroundFront: validatedData.backgroundFront,
			contentBackground: validatedData.contentBackground,
		};

		// Add optional corner files
		if (validatedData.cornerTopLeft)
			files.cornerTopLeft = validatedData.cornerTopLeft;
		if (validatedData.cornerTopRight)
			files.cornerTopRight = validatedData.cornerTopRight;
		if (validatedData.cornerBottomLeft)
			files.cornerBottomLeft = validatedData.cornerBottomLeft;
		if (validatedData.cornerBottomRight)
			files.cornerBottomRight = validatedData.cornerBottomRight;

		// Generate file extensions from MIME types
		const getExtFromMime = (mimeType: string): ".jpg" | ".png" => {
			if (mimeType === "image/png") return ".png";
			return ".jpg"; // Default for jpeg/jpg
		};

		const extMap: Partial<Record<Slot, ".jpg" | ".png">> = {};
		for (const [slot, file] of Object.entries(files) as [Slot, File][]) {
			if (file) {
				extMap[slot] = getExtFromMime(file.type);
			}
		}

		// Auto-generate design ID
		const designId =
			globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);

		// Upload present slots
		const urlMap: Partial<Record<Slot, string>> = {};
		const keyMap: Partial<Record<Slot, string>> = {};

		for (const [slot, file] of Object.entries(files) as [Slot, File][]) {
			if (!file) continue;
			const ext = extMap[slot];
			if (!ext) {
				return NextResponse.json(
					{ error: `Missing extension for ${slot}` },
					{ status: 500 },
				);
			}
			const objectKey = `${makeDesignKey(designId, SlotToKey[slot])}${ext}`;
			await r2Client.send(
				new PutObjectCommand({
					Bucket: R2_BUCKET,
					Key: objectKey,
					Body: Buffer.from(await file.arrayBuffer()),
					ContentType: file.type,
				}),
			);
			const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
			const url = publicBase
				? `${publicBase}/${R2_BUCKET}/${objectKey}`
				: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${objectKey}`;
			urlMap[slot] = url;
			keyMap[slot] = objectKey;
		}

		if (
			!urlMap.thumbnail ||
			!urlMap.backgroundFront ||
			!urlMap.contentBackground
		) {
			return NextResponse.json(
				{ error: "Missing required assets after upload" },
				{ status: 500 },
			);
		}

		const created = await prisma.cardDesign.create({
			data: {
				id: designId,
				name: validatedData.name,
				thumbnailUrl: urlMap.thumbnail,
				thumbnailKey: keyMap.thumbnail!,
				backgroundFrontUrl: urlMap.backgroundFront,
				backgroundFrontKey: keyMap.backgroundFront!,
				contentBackgroundUrl: urlMap.contentBackground,
				contentBackgroundKey: keyMap.contentBackground!,
				cornerTopLeftUrl: urlMap.cornerTopLeft,
				cornerTopLeftKey: keyMap.cornerTopLeft,
				cornerTopRightUrl: urlMap.cornerTopRight,
				cornerTopRightKey: keyMap.cornerTopRight,
				cornerBottomLeftUrl: urlMap.cornerBottomLeft,
				cornerBottomLeftKey: keyMap.cornerBottomLeft,
				cornerBottomRightUrl: urlMap.cornerBottomRight,
				cornerBottomRightKey: keyMap.cornerBottomRight,
			},
			select: {
				id: true,
				name: true,
				backgroundFrontUrl: true,
				contentBackgroundUrl: true,
				cornerTopLeftUrl: true,
				cornerTopRightUrl: true,
				cornerBottomLeftUrl: true,
				cornerBottomRightUrl: true,
			},
		});

		// Note: cardId linking removed - ID is auto-generated

		return NextResponse.json({ design: created }, { status: 201 });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
