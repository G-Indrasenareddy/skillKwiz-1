"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  src?: string;
  title?: string;
  subtitle?: string;
}

export default function VideoSection({
  src = "/images/aboutpage/about_video.mp4",
  title = "See SkillKwiz in Action",
  subtitle = "Discover how our secure testing centers authenticate candidates and deliver verified skill reports.",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    // Show an actual frame from the video as thumbnail instead of a blank screen or generic placeholder
    if (video && !isPlaying && video.duration > 2) {
      try {
        video.currentTime = 2;
      } catch {
        // Ignore browsers that block early seeking
      }
    }
  };

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.currentTime = 0;
    } catch {
      // ignore
    }
    video.muted = false;
    setIsPlaying(true);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback if browser blocks unmuted autoplay
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  };

  return (
    <section className="py-10 md:py-12 bg-[#f5f9ff]" aria-label="Platform demo video">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-2">
            {title}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-lg bg-[#00183a] aspect-video">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            controls={isPlaying}
            playsInline
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={() => setIsPlaying(true)}
            onEnded={() => setIsPlaying(false)}
          >
            <source src={`${src}#t=2`} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label="Play SkillKwiz video"
              className="group absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#48caed]"
            >
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f73c5c] text-white flex items-center justify-center shadow-xl transform transition-transform duration-200 group-hover:scale-110">
                <Play className="w-8 h-8 sm:w-9 sm:h-9 ml-1 fill-white" />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
