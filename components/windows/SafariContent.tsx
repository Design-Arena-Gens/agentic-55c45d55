"use client";

import { useState } from "react";

export default function SafariContent() {
  const [url, setUrl] = useState("https://www.apple.com");
  const [currentUrl, setCurrentUrl] = useState("https://www.apple.com");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUrl(url);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="h-14 bg-gray-50 border-b border-gray-200 flex items-center px-4 gap-3">
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-gray-200 rounded disabled:opacity-30">
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded disabled:opacity-30" disabled>
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1">
          <div className="flex items-center bg-white rounded-lg px-3 py-1.5 border border-gray-300 hover:border-blue-400 focus-within:border-blue-500">
            <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 outline-none text-sm"
              placeholder="Search or enter website name"
            />
          </div>
        </form>

        <button className="p-1.5 hover:bg-gray-200 rounded">
          <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white overflow-auto">
        <div className="max-w-6xl mx-auto p-8">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Welcome to Safari
            </h1>
            <p className="text-xl text-gray-600">
              The best way to experience the web on Mac
            </p>
          </div>

          {/* Favorites */}
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-500 mb-4">Favorites</h2>
            <div className="grid grid-cols-6 gap-4">
              {[
                { name: "Apple", icon: "🍎" },
                { name: "GitHub", icon: "🐙" },
                { name: "YouTube", icon: "📺" },
                { name: "Twitter", icon: "🐦" },
                { name: "Reddit", icon: "👽" },
                { name: "Wikipedia", icon: "📚" },
              ].map((site, idx) => (
                <button
                  key={idx}
                  className="flex flex-col items-center p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="text-4xl mb-2">{site.icon}</div>
                  <div className="text-sm text-gray-700">{site.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Privacy Report */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-2xl">
                🛡️
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Privacy Report
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  In the last seven days, Safari has prevented 127 trackers from profiling you.
                </p>
                <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
                  View Full Report →
                </button>
              </div>
            </div>
          </div>

          {/* Reading List */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold text-gray-500 mb-4">Reading List</h2>
            <div className="space-y-2">
              {[
                { title: "Getting Started with Next.js", site: "nextjs.org" },
                { title: "The Future of Web Development", site: "medium.com" },
                { title: "macOS Design Guidelines", site: "apple.com" },
              ].map((item, idx) => (
                <button
                  key={idx}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 text-left"
                >
                  <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-sm">
                    📄
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">{item.title}</div>
                    <div className="text-xs text-gray-500">{item.site}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
