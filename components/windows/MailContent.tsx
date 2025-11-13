"use client";

import { useState } from "react";

export default function MailContent() {
  const [selectedEmail, setSelectedEmail] = useState(0);

  const folders = [
    { name: "Inbox", count: 12, icon: "📥" },
    { name: "Sent", count: 0, icon: "📤" },
    { name: "Drafts", count: 3, icon: "📝" },
    { name: "Trash", count: 5, icon: "🗑️" },
  ];

  const emails = [
    {
      from: "Apple",
      subject: "Your receipt from Apple",
      preview: "Thank you for your purchase. Here's your receipt...",
      time: "2:30 PM",
      unread: true,
    },
    {
      from: "GitHub",
      subject: "Your pull request was merged",
      preview: "Pull request #123 has been successfully merged into main...",
      time: "1:15 PM",
      unread: true,
    },
    {
      from: "Newsletter",
      subject: "Weekly Tech Digest",
      preview: "Here are the top tech stories from this week...",
      time: "Yesterday",
      unread: false,
    },
  ];

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-48 bg-gray-50 border-r border-gray-200 p-2">
        <button className="w-full mb-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium">
          Compose
        </button>
        <div>
          {folders.map((folder, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between px-3 py-2 rounded hover:bg-gray-200 text-sm"
            >
              <div className="flex items-center gap-2">
                <span>{folder.icon}</span>
                <span>{folder.name}</span>
              </div>
              {folder.count > 0 && (
                <span className="text-xs text-gray-500">{folder.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Email List */}
      <div className="w-80 bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search Mail"
            className="w-full px-3 py-2 bg-gray-100 rounded-lg text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="overflow-y-auto">
          {emails.map((email, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedEmail(idx)}
              className={`w-full p-4 border-b border-gray-200 hover:bg-gray-50 text-left ${
                selectedEmail === idx ? "bg-blue-50" : ""
              } ${email.unread ? "font-semibold" : ""}`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm truncate">{email.from}</div>
                <div className="text-xs text-gray-500 ml-2">{email.time}</div>
              </div>
              <div className="text-sm mb-1 truncate">{email.subject}</div>
              <div className="text-xs text-gray-600 truncate">{email.preview}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Email Content */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                {emails[selectedEmail].from[0]}
              </div>
              <div>
                <div className="font-semibold">{emails[selectedEmail].from}</div>
                <div className="text-sm text-gray-600">to me</div>
              </div>
            </div>
            <div className="text-sm text-gray-500">{emails[selectedEmail].time}</div>
          </div>
          <h2 className="text-xl font-bold">{emails[selectedEmail].subject}</h2>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="prose max-w-none">
            <p>{emails[selectedEmail].preview}</p>
            <p className="mt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p className="mt-4">
              Best regards,
              <br />
              {emails[selectedEmail].from}
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200 flex gap-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
            Reply
          </button>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm">
            Forward
          </button>
        </div>
      </div>
    </div>
  );
}
