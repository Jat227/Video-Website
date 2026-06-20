"use client";

import { useState } from "react";

interface Video {
  id: string;
  title: string;
  description: string | null;
  cloudinaryUrl: string;
  thumbnailUrl: string;
  duration: number | null;
  fileSize: number | null;
  format: string | null;
  width: number | null;
  height: number | null;
  createdAt: string;
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return "—";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function formatFileSize(bytes: number | null): string {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function VideoCard({
  video,
  onDelete,
  showDelete = false,
}: {
  video: Video;
  onDelete?: (id: string) => void;
  showDelete?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/videos/${video.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        onDelete?.(video.id);
      }
    } catch {
      console.error("Delete failed");
    } finally {
      setIsDeleting(false);
      setShowConfirmDelete(false);
    }
  };

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/[0.08] hover:-translate-y-1">
      {/* Thumbnail / Video */}
      <div className="relative aspect-video bg-black/40 overflow-hidden">
        {isPlaying ? (
          <video
            src={video.cloudinaryUrl}
            controls
            autoPlay
            className="w-full h-full object-contain"
            onEnded={() => setIsPlaying(false)}
          />
        ) : (
          <>
            <img
              src={video.thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Play overlay */}
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors duration-300 cursor-pointer"
              aria-label={`Play ${video.title}`}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 shadow-2xl">
                <svg
                  className="w-7 h-7 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </button>
            {/* Duration badge */}
            {video.duration && (
              <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-black/70 backdrop-blur-sm text-white/90 text-xs font-mono tracking-wide">
                {formatDuration(video.duration)}
              </div>
            )}
          </>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-white/90 font-semibold text-base truncate mb-1">
          {video.title}
        </h3>
        {video.description && (
          <p className="text-white/40 text-sm line-clamp-2 mb-3">
            {video.description}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-white/30">
          <span>{formatDate(video.createdAt)}</span>
          <div className="flex items-center gap-3">
            {video.format && (
              <span className="uppercase font-medium text-white/20">
                {video.format}
              </span>
            )}
            <span>{formatFileSize(video.fileSize)}</span>
          </div>
        </div>
      </div>

      {/* Delete button */}
      {showDelete && (
        <div className="absolute top-3 right-3 z-10">
          {showConfirmDelete ? (
            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md rounded-lg p-2 border border-red-500/30 animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-500 text-white text-xs font-medium transition-colors disabled:opacity-50 cursor-pointer"
              >
                {isDeleting ? "Deleting..." : "Confirm"}
              </button>
              <button
                onClick={() => setShowConfirmDelete(false)}
                className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white/70 text-xs font-medium transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowConfirmDelete(true)}
              className="opacity-0 group-hover:opacity-100 p-2 rounded-lg bg-black/60 backdrop-blur-md hover:bg-red-600/80 text-white/60 hover:text-white transition-all duration-300 border border-white/10 hover:border-red-500/30 cursor-pointer"
              aria-label="Delete video"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
