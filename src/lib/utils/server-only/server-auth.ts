import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export const getServerSession = async (disableCookieCache = false) => {
	const header = await headers();
	return await auth.api.getSession({
		headers: header,
		query: {
			disableCookieCache,
		},
	});
};

type PermissionKey = "design" | "song";
type PermissionActions = "create" | "update" | "delete";

export const adminCheck = async (
	key: PermissionKey,
	action: PermissionActions[],
	userId?: string,
) => {
	const admin = await auth.api.userHasPermission({
		body: {
			userId,
			role: "admin",
			permission: {
				[key]: action,
			},
		},
	});

	return admin.success;
};
