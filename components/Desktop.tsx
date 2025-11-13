"use client";

export default function Desktop() {
  const desktopItems = [
    { name: "Macintosh HD", icon: "💾" },
    { name: "Documents", icon: "📄" },
    { name: "Downloads", icon: "⬇️" },
  ];

  return (
    <div
      className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500"
      style={{
        backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cfilter id=\"noise\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" /%3E%3C/filter%3E%3C/defs%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noise)\" opacity=\"0.05\" /%3E%3C/svg%3E')"
      }}
    >
      <div className="absolute top-8 right-6 flex flex-col gap-4">
        {desktopItems.map((item, idx) => (
          <button
            key={idx}
            className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/10 transition-all group"
          >
            <div className="text-4xl">{item.icon}</div>
            <div className="text-white text-xs text-shadow">{item.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
