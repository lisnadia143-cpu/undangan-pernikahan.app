import { useState, useEffect, useRef } from "react";
import { Music, Music2, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BACKGROUND_MUSIC_PLAYLIST } from "../weddingData";

interface MusicPlayerProps {
  url: string;
  autoPlay: boolean;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function MusicPlayer({ url, autoPlay, isPlaying, setIsPlaying }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = BACKGROUND_MUSIC_PLAYLIST.find(track => track.url === url);
  const trackTitle = currentTrack ? currentTrack.title : "Beautiful Romantic Instrumental";

  // Re-create Audio object whenever URL changes
  useEffect(() => {
    // Clean up previous audio instance if any
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(url);
    audio.loop = true;
    audioRef.current = audio;

    // If already playing, start playing the new track
    if (isPlaying) {
      audio.play().catch((err) => {
        console.log("Audio autoplay was blocked or failed:", err);
        setIsPlaying(false);
      });
    }

    return () => {
      audio.pause();
      if (audioRef.current === audio) {
        audioRef.current = null;
      }
    };
  }, [url]);

  // Handle play/pause changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.log("Audio play failed:", err);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, setIsPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Mini Title Display on hover or play */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-natural-ink/95 text-natural-bg text-[10px] tracking-widest uppercase py-1.5 px-3 rounded-full border border-natural-accent/20 backdrop-blur-md hidden md:flex items-center gap-2 shadow-lg"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-natural-accent animate-pulse" />
            {trackTitle}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        id="btn-music-toggle"
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl border cursor-pointer backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? "bg-natural-accent text-natural-ink border-natural-accent"
            : "bg-natural-ink/90 text-natural-bg/60 border-natural-accent/10"
        }`}
        title={isPlaying ? "Mute Musik Latar" : "Putar Musik Latar"}
      >
        {isPlaying ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="relative"
          >
            <Music2 className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-natural-ink opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-natural-ink"></span>
            </span>
          </motion.div>
        ) : (
          <VolumeX className="w-5 h-5 text-natural-bg/50" />
        )}
      </motion.button>
    </div>
  );
}
