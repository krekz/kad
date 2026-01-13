import { useEffect, useState } from "react";

export type DeviceType = "ios" | "android" | "unknown";

export function useDeviceType(): DeviceType {
	const [deviceType, setDeviceType] = useState<DeviceType>("unknown");

	useEffect(() => {
		const userAgent = navigator.userAgent.toLowerCase();

		if (/iphone|ipad|ipod/.test(userAgent)) {
			setDeviceType("ios");
		} else if (/android/.test(userAgent)) {
			setDeviceType("android");
		} else {
			setDeviceType("unknown");
		}
	}, []);

	return deviceType;
}

export function useDrawerMaxHeight(): string {
	const deviceType = useDeviceType();

	switch (deviceType) {
		case "android":
			return "73vh";
		case "ios":
			return "90vh";
		default:
			return "90vh"; // Default fallback
	}
}
