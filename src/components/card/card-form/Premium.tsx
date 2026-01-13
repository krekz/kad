import { Crown, Loader2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import {
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useSongs } from "@/hooks/useSongs";
import { existingCardStore } from "@/lib/store/existingCardStore";
import { CardDesignCombobox } from "./CardDesignCombobox";
import ImagesUploadForm from "./ImagesUploadForm";

function Premium() {
	const pakej = existingCardStore((s) => s.pakej);
	const form = useFormContext();
	const { data: songsData, isLoading: songsLoading } = useSongs();

	if (pakej === "basic") {
		return (
			<div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-center gap-2">
				<Crown className="text-yellow-500 h-5 w-5" />
				<div>
					<p className="text-yellow-800 font-medium">
						Please upgrade to Premium
					</p>
					<p className="text-yellow-600 text-sm">
						Unlock premium features like music and RSVP
					</p>
				</div>
			</div>
		);
	}

	const songs = songsData?.songs || [];

	return (
		<div className="space-y-6">
			<CardDesignCombobox />
			<FormField
				control={form.control}
				name="songId"
				render={({ field }) => (
					<FormItem>
						<FormLabel>Background Music</FormLabel>
						<Select onValueChange={field.onChange} defaultValue={field.value}>
							<FormControl>
								<SelectTrigger>
									<SelectValue placeholder="Select a song" />
									{songsLoading && <Loader2 className="h-4 w-4 animate-spin" />}
								</SelectTrigger>
							</FormControl>
							<SelectContent>
								<SelectItem value="none">-</SelectItem>
								{songs.map((song) => (
									<SelectItem key={song.id} value={song.id}>
										{song.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormItem>
				)}
			/>

			<FormField
				control={form.control}
				name="rsvp"
				render={({ field }) => (
					<FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
						<div className="space-y-0.5">
							<FormLabel className="text-base">RSVP Feature</FormLabel>
							<FormDescription>
								Allow guests to respond to your invitation
							</FormDescription>
						</div>
						<FormControl>
							<Switch checked={field.value} onCheckedChange={field.onChange} />
						</FormControl>
					</FormItem>
				)}
			/>

			<ImagesUploadForm />
		</div>
	);
}

export default Premium;
