"use client";

import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, startOfWeek, endOfWeek } from "date-fns";

export default function CalendarContent() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const events = [
    { date: new Date(), time: "10:00 AM", title: "Team Meeting", color: "bg-blue-500" },
    { date: new Date(), time: "2:00 PM", title: "Project Review", color: "bg-purple-500" },
    { date: new Date(Date.now() + 86400000), time: "9:00 AM", title: "Client Call", color: "bg-green-500" },
  ];

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4">{format(currentDate, "MMMM yyyy")}</h2>
          <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, idx) => (
              <div key={idx} className="font-semibold text-gray-500">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.slice(0, 35).map((day, idx) => (
              <button
                key={idx}
                className={`aspect-square text-xs rounded-full flex items-center justify-center ${
                  isToday(day)
                    ? "bg-red-500 text-white font-bold"
                    : isSameMonth(day, currentDate)
                    ? "hover:bg-gray-200 text-gray-900"
                    : "text-gray-400"
                }`}
              >
                {format(day, "d")}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">MY CALENDARS</h3>
          <div className="space-y-1">
            {[
              { name: "Work", color: "bg-blue-500" },
              { name: "Personal", color: "bg-purple-500" },
              { name: "Family", color: "bg-green-500" },
            ].map((cal, idx) => (
              <button
                key={idx}
                className="w-full flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-200 text-sm"
              >
                <div className={`w-3 h-3 rounded-full ${cal.color}`} />
                <span>{cal.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Calendar */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold">{format(currentDate, "MMMM yyyy")}</h2>
            <button className="p-2 hover:bg-gray-100 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm font-medium">
            Today
          </button>
        </div>

        {/* Events */}
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-4">
            {events.map((event, idx) => (
              <div
                key={idx}
                className={`${event.color} rounded-lg p-4 text-white shadow-lg`}
              >
                <div className="text-sm opacity-90">{event.time}</div>
                <div className="text-lg font-semibold">{event.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
