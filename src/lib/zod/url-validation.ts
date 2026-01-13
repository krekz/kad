import * as z from "zod";

export enum CardDesigns {
	KAD = "kad",
	KAD_1 = "kad-1",
	KAD_2 = "kad-2",
	KAD_3 = "kad-3",
	KAD_4 = "kad-4",
	KAD_5 = "kad-5",
	KAD_6 = "kad-6",
	KAD_7 = "kad-7",
}

export const designSchema = z.object({
	design: z.nativeEnum(CardDesigns),
});
