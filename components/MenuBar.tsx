"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

interface MenuBarProps {
  openWindow: (appName: string, component: string) => void;
}

export default function MenuBar({ openWindow }: MenuBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const menus: Record<string, Array<{ label?: string; action?: () => void; divider?: boolean }>> = {
    "": [
      { label: "About This Mac", action: () => openWindow("About This Mac", "about") },
      { divider: true },
      { label: "System Preferences...", action: () => openWindow("System Preferences", "settings") },
      { label: "App Store...", action: () => openWindow("App Store", "appstore") },
      { divider: true },
      { label: "Sleep", action: () => {} },
      { label: "Restart...", action: () => {} },
      { label: "Shut Down...", action: () => {} },
    ],
    "Finder": [
      { label: "About Finder", action: () => {} },
      { divider: true },
      { label: "Preferences...", action: () => {} },
      { divider: true },
      { label: "Empty Trash...", action: () => {} },
    ],
    "File": [
      { label: "New Finder Window", action: () => openWindow("Finder", "finder") },
      { label: "New Folder", action: () => {} },
      { label: "Open...", action: () => {} },
      { divider: true },
      { label: "Close Window", action: () => {} },
    ],
    "Edit": [
      { label: "Undo", action: () => {} },
      { label: "Redo", action: () => {} },
      { divider: true },
      { label: "Cut", action: () => {} },
      { label: "Copy", action: () => {} },
      { label: "Paste", action: () => {} },
    ],
    "View": [
      { label: "as Icons", action: () => {} },
      { label: "as List", action: () => {} },
      { label: "as Columns", action: () => {} },
      { label: "as Gallery", action: () => {} },
    ],
    "Go": [
      { label: "Back", action: () => {} },
      { label: "Forward", action: () => {} },
      { divider: true },
      { label: "Documents", action: () => {} },
      { label: "Desktop", action: () => {} },
      { label: "Downloads", action: () => {} },
      { label: "Applications", action: () => {} },
    ],
  };

  return (
    <>
      <div className="absolute top-0 left-0 right-0 h-6 glass-dark flex items-center justify-between px-4 text-white text-xs z-50">
        <div className="flex items-center gap-4">
          <button
            className="font-bold hover:bg-white/10 px-2 py-0.5 rounded relative"
            onClick={() => setActiveMenu(activeMenu === "" ? null : "")}
          >

            {activeMenu === "" && (
              <div className="absolute top-full left-0 mt-0.5 w-56 glass-dark rounded-lg shadow-2xl py-1 border border-white/10">
                {menus[""].map((item, idx) => (
                  item.divider ? (
                    <div key={idx} className="h-px bg-white/10 my-1" />
                  ) : (
                    <button
                      key={idx}
                      onClick={() => {
                        item.action?.();
                        setActiveMenu(null);
                      }}
                      className="w-full text-left px-3 py-1 hover:bg-blue-500 transition-colors"
                    >
                      {item.label}
                    </button>
                  )
                ))}
              </div>
            )}
          </button>

          {Object.keys(menus).filter(k => k !== "").map((menuName) => (
            <button
              key={menuName}
              className="hover:bg-white/10 px-2 py-0.5 rounded relative"
              onClick={() => setActiveMenu(activeMenu === menuName ? null : menuName)}
            >
              {menuName}
              {activeMenu === menuName && (
                <div className="absolute top-full left-0 mt-0.5 w-48 glass-dark rounded-lg shadow-2xl py-1 border border-white/10">
                  {menus[menuName as keyof typeof menus].map((item, idx) => (
                    item.divider ? (
                      <div key={idx} className="h-px bg-white/10 my-1" />
                    ) : (
                      <button
                        key={idx}
                        onClick={() => {
                          item.action?.();
                          setActiveMenu(null);
                        }}
                        className="w-full text-left px-3 py-1 hover:bg-blue-500 transition-colors"
                      >
                        {item.label}
                      </button>
                    )
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hover:bg-white/10 px-2 py-0.5 rounded">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
            </svg>
          </button>
          <button className="hover:bg-white/10 px-2 py-0.5 rounded">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="hover:bg-white/10 px-2 py-0.5 rounded">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
          <button className="hover:bg-white/10 px-2 py-0.5 rounded">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
              <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
            </svg>
          </button>
          <div className="hover:bg-white/10 px-2 py-0.5 rounded cursor-pointer">
            {format(currentTime, "EEE MMM d  h:mm a")}
          </div>
        </div>
      </div>
      {activeMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setActiveMenu(null)}
        />
      )}
    </>
  );
}
