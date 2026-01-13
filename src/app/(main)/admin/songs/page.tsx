"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Music, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Song {
	id: string;
	name: string;
	url: string;
	key: string;
	createdAt: string;
	updatedAt: string;
}

export default function AdminSongsPage() {
	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [songName, setSongName] = useState("");
	const [isUploading, setIsUploading] = useState(false);
	const queryClient = useQueryClient();

	// Fetch songs
	const { data: songsData, isLoading } = useQuery({
		queryKey: ["admin-songs"],
		queryFn: async () => {
			const response = await fetch("/api/admin/songs");
			if (!response.ok) throw new Error("Failed to fetch songs");
			return response.json();
		},
	});

	// Upload song mutation
	const uploadMutation = useMutation({
		mutationFn: async ({ file, name }: { file: File; name: string }) => {
			const formData = new FormData();
			formData.append("file", file);
			formData.append("name", name);

			const response = await fetch("/api/admin/songs", {
				method: "POST",
				body: formData,
			});

			if (!response.ok) {
				const error = await response.json();
				throw new Error(error.error || "Failed to upload song");
			}

			return response.json();
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin-songs"] });
			setSelectedFile(null);
			setSongName("");
			toast.success("Song uploaded successfully!");
		},
		onError: (error: Error) => {
			toast.error(error.message);
		},
	});

	// Delete song mutation
	const deleteMutation = useMutation({
		mutationFn: async (songId: string) => {
			const response = await fetch(`/api/admin/songs/${songId}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				const error = await response.json();
				throw new Error(error.error || "Failed to delete song");
			}

			return response.json();
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin-songs"] });
			toast.success("Song deleted successfully!");
		},
		onError: (error: Error) => {
			toast.error(error.message);
		},
	});

	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			if (!file.type.startsWith("audio/")) {
				toast.error("Please select an audio file");
				return;
			}
			setSelectedFile(file);
			// Auto-generate song name from filename if not set
			if (!songName) {
				const nameFromFile = file.name
					.replace(/\.[^/.]+$/, "")
					.replace(/[_-]/g, " ");
				setSongName(nameFromFile);
			}
		}
	};

	const handleUpload = async () => {
		if (!selectedFile || !songName.trim()) {
			toast.error("Please select a file and enter a song name");
			return;
		}

		setIsUploading(true);
		try {
			await uploadMutation.mutateAsync({
				file: selectedFile,
				name: songName.trim(),
			});
		} finally {
			setIsUploading(false);
		}
	};

	const handleDelete = (songId: string) => {
		deleteMutation.mutate(songId);
	};

	const songs: Song[] = songsData?.songs || [];

	return (
		<div className="container mx-auto p-6 max-w-4xl">
			<div className="mb-8">
				<h1 className="text-3xl font-bold mb-2">Song Management</h1>
				<p className="text-muted-foreground">
					Upload and manage background music for wedding cards
				</p>
			</div>

			{/* Upload Form */}
			<Card className="mb-8">
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Upload className="h-5 w-5" />
						Upload New Song
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="space-y-2">
						<Label htmlFor="song-name">Song Name</Label>
						<Input
							value={songName}
							onChange={(e) => setSongName(e.target.value)}
							placeholder="e.g., Beautiful Wedding Song"
						/>
					</div>

					<div className="space-y-2">
						<Label htmlFor="song-file">Audio File (MP3, WAV, etc.)</Label>
						<Input type="file" accept="audio/*" onChange={handleFileSelect} />
					</div>

					{selectedFile && (
						<div className="text-sm text-muted-foreground">
							Selected: {selectedFile.name} (
							{(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
						</div>
					)}

					<Button
						onClick={handleUpload}
						disabled={!selectedFile || !songName.trim() || isUploading}
						className="w-full"
					>
						{isUploading ? "Uploading..." : "Upload Song"}
					</Button>
				</CardContent>
			</Card>

			{/* Songs List */}
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<Music className="h-5 w-5" />
						Uploaded Songs ({songs.length})
					</CardTitle>
				</CardHeader>
				<CardContent>
					{isLoading ? (
						<div className="text-center py-8">Loading songs...</div>
					) : songs.length === 0 ? (
						<div className="text-center py-8 text-muted-foreground">
							No songs uploaded yet
						</div>
					) : (
						<div className="space-y-4">
							{songs.map((song) => (
								<div
									key={song.id}
									className="flex items-center justify-between p-4 border rounded-lg"
								>
									<div className="flex-1">
										<h3 className="font-medium">{song.name}</h3>
										<p className="text-sm text-muted-foreground">
											Uploaded: {new Date(song.createdAt).toLocaleDateString()}
										</p>
										{song.url && song.key !== "tiada" && (
											<audio controls className="mt-2 w-full max-w-md">
												<track
													kind="captions"
													src="captions.vtt"
													label="English"
												/>
												<source src={song.url} type="audio/mpeg" />
												Your browser does not support the audio element.
											</audio>
										)}
									</div>

									{song.key !== "tiada" && (
										<AlertDialog>
											<AlertDialogTrigger asChild>
												<Button
													variant="destructive"
													size="sm"
													disabled={deleteMutation.isPending}
												>
													<Trash2 className="h-4 w-4" />
												</Button>
											</AlertDialogTrigger>
											<AlertDialogContent>
												<AlertDialogHeader>
													<AlertDialogTitle>Delete Song</AlertDialogTitle>
													<AlertDialogDescription>
														Are you sure you want to delete "{song.name}"? This
														action cannot be undone. The song will be removed
														from all cards that use it.
													</AlertDialogDescription>
												</AlertDialogHeader>
												<AlertDialogFooter>
													<AlertDialogCancel>Cancel</AlertDialogCancel>
													<AlertDialogAction
														onClick={() => handleDelete(song.id)}
														className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
													>
														Delete
													</AlertDialogAction>
												</AlertDialogFooter>
											</AlertDialogContent>
										</AlertDialog>
									)}
								</div>
							))}
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
