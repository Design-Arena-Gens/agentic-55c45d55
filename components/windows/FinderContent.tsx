"use client";

import { useState } from "react";

export default function FinderContent() {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const sidebarItems = [
    { label: "Favorites", items: [
      { name: "AirDrop", icon: "📡" },
      { name: "Recent", icon: "🕐" },
      { name: "Applications", icon: "📦" },
      { name: "Desktop", icon: "🖥️" },
      { name: "Documents", icon: "📄" },
      { name: "Downloads", icon: "⬇️" },
    ]},
    { label: "iCloud", items: [
      { name: "iCloud Drive", icon: "☁️" },
    ]},
    { label: "Locations", items: [
      { name: "Macintosh HD", icon: "💾" },
    ]},
  ];

  const files = [
    { name: "Project Proposal.pdf", type: "PDF", size: "2.4 MB", modified: "Today, 2:30 PM", icon: "📄" },
    { name: "Vacation Photos", type: "Folder", size: "45 items", modified: "Yesterday", icon: "📁" },
    { name: "Budget 2024.xlsx", type: "Spreadsheet", size: "856 KB", modified: "Dec 10, 2024", icon: "📊" },
    { name: "Presentation.key", type: "Keynote", size: "12.3 MB", modified: "Dec 8, 2024", icon: "📽️" },
    { name: "Notes.txt", type: "Text", size: "4 KB", modified: "Dec 5, 2024", icon: "📝" },
    { name: "Website Mockup.fig", type: "Figma", size: "8.9 MB", modified: "Dec 3, 2024", icon: "🎨" },
  ];

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-48 bg-gray-50 border-r border-gray-200 p-2 overflow-y-auto">
        {sidebarItems.map((section, idx) => (
          <div key={idx} className="mb-4">
            <div className="text-xs font-semibold text-gray-500 px-2 mb-1">
              {section.label}
            </div>
            {section.items.map((item) => (
              <button
                key={item.name}
                onClick={() => setSelectedItem(item.name)}
                className={`w-full flex items-center gap-2 px-2 py-1 rounded text-sm hover:bg-gray-200 transition-colors ${
                  selectedItem === item.name ? "bg-blue-100" : ""
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-gray-500 border-b border-gray-200">
                <th className="pb-2 font-semibold">Name</th>
                <th className="pb-2 font-semibold">Kind</th>
                <th className="pb-2 font-semibold">Size</th>
                <th className="pb-2 font-semibold">Date Modified</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                >
                  <td className="py-2 flex items-center gap-2">
                    <span className="text-2xl">{file.icon}</span>
                    <span className="text-sm">{file.name}</span>
                  </td>
                  <td className="py-2 text-sm text-gray-600">{file.type}</td>
                  <td className="py-2 text-sm text-gray-600">{file.size}</td>
                  <td className="py-2 text-sm text-gray-600">{file.modified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Status Bar */}
        <div className="h-6 bg-gray-50 border-t border-gray-200 flex items-center px-4 text-xs text-gray-600">
          {files.length} items
        </div>
      </div>
    </div>
  );
}
