"use client";

import { Pause, Play } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

interface MusicPlayerProps {
	songUrl?: string;
	songName?: string;
}

export default function MusicPlayer({ songUrl }: MusicPlayerProps) {
	const audioRef = useRef<HTMLAudioElement>(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [isMuted, setIsMuted] = useState(true);

	// Initialize audio and start muted autoplay
	useEffect(() => {
		const audio = audioRef.current;
		if (!audio || !songUrl) return;

		audio.volume = 0.7; // Fixed volume at 0.5
		audio.loop = true;
		audio.muted = true;

		const handlePlay = () => setIsPlaying(true);
		const handlePause = () => setIsPlaying(false);

		audio.addEventListener("play", handlePlay);
		audio.addEventListener("pause", handlePause);

		// Attempt muted autoplay
		audio.play().catch(() => {
			// Autoplay blocked, wait for user interaction
		});

		return () => {
			audio.removeEventListener("play", handlePlay);
			audio.removeEventListener("pause", handlePause);
		};
	}, [songUrl]);

	// Handle user interaction to unmute
	useEffect(() => {
		if (!isMuted) return;

		const handleUserInteraction = () => {
			const audio = audioRef.current;
			if (!audio) return;

			audio.muted = false;
			audio.volume = 0.5;
			setIsMuted(false);

			if (audio.paused) {
				audio.play().catch(() => {
					// Play failed
				});
			}
		};

		document.addEventListener("click", handleUserInteraction, { once: true });
		document.addEventListener("touchstart", handleUserInteraction, {
			once: true,
		});

		return () => {
			document.removeEventListener("click", handleUserInteraction);
			document.removeEventListener("touchstart", handleUserInteraction);
		};
	}, [isMuted]);

	const togglePlay = async () => {
		const audio = audioRef.current;
		if (!audio) return;

		if (isPlaying) {
			audio.pause();
		} else {
			// Ensure audio is unmuted when user explicitly clicks play
			if (audio.muted) {
				audio.muted = false;
				audio.volume = 0.5;
				setIsMuted(false);
			}

			try {
				await audio.play();
			} catch (error) {
				console.error("Play failed:", error);
			}
		}
	};

	if (!songUrl) return null;

	return (
		<>
			{/* Hidden audio element */}
			<audio
				ref={audioRef}
				loop
				preload="auto"
				autoPlay
				playsInline
				muted
				controls={false}
				style={{ display: "none" }}
			>
				<source src={songUrl} type="audio/mpeg" />
				<source src={songUrl} type="audio/mp4" />
				<source src={songUrl} type="audio/wav" />
				<track kind="captions" srcLang="en" label="Background music" />
				Your browser does not support the audio element.
			</audio>

			{/* Minimal Circular Music Player */}
			<motion.div
				className="fixed bottom-20 md:bottom-6 right-6 z-50"
				initial={{ scale: 0, opacity: 0 }}
				animate={{ scale: 1, opacity: 1 }}
				transition={{ duration: 0.3, delay: 1 }}
			>
				<Button
					onClick={togglePlay}
					className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-white/20 hover:bg-white/95 p-0"
				>
					{isPlaying ? (
						<Pause className="h-5 w-5 text-gray-700" />
					) : (
						<Play className="h-5 w-5 text-gray-700 ml-0.5" />
					)}
				</Button>
			</motion.div>
		</>
	);
}
