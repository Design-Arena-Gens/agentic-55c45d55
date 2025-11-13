"use client";

export default function AppStoreContent() {
  const featuredApps = [
    { name: "Final Cut Pro", category: "Photo & Video", icon: "🎬", color: "from-gray-700 to-gray-900" },
    { name: "Logic Pro", category: "Music", icon: "🎵", color: "from-purple-600 to-purple-800" },
    { name: "Pixelmator Pro", category: "Graphics & Design", icon: "🎨", color: "from-blue-500 to-blue-700" },
  ];

  const topCharts = [
    { name: "Xcode", category: "Developer Tools", icon: "🔧" },
    { name: "Keynote", category: "Productivity", icon: "📊" },
    { name: "Pages", category: "Productivity", icon: "📄" },
    { name: "Numbers", category: "Productivity", icon: "📈" },
  ];

  return (
    <div className="h-full bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search for apps"
            className="flex-1 px-4 py-2 bg-gray-100 rounded-lg outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="p-6">
        {/* Featured */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Featured Apps</h2>
          <div className="grid grid-cols-3 gap-4">
            {featuredApps.map((app, idx) => (
              <div
                key={idx}
                className={`bg-gradient-to-br ${app.color} rounded-2xl p-6 text-white`}
              >
                <div className="text-5xl mb-4">{app.icon}</div>
                <div className="text-xs opacity-80 mb-1">{app.category}</div>
                <div className="text-xl font-bold mb-4">{app.name}</div>
                <button className="px-4 py-2 bg-white text-gray-900 rounded-full text-sm font-medium hover:bg-gray-100">
                  Get
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Top Charts */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Top Free Apps</h2>
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-200">
            {topCharts.map((app, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
              >
                <div className="text-2xl font-bold text-gray-400 w-8">{idx + 1}</div>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-3xl">
                  {app.icon}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{app.name}</div>
                  <div className="text-sm text-gray-600">{app.category}</div>
                </div>
                <button className="px-6 py-2 bg-blue-500 text-white rounded-full text-sm font-medium hover:bg-blue-600">
                  Get
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Categories</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { name: "Productivity", icon: "📊" },
              { name: "Developer Tools", icon: "🔧" },
              { name: "Graphics & Design", icon: "🎨" },
              { name: "Photo & Video", icon: "📸" },
              { name: "Music", icon: "🎵" },
              { name: "Games", icon: "🎮" },
              { name: "Education", icon: "📚" },
              { name: "Utilities", icon: "🛠️" },
            ].map((category, idx) => (
              <button
                key={idx}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <div className="font-semibold">{category.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
