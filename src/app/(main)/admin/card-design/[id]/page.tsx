import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
	adminCheck,
	getServerSession,
} from "@/lib/utils/server-only/server-auth";
import DesignDetailClient from "./DesignDetailClient";

const getAdminCardDesign = async (id: string) => {
	const design = await prisma.cardDesign.findUnique({
		where: { id },
		select: {
			id: true,
			name: true,
			category: true,
			tags: true,
			style: true,
			createdAt: true,
			thumbnailUrl: true,
			thumbnailKey: true,
			backgroundFrontUrl: true,
			backgroundFrontKey: true,
			contentBackgroundUrl: true,
			contentBackgroundKey: true,
			cornerTopLeftUrl: true,
			cornerTopLeftKey: true,
			cornerTopRightUrl: true,
			cornerTopRightKey: true,
			cornerBottomLeftUrl: true,
			cornerBottomLeftKey: true,
			cornerBottomRightUrl: true,
			cornerBottomRightKey: true,
			_count: { select: { cards: true } },
		},
	});
	return design;
};

export type AdminCardDesign = Awaited<ReturnType<typeof getAdminCardDesign>>;

export default async function Page(props: { params: Promise<{ id: string }> }) {
	const { id } = await props.params;
	try {
		const user = await getServerSession(true);
		if (!user) return notFound();

		const isAdmin = await adminCheck(
			"design",
			["create", "update", "delete"],
			user.user.id,
		);

		if (!isAdmin) {
			notFound();
		}

		const design = await getAdminCardDesign(id);
		if (!design) return <div className="p-6">Design not found</div>;
		return <DesignDetailClient id={id} design={design} />;
	} catch (e) {
		console.error(e);
		return <div className="p-6">Failed to load design</div>;
	}
}
