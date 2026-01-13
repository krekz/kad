import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB per file

// Shared file validation schema
export const imageFileSchema = z
	.instanceof(File)
	.refine((file) => file.size <= MAX_FILE_SIZE, {
		message: "File size must be 5MB or less",
	})
	.refine(
		(file) => ["image/jpeg", "image/jpg", "image/png"].includes(file.type),
		{
			message: "File must be PNG, JPEG, or JPG format",
		},
	);

export const optionalImageFileSchema = imageFileSchema.optional();

// Corner positioning schema
const cornerPositionSchema = z
	.object({
		top: z.string().optional(),
		left: z.string().optional(),
		right: z.string().optional(),
		bottom: z.string().optional(),
		size: z.string().optional(),
	})
	.optional();

// Card design form schema
export const cardDesignSchema = z.object({
	name: z
		.string()
		.min(1, "Name is required")
		.max(100, "Name must be 100 characters or less"),
	category: z.enum(["wedding", "others"], {
		message: "Category is required",
	}),
	tags: z.enum(["new", "hot", "popular", "none"], {
		message: "Tags is required",
	}),
	style: z.enum(["elegant", "modern", "classic"], {
		message: "Style is required",
	}),
	thumbnail: imageFileSchema,
	backgroundFront: imageFileSchema,
	contentBackground: imageFileSchema,
	cornerTopLeft: optionalImageFileSchema,
	cornerTopLeftPosition: cornerPositionSchema,
	cornerTopRight: optionalImageFileSchema,
	cornerTopRightPosition: cornerPositionSchema,
	cornerBottomLeft: optionalImageFileSchema,
	cornerBottomLeftPosition: cornerPositionSchema,
	cornerBottomRight: optionalImageFileSchema,
	cornerBottomRightPosition: cornerPositionSchema,
});

export type CardDesignFormData = z.infer<typeof cardDesignSchema>;

// Optional update schema for editing existing designs
export const cardDesignUpdateSchema = z.object({
	name: z.string().max(100, "Name must be 100 characters or less").optional(),
	category: z.enum(["wedding", "others"]).optional(),
	tags: z.enum(["new", "hot", "popular", "none"]).optional(),
	style: z.enum(["elegant", "modern", "classic"]).optional(),
	thumbnail: optionalImageFileSchema,
	backgroundFront: optionalImageFileSchema,
	contentBackground: optionalImageFileSchema,
	cornerTopLeft: optionalImageFileSchema,
	cornerTopRight: optionalImageFileSchema,
	cornerBottomLeft: optionalImageFileSchema,
	cornerBottomRight: optionalImageFileSchema,
	// Flatten positioning fields
	cornerTopLeftTop: z.string().optional(),
	cornerTopLeftLeft: z.string().optional(),
	cornerTopLeftSize: z.string().optional(),
	cornerTopRightTop: z.string().optional(),
	cornerTopRightRight: z.string().optional(),
	cornerTopRightSize: z.string().optional(),
	cornerBottomLeftBottom: z.string().optional(),
	cornerBottomLeftLeft: z.string().optional(),
	cornerBottomLeftSize: z.string().optional(),
	cornerBottomRightBottom: z.string().optional(),
	cornerBottomRightRight: z.string().optional(),
	cornerBottomRightSize: z.string().optional(),
});

export type CardDesignUpdateFormData = z.infer<typeof cardDesignUpdateSchema>;
