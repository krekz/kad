import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { makeDesignKey, R2_BUCKET, r2Client } from "@/lib/utils/server-only/r2";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";
import { cardDesignUpdateSchema } from "@/lib/zod/card-design";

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

type UpdatableFields = {
	name?: string | null;
	category?: string;
	tags?: string;
	style?: string;
	thumbnailUrl?: string;
	thumbnailKey?: string;
	backgroundFrontUrl?: string;
	backgroundFrontKey?: string;
	contentBackgroundUrl?: string;
	contentBackgroundKey?: string;
	cornerTopLeftUrl?: string | null;
	cornerTopLeftKey?: string | null;
	cornerTopRightUrl?: string | null;
	cornerTopRightKey?: string | null;
	cornerBottomLeftUrl?: string | null;
	cornerBottomLeftKey?: string | null;
	cornerBottomRightUrl?: string | null;
	cornerBottomRightKey?: string | null;
};

export async function PATCH(
	req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const user = await getServerSession(true);
		if (!user)
			return NextResponse.json(
				{ error: "You are not logged in" },
				{ status: 401 },
			);

		const isAdmin = await adminCheck("design", ["update"], user.user.id);

		if (!isAdmin) {
			return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
		}

		const { id } = await params;
		const existing = await prisma.cardDesign.findUnique({ where: { id } });
		if (!existing)
			return NextResponse.json({ error: "Not found" }, { status: 404 });

		const ct = req.headers.get("content-type") || "";

		// JSON body update (name, category, tags, style)
		if (ct.startsWith("application/json")) {
			const body = await req.json();
			const validation = cardDesignUpdateSchema.safeParse(body);

			if (!validation.success) {
				console.error(validation.error.issues);
				return NextResponse.json(
					{ error: "Invalid data", details: validation.error.issues },
					{ status: 400 },
				);
			}

			const { name, category, tags, style } = validation.data;
			const updateData: {
				name?: string | null;
				category?: string;
				tags?: string;
				style?: string;
			} = {};

			if (name !== undefined) updateData.name = name;
			if (category !== undefined) updateData.category = category;
			if (tags !== undefined) updateData.tags = tags;
			if (style !== undefined) updateData.style = style;

			const updated = await prisma.cardDesign.update({
				where: { id },
				data: updateData,
				select: {
					id: true,
					name: true,
					category: true,
					tags: true,
					style: true,
				},
			});
			return NextResponse.json({ design: updated });
		}

		// Multipart form-data for asset replacement/removal and optional name
		if (ct.includes("multipart/form-data")) {
			const form = await req.formData();
			const name = form.get("name") as string | null;
			const category = form.get("category") as string | null;
			const tags = form.get("tags") as string | null;
			const style = form.get("style") as string | null;

			// Extract files directly
			const files: Partial<Record<Slot, File>> = {};
			const slots: Slot[] = [
				"thumbnail",
				"backgroundFront",
				"contentBackground",
				"cornerTopLeft",
				"cornerTopRight",
				"cornerBottomLeft",
				"cornerBottomRight",
			];

			for (const slot of slots) {
				const file = form.get(slot);
				if (file instanceof File) {
					// Basic validation
					if (file.size > 5 * 1024 * 1024) {
						return NextResponse.json(
							{ error: `${slot}: File too large (max 5MB)` },
							{ status: 400 },
						);
					}
					if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
						return NextResponse.json(
							{ error: `${slot}: Invalid file type (PNG/JPEG only)` },
							{ status: 400 },
						);
					}
					files[slot] = file;
				}
			}

			// Check for removal flags
			const removals: Slot[] = [];
			const cornerSlots: Slot[] = [
				"cornerTopLeft",
				"cornerTopRight",
				"cornerBottomLeft",
				"cornerBottomRight",
			];
			for (const slot of cornerSlots) {
				if (form.get(`remove_${slot}`) === "true") {
					removals.push(slot);
				}
			}

			const data: Partial<UpdatableFields> = {};

			// Helper: upload file to R2
			const uploadFile = async (
				slot: Slot,
				file: File,
				oldKey?: string | null,
			) => {
				// Delete old file if exists
				if (oldKey) {
					await r2Client.send(
						new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: oldKey }),
					);
				}

				// Generate new key with timestamp for cache busting
				const ext = file.type === "image/png" ? ".png" : ".jpg";
				const timestamp = Date.now();
				const objectKey = `${makeDesignKey(id, SlotToKey[slot])}-${timestamp}${ext}`;

				// Upload to R2
				await r2Client.send(
					new PutObjectCommand({
						Bucket: R2_BUCKET,
						Key: objectKey,
						Body: Buffer.from(await file.arrayBuffer()),
						ContentType: file.type,
					}),
				);

				// Generate public URL
				const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
				const url = publicBase
					? `${publicBase}/${R2_BUCKET}/${objectKey}`
					: `https://${process.env.R2_ENDPOINT?.replace(/^https?:\/\//, "")}/${R2_BUCKET}/${objectKey}`;

				return { url, key: objectKey };
			};

			// Upload files
			for (const [slot, file] of Object.entries(files) as [Slot, File][]) {
				const oldKey = existing[`${slot}Key` as keyof typeof existing] as
					| string
					| null;
				const { url, key } = await uploadFile(slot, file, oldKey);

				// Update data object with proper assignments
				if (slot === "thumbnail") {
					data.thumbnailUrl = url;
					data.thumbnailKey = key;
				} else if (slot === "backgroundFront") {
					data.backgroundFrontUrl = url;
					data.backgroundFrontKey = key;
				} else if (slot === "contentBackground") {
					data.contentBackgroundUrl = url;
					data.contentBackgroundKey = key;
				} else if (slot === "cornerTopLeft") {
					data.cornerTopLeftUrl = url;
					data.cornerTopLeftKey = key;
				} else if (slot === "cornerTopRight") {
					data.cornerTopRightUrl = url;
					data.cornerTopRightKey = key;
				} else if (slot === "cornerBottomLeft") {
					data.cornerBottomLeftUrl = url;
					data.cornerBottomLeftKey = key;
				} else if (slot === "cornerBottomRight") {
					data.cornerBottomRightUrl = url;
					data.cornerBottomRightKey = key;
				}
			}

			// Remove corner images
			for (const slot of removals) {
				const oldKey = existing[`${slot}Key` as keyof typeof existing] as
					| string
					| null;
				if (oldKey) {
					await r2Client.send(
						new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: oldKey }),
					);
				}

				// Set to null with proper assignments
				if (slot === "cornerTopLeft") {
					data.cornerTopLeftUrl = null;
					data.cornerTopLeftKey = null;
				} else if (slot === "cornerTopRight") {
					data.cornerTopRightUrl = null;
					data.cornerTopRightKey = null;
				} else if (slot === "cornerBottomLeft") {
					data.cornerBottomLeftUrl = null;
					data.cornerBottomLeftKey = null;
				} else if (slot === "cornerBottomRight") {
					data.cornerBottomRightUrl = null;
					data.cornerBottomRightKey = null;
				}
			}

			// Update fields if provided
			if (name !== null) data.name = name || null;
			if (category !== null) data.category = category;
			if (tags !== null) data.tags = tags;
			if (style !== null) data.style = style;

			const updated = await prisma.cardDesign.update({ where: { id }, data });
			return NextResponse.json({ design: updated });
		}

		return NextResponse.json(
			{ error: "Unsupported content-type" },
			{ status: 415 },
		);
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}

export async function DELETE(
	_req: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	try {
		const user = await getServerSession(true);
		if (!user)
			return NextResponse.json(
				{ error: "You are not logged in" },
				{ status: 401 },
			);

		const isAdmin = await adminCheck("design", ["delete"], user.user.id);

		if (!isAdmin) {
			return NextResponse.json({ error: "Forbidden access" }, { status: 403 });
		}

		const { id } = await params;
		const existing = await prisma.cardDesign.findUnique({ where: { id } });
		if (!existing)
			return NextResponse.json({ error: "Not found" }, { status: 404 });

		const keys = [
			existing.thumbnailKey || undefined,
			existing.backgroundFrontKey,
			existing.contentBackgroundKey,
			existing.cornerTopLeftKey || undefined,
			existing.cornerTopRightKey || undefined,
			existing.cornerBottomLeftKey || undefined,
			existing.cornerBottomRightKey || undefined,
		].filter(Boolean) as string[];

		for (const key of keys) {
			await r2Client.send(
				new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: key }),
			);
		}

		await prisma.cardDesign.delete({ where: { id } });

		return NextResponse.json({ success: true });
	} catch (e) {
		console.error(e);
		return NextResponse.json({ error: "Failed" }, { status: 500 });
	}
}
