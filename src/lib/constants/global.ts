import type { CardDetails } from "@/app/(preview)/preview/[cardId]/page";

const cardCreationConstants = {
	namaAyahLelaki: "NAMA AYAH (L)",
	namaIbuLelaki: "NAMA IBU (L)",
	namaAyahPerempuan: "NAMA AYAH (P)",
	namaIbuPerempuan: "NAMA IBU (P)",
	namaPengantinLelaki: "NAMA PENGANTIN LELAKI",
	namaPengantinPerempuan: "NAMA PENGANTIN PEREMPUAN",
	alamatLokasi: "ALAMAT LOKASI DIPERLUKAN",
	noAkaunBank: "01234567890",
	namaBank: "Bank Islam",
	namaPenerimaAkaun: "Ahmad Bin Abdullah",
	pakej: "basic" as "basic" | "premium",
	aturCara: [{ masa: "10.00AM", acara: "Ketibaan Pengantin" }],
	hubungi: [{ nama: "Pengurus", nombor: "01234567890" }],
	ucapanAluan:
		"Dengan segala hormatnya mempersilakan Tan Sri/Puan Sri/Dato' Seri/Datin Seri/Dato'/Datin/ Tuan/Puan/Encik/Cik ke majlis persandingan Putera dan Puteri kami",
	doa: "Semoga Allah merahmati setiap langkah mereka dalam kehidupan berumah tangga, menguatkan hubungan mereka dengan taqwa dan cinta yang suci",
	songId: null,
	rsvp: false,
};

// Songs are now managed in the database via the Song model
// This constant is deprecated and should not be used

const cardDetails: CardDetails = {
	song: {
		id: "demo-song-id",
		name: "demo-song-name",
		createdAt: new Date(),
		updatedAt: new Date(),
		url: "https://images.kadjemputan.com/kadjemputan/songs/wedding_song_1757048447127.mp3",
		key: "demo-song-key",
	},
	id: "demo-card",
	userId: "demo-user",
	pakej: "premium",
	cardDesignId: "demo-design-id",
	dateChangeCount: 0,
	qrCode: null,
	ucapanAluan:
		"Dengan segala hormatnya mempersilakan Tan Sri/Puan Sri/Dato' Seri/Datin Seri/Dato'/Datin/ Tuan/Puan/Encik/Cik ke majlis persandingan Putera dan Puteri kami",
	namaPengantinLelaki: "Syakeer Bin Zainuddin",
	namaPengantinPerempuan: "Firzanah Binti Ismail",
	namaComboPasangan: "Syakeer & Firzanah",
	namaIbuLelaki: "Aminah Binti Hassan",
	namaAyahLelaki: "Zainuddin Bin Ahmad Mustaffa",
	namaIbuPerempuan: "Fatimah Binti Nazri",
	namaAyahPerempuan: "Ismail Bin Abdul Basit",
	tarikh: new Date("2025-04-05"),
	alamatLokasi: "Dewan Serbaguna Taman Melati, Jalan Melati 1/2, Taman Melati",
	lokasi: "Dewan Luxury",
	masa: "11:00AM",
	linkGmap: "https://maps.google.com/maps?q=3.2094,101.7008",
	aturCara: [
		{
			id: "demo-aturcara-1",
			cardId: "demo-card",
			masa: "11:00 AM",
			acara: "Ketibaan Tetamu",
		},
		{
			id: "demo-aturcara-2",
			cardId: "demo-card",
			masa: "12:00 PM",
			acara: "Majlis Akad Nikah",
		},
		{
			id: "demo-aturcara-3",
			cardId: "demo-card",
			masa: "1:00 PM",
			acara: "Jamuan Makan",
		},
		{
			id: "demo-aturcara-4",
			cardId: "demo-card",
			masa: "3:00 PM",
			acara: "Sesi Bergambar",
		},
	],
	namaBank: "Bank Islam",
	noAkaunBank: "12345678901234",
	namaPenerimaAkaun: "Ahmad Bin Abdullah",
	hubungi: [
		{
			id: "demo-hubungi-1",
			cardId: "demo-card",
			nama: "Ahmad",
			nombor: "0123456789",
		},
		{
			id: "demo-hubungi-2",
			cardId: "demo-card",
			nama: "Aminah",
			nombor: "0198765432",
		},
	],
	doa: "Semoga Allah memberkati perkahwinan ini dan melimpahkan rahmat-Nya kepada pasangan pengantin.",
	rsvp: true,
	songId: null,
	fontUtama: "lovers_quarrel",
	fontSekunder: "playfair_display_sc",
	warnaFontUtama: "#000000",
	warnaFontSekunder: "#000000",
	cardDesign: null,
	images: [
		{
			id: "demo-image-1",
			cardId: "demo-card",
			url: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg",
			key: "demo-image-1.jpg",
			createdAt: new Date(),
		},
		{
			id: "demo-image-2",
			cardId: "demo-card",
			url: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg",
			key: "demo-image-2.jpg",
			createdAt: new Date(),
		},
		{
			id: "demo-image-3",
			cardId: "demo-card",
			url: "https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg",
			key: "demo-image-3.jpg",
			createdAt: new Date(),
		},
		{
			id: "demo-image-4",
			cardId: "demo-card",
			url: "https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg",
			key: "demo-image-4.jpg",
			createdAt: new Date(),
		},
		{
			id: "demo-image-5",
			cardId: "demo-card",
			url: "https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg",
			key: "demo-image-5.jpg",
			createdAt: new Date(),
		},
	],
};

export { cardDetails, cardCreationConstants };
