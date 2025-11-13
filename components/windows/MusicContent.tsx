"use client";

import { useState } from "react";

export default function MusicContent() {
  const [isPlaying, setIsPlaying] = useState(false);

  const playlists = [
    { name: "Chill Vibes", songs: 24, icon: "🎵" },
    { name: "Workout Mix", songs: 42, icon: "💪" },
    { name: "Focus", songs: 18, icon: "🎯" },
  ];

  const songs = [
    { title: "Electric Dreams", artist: "Synthwave Artist", album: "Retrowave", duration: "3:45" },
    { title: "Midnight City", artist: "Indie Band", album: "Night Drive", duration: "4:12" },
    { title: "Ocean Waves", artist: "Ambient Sounds", album: "Nature", duration: "5:33" },
    { title: "Coffee Shop Jazz", artist: "Jazz Ensemble", album: "Smooth", duration: "3:58" },
  ];

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-red-500 to-pink-500">
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 bg-black/20 backdrop-blur-sm p-4">
          <div className="mb-6">
            <h3 className="text-white text-xs font-semibold mb-2">LIBRARY</h3>
            <div className="space-y-1">
              {["Songs", "Albums", "Artists", "Playlists"].map((item, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded text-sm"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white text-xs font-semibold mb-2">PLAYLISTS</h3>
            <div className="space-y-1">
              {playlists.map((playlist, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded text-sm"
                >
                  {playlist.icon} {playlist.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Song List */}
        <div className="flex-1 overflow-auto p-6">
          <h2 className="text-4xl font-bold text-white mb-6">Your Library</h2>
          <div className="bg-black/20 backdrop-blur-sm rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="text-left text-white/60 text-sm border-b border-white/10">
                  <th className="p-4 font-semibold">#</th>
                  <th className="p-4 font-semibold">Title</th>
                  <th className="p-4 font-semibold">Artist</th>
                  <th className="p-4 font-semibold">Album</th>
                  <th className="p-4 font-semibold">⏱</th>
                </tr>
              </thead>
              <tbody>
                {songs.map((song, idx) => (
                  <tr
                    key={idx}
                    className="text-white hover:bg-white/10 cursor-pointer border-b border-white/5"
                  >
                    <td className="p-4 text-white/60">{idx + 1}</td>
                    <td className="p-4 font-medium">{song.title}</td>
                    <td className="p-4 text-white/80">{song.artist}</td>
                    <td className="p-4 text-white/80">{song.album}</td>
                    <td className="p-4 text-white/60">{song.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Player Controls */}
      <div className="h-20 bg-black/40 backdrop-blur-md border-t border-white/10 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded flex items-center justify-center text-2xl">
            🎵
          </div>
          <div>
            <div className="text-white font-medium text-sm">Electric Dreams</div>
            <div className="text-white/60 text-xs">Synthwave Artist</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white/80 hover:text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8.445 14.832A1 1 0 0010 14v-2.798l5.445 3.63A1 1 0 0017 14V6a1 1 0 00-1.555-.832L10 8.798V6a1 1 0 00-1.555-.832l-6 4a1 1 0 000 1.664l6 4z" />
            </svg>
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          <button className="text-white/80 hover:text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4.555 5.168A1 1 0 003 6v8a1 1 0 001.555.832L10 11.202V14a1 1 0 001.555.832l6-4a1 1 0 000-1.664l-6-4A1 1 0 0010 6v2.798l-5.445-3.63z" />
            </svg>
          </button>
        </div>

        <div className="flex items-center gap-2 text-white/80">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
}
