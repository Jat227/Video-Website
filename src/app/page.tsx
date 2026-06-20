"use client";

import { useEffect, useState } from "react";
import VideoCard from "@/components/VideoCard";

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

export default function HomePage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [manageMode, setManageMode] = useState(false);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("/api/videos");
      if (res.ok) {
        const data = await res.json();
        setVideos(data);
      }
    } catch {
      console.error("Failed to fetch videos");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
  };

  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSize = videos.reduce((acc, v) => acc + (v.fileSize || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero / Header */}
      <div className="mb-10 animate-fade-in-up">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
            Your Video
          </span>{" "}
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            Vault
          </span>
        </h1>
        <p className="mt-3 text-white/40 text-lg max-w-xl">
          All your edited masterpieces, safely stored and ready to share with
          the world.
        </p>

        {/* Stats */}
        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <span className="text-white/50 text-sm">
              <span className="text-white/80 font-semibold">
                {videos.length}
              </span>{" "}
              {videos.length === 1 ? "video" : "videos"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-fuchsia-500" />
            <span className="text-white/50 text-sm">
              <span className="text-white/80 font-semibold">
                {totalSize > 1024 * 1024 * 1024
                  ? `${(totalSize / (1024 * 1024 * 1024)).toFixed(2)} GB`
                  : `${(totalSize / (1024 * 1024)).toFixed(1)} MB`}
              </span>{" "}
              stored
            </span>
          </div>
        </div>
      </div>

      {/* Controls Row */}
      {videos.length > 0 && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8 animate-fade-in-up">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/80 placeholder-white/25 text-sm focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.06] transition-all duration-200"
              id="search-videos"
            />
          </div>

          {/* Manage Toggle */}
          <button
            onClick={() => setManageMode(!manageMode)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
              manageMode
                ? "bg-red-500/15 border border-red-500/30 text-red-400"
                : "bg-white/[0.04] border border-white/[0.08] text-white/50 hover:text-white/70 hover:bg-white/[0.06]"
            }`}
          >
            {manageMode ? "Done Managing" : "Manage Videos"}
          </button>
        </div>
      )}

      {/* Video Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06]"
            >
              <div className="aspect-video shimmer" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-3/4 rounded shimmer" />
                <div className="h-3 w-1/2 rounded shimmer" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onDelete={handleDelete}
              showDelete={manageMode}
            />
          ))}
        </div>
      ) : videos.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-24 animate-fade-in-up">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-white/[0.06] flex items-center justify-center mb-6">
            <svg
              className="w-10 h-10 text-violet-400/60"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white/70 mb-2">
            No videos yet
          </h2>
          <p className="text-white/30 text-sm mb-6 text-center max-w-sm">
            Upload your first edited video and free up space on your system.
          </p>
          <a
            href="/upload"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            Upload Your First Video
          </a>
        </div>
      ) : (
        /* No search results */
        <div className="flex flex-col items-center justify-center py-24 animate-fade-in-up">
          <p className="text-white/40 text-sm">
            No videos match &quot;{searchQuery}&quot;
          </p>
        </div>
      )}
    </div>
  );
}
