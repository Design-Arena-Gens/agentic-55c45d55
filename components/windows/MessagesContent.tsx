"use client";

import { useState } from "react";

export default function MessagesContent() {
  const [selectedChat, setSelectedChat] = useState(0);
  const [newMessage, setNewMessage] = useState("");

  const chats = [
    { name: "John Doe", lastMessage: "See you tomorrow!", time: "2:30 PM", unread: 2 },
    { name: "Jane Smith", lastMessage: "Thanks for the update", time: "1:15 PM", unread: 0 },
    { name: "Team Group", lastMessage: "Meeting at 3 PM", time: "11:45 AM", unread: 5 },
  ];

  const messages = [
    { sender: "John Doe", text: "Hey! How are you?", time: "2:25 PM", isMe: false },
    { sender: "Me", text: "I'm good! How about you?", time: "2:27 PM", isMe: true },
    { sender: "John Doe", text: "Doing great! Want to grab coffee tomorrow?", time: "2:28 PM", isMe: false },
    { sender: "Me", text: "Sure! What time works for you?", time: "2:29 PM", isMe: true },
    { sender: "John Doe", text: "See you tomorrow!", time: "2:30 PM", isMe: false },
  ];

  return (
    <div className="h-full flex">
      {/* Chat List */}
      <div className="w-72 bg-gray-50 border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500"
          />
        </div>
        <div className="overflow-y-auto">
          {chats.map((chat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedChat(idx)}
              className={`w-full p-4 flex items-start gap-3 hover:bg-gray-100 border-b border-gray-200 ${
                selectedChat === idx ? "bg-blue-50" : ""
              }`}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0">
                {chat.name[0]}
              </div>
              <div className="flex-1 text-left overflow-hidden">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-semibold text-sm">{chat.name}</div>
                  <div className="text-xs text-gray-500">{chat.time}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 truncate">{chat.lastMessage}</div>
                  {chat.unread > 0 && (
                    <div className="ml-2 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                      {chat.unread}
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              {chats[selectedChat].name[0]}
            </div>
            <div className="font-semibold">{chats[selectedChat].name}</div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl ${
                  message.isMe
                    ? "bg-blue-500 text-white"
                    : "bg-white border border-gray-200"
                }`}
              >
                <div className="text-sm">{message.text}</div>
                <div
                  className={`text-xs mt-1 ${
                    message.isMe ? "text-blue-100" : "text-gray-500"
                  }`}
                >
                  {message.time}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="iMessage"
              className="flex-1 px-4 py-2 bg-gray-100 rounded-full outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
            <button className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
