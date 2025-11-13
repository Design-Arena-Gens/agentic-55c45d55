"use client";

import { useState } from "react";

export default function SettingsContent() {
  const [selectedSection, setSelectedSection] = useState("General");

  const sections = [
    { name: "General", icon: "⚙️" },
    { name: "Desktop & Dock", icon: "🖥️" },
    { name: "Displays", icon: "🖼️" },
    { name: "Wallpaper", icon: "🎨" },
    { name: "Sound", icon: "🔊" },
    { name: "Network", icon: "🌐" },
    { name: "Bluetooth", icon: "📶" },
    { name: "Privacy & Security", icon: "🔒" },
    { name: "Users & Groups", icon: "👥" },
  ];

  return (
    <div className="h-full flex bg-gray-50">
      {/* Sidebar */}
      <div className="w-56 bg-white border-r border-gray-200 p-4">
        <div className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.name}
              onClick={() => setSelectedSection(section.name)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                selectedSection === section.name
                  ? "bg-blue-100 text-blue-900"
                  : "hover:bg-gray-100"
              }`}
            >
              <span className="text-xl">{section.icon}</span>
              <span>{section.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-6">{selectedSection}</h1>

        {selectedSection === "General" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Appearance</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input type="radio" name="appearance" defaultChecked />
                  <span>Light</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="appearance" />
                  <span>Dark</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="radio" name="appearance" />
                  <span>Auto</span>
                </label>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Accent Color</h2>
              <div className="flex gap-3">
                {["bg-blue-500", "bg-purple-500", "bg-pink-500", "bg-red-500", "bg-orange-500", "bg-green-500"].map(
                  (color, idx) => (
                    <button
                      key={idx}
                      className={`w-8 h-8 ${color} rounded-full hover:scale-110 transition-transform`}
                    />
                  )
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Default Web Browser</h2>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:border-blue-500">
                <option>Safari</option>
                <option>Chrome</option>
                <option>Firefox</option>
              </select>
            </div>
          </div>
        )}

        {selectedSection === "Desktop & Dock" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Dock Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2">Size</label>
                  <input type="range" className="w-full" />
                </div>
                <div>
                  <label className="block text-sm mb-2">Magnification</label>
                  <input type="range" className="w-full" />
                </div>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked />
                  <span>Automatically hide and show the Dock</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {selectedSection === "Sound" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Output Volume</h2>
              <input type="range" className="w-full" defaultValue={70} />
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Sound Effects</h2>
              <label className="flex items-center gap-3">
                <input type="checkbox" defaultChecked />
                <span>Play sound on startup</span>
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
