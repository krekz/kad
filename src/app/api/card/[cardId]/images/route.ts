import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureOwnershipAndPremium } from "@/lib/utils/server-only/card-authorization";
import {
	makeCardImageKey,
	R2_BUCKET,
	r2Client,
} from "@/lib/utils/server-only/r2";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import { imageFileSchema } from "@/lib/zod/card-design";

const MAX_IMAGES = 5;

export async function GET(
	_req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

		const own = await ensureOwnershipAndPremium(cardId, session.user.id);
		if (!own.ok)
			return NextResponse.json({ error: own.message }, { status: own.status });

		const images = await prisma.cardImage.findMany({
			where: { cardId },
			orderBy: { createdAt: "asc" },
			select: { id: true, url: true, key: true },
		});
		return NextResponse.json({ images });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function POST(
	req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

		const own = await ensureOwnershipAndPremium(cardId, session.user.id);
		if (!own.ok)
			return NextResponse.json({ error: own.message }, { status: own.status });

		const form = await req.formData();
		const file = form.get("file");
		if (!(file instanceof File))
			return NextResponse.json({ error: "No file" }, { status: 400 });

		// Validate file with Zod
		const validationResult = imageFileSchema.safeParse(file);
		if (!validationResult.success) {
			const errors = validationResult.error.issues
				.map((err) => err.message)
				.join(", ");
			return NextResponse.json(
				{ error: `Validation failed: ${errors}` },
				{ status: 400 },
			);
		}

		const count = await prisma.cardImage.count({ where: { cardId } });
		if (count >= MAX_IMAGES)
			return NextResponse.json({ error: "Limit reached" }, { status: 400 });

		// Generate file extension from MIME type
		const getExtFromMime = (mimeType: string): ".jpg" | ".png" => {
			if (mimeType === "image/png") return ".png";
			return ".jpg"; // Default for jpeg/jpg
		};

		const key = makeCardImageKey(cardId);
		const ext = getExtFromMime(file.type);
		const objectKey = `${key}${ext}`;

		await r2Client.send(
			new PutObjectCommand({
				Bucket: R2_BUCKET,
				Key: objectKey,
				Body: Buffer.from(await file.arrayBuffer()),
				ContentType: file.type,
			}),
		);

		const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL; // e.g. https://cdn.example.com
		const url = publicBase
			? `${publicBase}/${R2_BUCKET}/${objectKey}`
			: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${objectKey}`;

		const created = await prisma.cardImage.create({
			data: { cardId, key: objectKey, url },
			select: { id: true, url: true, key: true },
		});

		return NextResponse.json({ image: created }, { status: 201 });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function DELETE(
	req: NextRequest,
	{ params }: { params: Promise<{ cardId: string }> },
) {
	try {
		const { cardId } = await params;
		const session = await getServerSession(true);
		if (!session?.user.id)
			return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
		const own = await ensureOwnershipAndPremium(cardId, session.user.id);
		if (!own.ok)
			return NextResponse.json({ error: own.message }, { status: own.status });

		const { searchParams } = new URL(req.url);
		const key = searchParams.get("key");
		if (!key)
			return NextResponse.json({ error: "Missing key" }, { status: 400 });

		const image = await prisma.cardImage.findFirst({ where: { cardId, key } });
		if (!image)
			return NextResponse.json({ error: "Not found" }, { status: 404 });

		await r2Client.send(
			new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: key }),
		);
		await prisma.cardImage.delete({ where: { id: image.id } });

		return NextResponse.json({ ok: true });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
