import "server-only";
import { S3Client } from "@aws-sdk/client-s3";

export const r2Client = new S3Client({
	region: process.env.R2_REGION || "auto",
	endpoint: process.env.R2_ENDPOINT, // e.g. https://<accountid>.r2.cloudflarestorage.com
	credentials: {
		accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
		secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
	},
	forcePathStyle: true,
});

export const R2_BUCKET = process.env.NEXT_PUBLIC_R2_BUCKET as string;

export function makeCardImageKey(cardId: string) {
	// place images under cards/<cardId>/<timestamp>-<rand>.jpg
	const rand = Math.random().toString(36).slice(2, 8);
	return `cards/${cardId}/${Date.now()}-${rand}`;
}

export function makeQrCodeKey(cardId: string) {
	// store QR code at a stable path to overwrite on updates
	return `cards/${cardId}/qr`;
}

export function makeDesignKey(designId: string, slot: string) {
	// Store design assets under designs/<designId>/<slot>
	// slot examples: background-front, content-background, corner-tl, corner-tr, corner-bl, corner-br
	return `designs/${designId}/${slot}`;
}

export function makeSongKey(filename: string) {
	// Store songs under songs/<filename>
	return `songs/${filename}`;
}
