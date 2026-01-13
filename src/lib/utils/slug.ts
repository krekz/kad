/**
 * Convert design name to URL-safe slug
 * "Elegant Wedding Design" -> "elegant-wedding-design"
 */
export function nameToSlug(name: string): string {
	return name
		.toLowerCase()
		.trim()
		.replace(/\s+/g, "-") // Replace spaces with hyphens
		.replace(/[^\w-]/g, "") // Remove special characters except hyphens
		.replace(/-+/g, "-") // Replace multiple hyphens with single
		.replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
}

/**
 * Convert URL slug back to searchable name
 * "elegant-wedding-design" -> "elegant wedding design"
 */
export function slugToSearchName(slug: string): string {
	return slug.replace(/-/g, " ");
}

/**
 * Generate demo URL for a design name
 */
export function getDemoUrl(designName: string): string {
	return `/preview/demo/${nameToSlug(designName)}`;
}
