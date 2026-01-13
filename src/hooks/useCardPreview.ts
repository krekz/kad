import { useFormContext } from "react-hook-form";
import { setCurrentFont } from "@/lib/utils/fonts";
import { formatComboPasangan, formatTime } from "@/lib/utils/global-util";
import type { CardCreationSchema } from "@/lib/zod/card-creation";

export function useCardPreview() {
	const form = useFormContext<CardCreationSchema>();
	const namaComboPasangan = formatComboPasangan(
		form.watch("namaComboPasangan"),
	);
	const tarikh = form.watch("tarikh");
	const design = form.watch("design");
	const cardDesignId = form.watch("cardDesignId");

	const lokasi = form.watch("lokasi");
	const masa = formatTime(form.watch("masa"));
	const fontUtama = setCurrentFont(
		form.watch("fontUtama.font") || "geist_sans",
	);
	const fontSekunder = setCurrentFont(
		form.watch("fontSekunder.font") || "geist_sans",
	);
	const warnaFontUtama = form.watch("fontUtama.warna");
	const warnaFontSekunder = form.watch("fontSekunder.warna");

	// Additional form fields for CardContent layout
	const namaAyahLelaki = form.watch("namaAyahLelaki");
	const namaIbuLelaki = form.watch("namaIbuLelaki");
	const namaAyahPerempuan = form.watch("namaAyahPerempuan");
	const namaIbuPerempuan = form.watch("namaIbuPerempuan");
	const ucapanAluan = form.watch("ucapanAluan");
	const namaPengantinLelaki = form.watch("namaPengantinLelaki");
	const namaPengantinPerempuan = form.watch("namaPengantinPerempuan");
	const alamatLokasi = form.watch("alamatLokasi");
	const aturCara = form.watch("aturCara");

	return {
		namaComboPasangan,
		lokasi,
		masa,
		fontUtama,
		fontSekunder,
		warnaFontUtama,
		warnaFontSekunder,
		// Additional fields
		namaAyahLelaki,
		namaIbuLelaki,
		namaAyahPerempuan,
		namaIbuPerempuan,
		ucapanAluan,
		namaPengantinLelaki,
		namaPengantinPerempuan,
		alamatLokasi,
		aturCara,
		tarikh,
		design,
		cardDesignId,
	};
}
