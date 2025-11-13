"use client";

export default function AboutContent() {
  return (
    <div className="h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      <div className="text-center">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl flex items-center justify-center text-6xl mb-6 mx-auto shadow-2xl">

        </div>
        <h1 className="text-4xl font-bold mb-2">macOS Sonoma</h1>
        <p className="text-xl text-gray-600 mb-8">Version 14.2</p>

        <div className="bg-white rounded-2xl p-6 shadow-lg max-w-md mx-auto">
          <div className="space-y-3 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600">Processor</span>
              <span className="font-medium">Apple M3 Pro</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Memory</span>
              <span className="font-medium">32 GB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Graphics</span>
              <span className="font-medium">Apple M3 Pro</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Serial Number</span>
              <span className="font-medium">C02ABC123456</span>
            </div>
          </div>
        </div>

        <button className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium">
          Software Update
        </button>

        <p className="mt-6 text-sm text-gray-500">
          TM and © 2024 Apple Inc. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
