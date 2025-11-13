"use client";

import { WindowState } from "@/app/page";

interface DockProps {
  openWindow: (appName: string, component: string) => void;
  windows: WindowState[];
  onWindowRestore: (id: string) => void;
}

export default function Dock({ openWindow, windows, onWindowRestore }: DockProps) {
  const dockApps = [
    { name: "Finder", component: "finder", icon: "🔍", color: "bg-blue-500" },
    { name: "Safari", component: "safari", icon: "🧭", color: "bg-cyan-500" },
    { name: "Messages", component: "messages", icon: "💬", color: "bg-green-500" },
    { name: "Mail", component: "mail", icon: "✉️", color: "bg-blue-400" },
    { name: "Photos", component: "photos", icon: "🖼️", color: "bg-yellow-500" },
    { name: "Music", component: "music", icon: "🎵", color: "bg-red-500" },
    { name: "Calendar", component: "calendar", icon: "📅", color: "bg-red-400" },
    { name: "Notes", component: "notes", icon: "📝", color: "bg-yellow-400" },
    { name: "Terminal", component: "terminal", icon: "💻", color: "bg-gray-800" },
    { name: "Settings", component: "settings", icon: "⚙️", color: "bg-gray-500" },
  ];

  return (
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-50">
      <div className="glass-dark rounded-2xl px-3 py-2 flex items-end gap-2 dock-container border border-white/20">
        {dockApps.map((app, idx) => {
          const foundWindow = windows.find(w => w.title === app.name);
          const isMinimized = foundWindow?.isMinimized;

          return (
            <div key={idx} className="relative">
              <button
                onClick={() => {
                  if (isMinimized && foundWindow) {
                    onWindowRestore(foundWindow.id);
                  } else {
                    openWindow(app.name, app.component);
                  }
                }}
                className="dock-icon relative group"
              >
                <div
                  className={`w-14 h-14 ${app.color} rounded-xl flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transition-all`}
                >
                  {app.icon}
                </div>

                {/* App name tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 glass-dark rounded text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {app.name}
                </div>

                {/* Running indicator */}
                {foundWindow && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full" />
                )}
              </button>
            </div>
          );
        })}

        {/* Divider */}
        <div className="w-px h-12 bg-white/20 mx-1" />

        {/* Trash */}
        <button
          className="dock-icon relative group"
          onClick={() => openWindow("Trash", "trash")}
        >
          <div className="w-14 h-14 bg-gray-700 rounded-xl flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transition-all">
            🗑️
          </div>
          <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 glass-dark rounded text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Trash
          </div>
        </button>
      </div>
    </div>
  );
}
