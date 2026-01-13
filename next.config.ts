import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
	{
		protocol: "https",
		hostname: "images.kadjemputan.com",
	},
	{
		protocol: "https",
		hostname: "images.pexels.com",
	},
];

// Also allow the R2 public base domain if provided
const r2Base = process.env.NEXT_PUBLIC_R2_PUBLIC_BASE_URL;
if (r2Base) {
	try {
		const u = new URL(r2Base);
		const protocol =
			(u.protocol.replace(":", "") as "http" | "https") || "https";
		// Avoid duplicates
		if (!remotePatterns.some((p) => p.hostname === u.hostname)) {
			remotePatterns.push({ protocol, hostname: u.hostname });
		}
	} catch {
		// ignore invalid URL
	}
}

const nextConfig: NextConfig = {
	images: {
		remotePatterns,
	},
};

// Also allow R2 endpoint hostname if provided (when public base URL isn't used)
const r2Endpoint = process.env.R2_ENDPOINT;
if (r2Endpoint) {
	try {
		const u = new URL(r2Endpoint);
		const hostname = u.hostname;
		if (
			!nextConfig.images?.remotePatterns?.some((p) => p.hostname === hostname)
		) {
			nextConfig.images?.remotePatterns?.push({
				protocol: (u.protocol.replace(":", "") as "http" | "https") || "https",
				hostname,
			});
		}
	} catch {
		// ignore
	}
}

export default nextConfig;
