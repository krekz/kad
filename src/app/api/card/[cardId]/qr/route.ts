import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureOwnership } from "@/lib/utils/server-only/card-authorization";
import { makeQrCodeKey, R2_BUCKET, r2Client } from "@/lib/utils/server-only/r2";
import { getServerSession } from "@/lib/utils/server-only/server-auth";
import { imageFileSchema } from "@/lib/zod/card-design";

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

		const key = own.card.qrCode || null;
		if (!key) return NextResponse.json({ qr: null });

		const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
		const url = publicBase
			? `${publicBase}/${R2_BUCKET}/${key}`
			: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${key}`;

		return NextResponse.json({ qr: { key, url } });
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

		const own = await ensureOwnership(cardId, session.user.id);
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

		// If existing QR, delete it from bucket first
		if (own.card.qrCode) {
			await r2Client.send(
				new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: own.card.qrCode }),
			);
		}

		// Generate file extension from MIME type
		const getExtFromMime = (mimeType: string): ".jpg" | ".png" => {
			if (mimeType === "image/png") return ".png";
			return ".jpg"; // Default for jpeg/jpg
		};

		const baseKey = makeQrCodeKey(cardId);
		const ext = getExtFromMime(file.type);
		const objectKey = `${baseKey}${ext}`;

		await r2Client.send(
			new PutObjectCommand({
				Bucket: R2_BUCKET,
				Key: objectKey,
				Body: Buffer.from(await file.arrayBuffer()),
				ContentType: file.type,
			}),
		);

		// Store object key in DB (we compute URL on read)
		await prisma.card.update({
			where: { id: cardId },
			data: { qrCode: objectKey },
		});

		const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
		const url = publicBase
			? `${publicBase}/${R2_BUCKET}/${objectKey}`
			: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${objectKey}`;

		return NextResponse.json({ qr: { key: objectKey, url } }, { status: 201 });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function DELETE(
	_: NextRequest,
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

		if (own.card.qrCode) {
			await r2Client.send(
				new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: own.card.qrCode }),
			);
		}
		await prisma.card.update({ where: { id: cardId }, data: { qrCode: null } });

		return NextResponse.json({ ok: true });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
