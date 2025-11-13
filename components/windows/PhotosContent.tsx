"use client";

export default function PhotosContent() {
  const photos = [
    { id: 1, color: "from-blue-400 to-blue-600" },
    { id: 2, color: "from-purple-400 to-purple-600" },
    { id: 3, color: "from-pink-400 to-pink-600" },
    { id: 4, color: "from-green-400 to-green-600" },
    { id: 5, color: "from-yellow-400 to-yellow-600" },
    { id: 6, color: "from-red-400 to-red-600" },
    { id: 7, color: "from-indigo-400 to-indigo-600" },
    { id: 8, color: "from-teal-400 to-teal-600" },
    { id: 9, color: "from-orange-400 to-orange-600" },
  ];

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-48 bg-gray-50 border-r border-gray-200 p-2">
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-500 px-2 mb-1">Library</div>
          <button className="w-full flex items-center gap-2 px-2 py-1 rounded text-sm bg-blue-100 text-blue-900">
            <span>📷</span>
            <span>All Photos</span>
          </button>
        </div>
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-500 px-2 mb-1">Albums</div>
          {["Favorites", "Recents", "Screenshots"].map((album, idx) => (
            <button
              key={idx}
              className="w-full flex items-center gap-2 px-2 py-1 rounded text-sm hover:bg-gray-200"
            >
              <span>📁</span>
              <span>{album}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="flex-1 overflow-auto p-4">
        <h2 className="text-2xl font-bold mb-4">All Photos</h2>
        <div className="grid grid-cols-3 gap-4">
          {photos.map((photo) => (
            <button
              key={photo.id}
              className={`aspect-square bg-gradient-to-br ${photo.color} rounded-lg hover:scale-105 transition-transform shadow-lg flex items-center justify-center text-white text-4xl`}
            >
              📸
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
