import { notFound } from "next/navigation";
import { CardDesignUploadForm } from "@/components/admin/card-design-upload-form";
import { CardDesignsList } from "@/components/admin/card-designs-list";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";

export default async function AdminCardDesignPage() {
	const user = await getServerSession(true);
	if (!user) notFound();

	const isAdmin = await adminCheck(
		"design",
		["create", "update", "delete"],
		user.user.id,
	);

	if (!isAdmin) notFound();
	return (
		<div className="lg:max-w-7xl mx-auto p-6 space-y-8">
			<CardDesignUploadForm />
			<CardDesignsList />
		</div>
	);
}
