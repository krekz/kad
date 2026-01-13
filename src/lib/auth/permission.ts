import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";

const statement = {
	...defaultStatements,
	design: ["create", "update", "delete"],
	song: ["create", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
	design: ["create", "update", "delete"],
	song: ["create", "update", "delete"],
	...adminAc.statements,
});
