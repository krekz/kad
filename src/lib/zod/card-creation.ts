import * as z from "zod";
import { fontPrimaryLists, fontSecondaryLists } from "../constants/fonts";
import {
	capitalizeEverySpace,
	capitalizeEveryWords,
} from "../utils/global-util";

const programSchema = z.object({
	masa: z.string().min(1, "Masa diperlukan"),
	acara: z
		.string()
		.min(1, "Acara diperlukan")
		.max(20, "Maksima 20 huruf")
		.transform((value) => capitalizeEverySpace(value)),
});

const hubungiSchema = z.object({
	nama: z
		.string()
		.min(1, "Nama hubungi diperlukan")
		.max(20, "Maksima 20 huruf")
		.transform((value) => capitalizeEverySpace(value)),
	nombor: z
		.string()
		.min(1, "Nombor hubungi diperlukan")
		.refine((value) => /^01\d{7,9}$/.test(value), {
			message: "Nombor mesti bermula dengan '01' dan mempunyai 9-11 digit",
		}),
});

const fontPrimarySchema = z.object({
	font: z
		.string()
		.min(1, "Main font diperlukan")
		.refine((value) => fontPrimaryLists.some((f) => f.id === value), {
			message: "Main font tidak sah",
		}),
	warna: z.string().min(1, "Warna main font diperlukan"),
});

const fontSecondarySchema = z.object({
	font: z
		.string()
		.min(1, "Secondary font diperlukan")
		.refine((value) => fontSecondaryLists.some((f) => f.id === value), {
			message: "Secondary font tidak sah",
		}),
	warna: z.string().min(1, "Warna secondary font diperlukan"),
});

const cardCreationSchema = z.object({
	pakej: z.string().min(1, "Pakej diperlukan").default("basic"), // basic or premium only
	// Optional new field to link to uploaded CardDesign assets
	cardDesignId: z.string().optional().nullable(),
	// Maklumat Pengantin
	// bahagian lelaki
	namaPengantinLelaki: z
		.string()
		.min(1, "Nama pengantin lelaki diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	namaIbuLelaki: z
		.string()
		.min(1, "Nama ibu lelaki diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	namaAyahLelaki: z
		.string()
		.min(1, "Nama ayah lelaki diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	// bahagian perempuan
	namaPengantinPerempuan: z
		.string()
		.min(1, "Nama pengantin perempuan diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	namaIbuPerempuan: z
		.string()
		.min(1, "Nama ibu perempuan diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	namaAyahPerempuan: z
		.string()
		.min(1, "Nama ayah perempuan diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	namaComboPasangan: z
		.string()
		.min(1, "Nama combo pasangan diperlukan")
		.transform((value) => {
			const parts = value
				.split("&")
				.map(
					(part) =>
						part.trim().charAt(0).toUpperCase() +
						part.trim().slice(1).toLowerCase(),
				);
			return `${parts[0]} & ${parts[1] || ""}`.trim();
		})
		.refine((value) => /^[A-Za-z]+\s*&\s*[A-Za-z]+$/.test(value), {
			message: "Format: 'Nama & Nama' diperlukan",
		}),
	// Maklumat Majlis
	tarikh: z
		.date({
			message: "Tarikh diperlukan",
		})
		.refine(
			(date) => {
				const today = new Date();
				today.setHours(0, 0, 0, 0);
				return date >= today;
			},
			{
				message: "Tarikh tidak boleh pada masa lalu",
			},
		),
	alamatLokasi: z.string().min(1, "Alamat lokasi diperlukan"),
	lokasi: z
		.string()
		.min(1, "Lokasi diperlukan")
		.transform((value) => capitalizeEverySpace(value)),
	masa: z.string().min(1, "Masa diperlukan"),
	linkGmap: z
		.string()
		.refine((url) => url === "" || url.toLowerCase().includes("google"), {
			message: "URL mesti dari Google Maps",
		})
		.optional()
		.nullable(),
	// Atur Cara
	aturCara: z
		.array(programSchema)
		.min(1, "Sekurang-kurangnya satu atur cara diperlukan")
		.max(10, "Maksimum 10 atur cara"),

	// Sumbangan section
	namaBank: z
		.string()
		.min(1, "Nama bank diperlukan")
		.transform((value) => capitalizeEveryWords(value)),
	namaPenerimaAkaun: z
		.string()
		.min(1, "Nama penerima akaun diperlukan")
		.transform((value) => capitalizeEveryWords(value)),
	noAkaunBank: z
		.string()
		.min(1, "No akaun bank diperlukan")
		.refine((value) => /^\d+$/.test(value), {
			message: "No akaun bank mesti terdiri sekurang-kurangnya 10 digit",
		}),
	// Hubungi
	hubungi: z
		.array(hubungiSchema)
		.min(1, "Sekurang-kurangnya satu hubungi diperlukan")
		.max(2, "Maksimum dua hubungi dibenarkan"),
	// others field
	ucapanAluan: z.string().min(1, "Ucapan aluan diperlukan"),
	doa: z.string().min(1, "Doa diperlukan"),
	rsvp: z.boolean(),
	songId: z
		.string()
		.optional()
		.nullable()
		.transform((value) => {
			// Convert "none" to null for database storage
			return value === "none" ? null : value;
		}),
	fontUtama: fontPrimarySchema,
	fontSekunder: fontSecondarySchema,
	warnaCountdown: z
		.string()
		.min(1, "Warna countdown diperlukan")
		.default("#000000"),
});

// Schema for creating new cards (includes all fields)
type CardCreationSchema = z.infer<typeof cardCreationSchema>;

// Schema for updating existing cards (same shape; uploads handled via APIs)
const cardUpdateSchema = cardCreationSchema;
type CardUpdateSchema = z.infer<typeof cardUpdateSchema>;

type Program = z.infer<typeof programSchema>;

export {
	type CardCreationSchema,
	type CardUpdateSchema,
	type Program,
	cardCreationSchema,
	cardUpdateSchema,
};
