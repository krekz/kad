import type { NextFont } from "next/dist/compiled/@next/font";
import {
	Alex_Brush,
	Dancing_Script,
	Euphoria_Script,
	Geist,
	Great_Vibes,
	Inter,
	Lovers_Quarrel,
	Montserrat,
	Mr_Dafoe,
	Old_Standard_TT,
	Pinyon_Script,
	Playfair_Display,
	Playfair_Display_SC,
	Poppins,
	Rouge_Script,
	Ruthie,
	Tangerine,
} from "next/font/google";
import type {
	fontPrimaryLists,
	fontSecondaryLists,
} from "@/lib/constants/fonts";

// Pre-load all fonts with consistent configuration
// Each font must be initialized at the module scope
const geistSans = Geist({
	subsets: ["latin"],
	display: "swap",
});

const playfairDisplay = Playfair_Display({
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "500", "600", "700"],
});

const montserratFont = Montserrat({
	subsets: ["latin"],
	display: "swap",
});

const dancingScript = Dancing_Script({
	subsets: ["latin"],
	display: "swap",
});

const interFont = Inter({
	subsets: ["latin"],
	display: "swap",
});

const greatVibes = Great_Vibes({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const alexBrush = Alex_Brush({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const pinyonScript = Pinyon_Script({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const mrDafoe = Mr_Dafoe({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const loversQuarrel = Lovers_Quarrel({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const tangerine = Tangerine({
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "700"],
});

const ruthie = Ruthie({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const rougeScript = Rouge_Script({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const euphoriaScript = Euphoria_Script({
	subsets: ["latin"],
	display: "swap",
	weight: "400",
});

const oldStandardTT = Old_Standard_TT({
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "700"],
});

const poppins = Poppins({
	subsets: ["latin"],
	display: "swap",
	weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const playfairDisplaySC = Playfair_Display_SC({
	subsets: ["latin"],
	display: "swap",
	weight: ["400", "700"],
});

// Map font IDs to their instances
const fontInstances = {
	geist_sans: geistSans,
	playfair_display: playfairDisplay,
	montserrat: montserratFont,
	dancing_script: dancingScript,
	inter: interFont,
	great_vibes: greatVibes,
	alex_brush: alexBrush,
	pinyon_script: pinyonScript,
	mr_dafoe: mrDafoe,
	lovers_quarrel: loversQuarrel,
	tangerine: tangerine,
	ruthie: ruthie,
	rouge_script: rougeScript,
	euphoria_script: euphoriaScript,
	old_standard_tt: oldStandardTT,
	playfair_display_sc: playfairDisplaySC,
	poppins: poppins,
} as const;

/**
 * Get a font instance by its ID from availableFonts
 * @param fontId The ID of the font to use
 * @returns The Next.js font object
 */
export const setCurrentFont = (fontId: string): NextFont => {
	// If the fontId doesn't exist in our instances, return the default font
	if (!fontId || !(fontId in fontInstances)) {
		return fontInstances.geist_sans;
	}

	// Return the requested font instance
	return fontInstances[fontId as keyof typeof fontInstances];
};

export const setCurrentFontSize = (
	fontArrays: typeof fontPrimaryLists | typeof fontSecondaryLists,
	fontId: string,
): string => {
	return fontArrays.find((font) => font.id === fontId)?.size || "";
};
