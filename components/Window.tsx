"use client";

import { useState, useRef, useEffect } from "react";
import { WindowState } from "@/app/page";
import FinderContent from "./windows/FinderContent";
import SafariContent from "./windows/SafariContent";
import TerminalContent from "./windows/TerminalContent";
import CalendarContent from "./windows/CalendarContent";
import NotesContent from "./windows/NotesContent";
import PhotosContent from "./windows/PhotosContent";
import MusicContent from "./windows/MusicContent";
import MessagesContent from "./windows/MessagesContent";
import MailContent from "./windows/MailContent";
import SettingsContent from "./windows/SettingsContent";
import AboutContent from "./windows/AboutContent";
import AppStoreContent from "./windows/AppStoreContent";
import TrashContent from "./windows/TrashContent";

interface WindowProps {
  window: WindowState;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onPositionChange: (position: { x: number; y: number }) => void;
  onSizeChange: (size: { width: number; height: number }) => void;
}

export default function Window({
  window,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onPositionChange,
  onSizeChange,
}: WindowProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".window-content")) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - window.position.x,
      y: e.clientY - window.position.y,
    });
    onFocus();
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    onFocus();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onPositionChange({
          x: e.clientX - dragStart.x,
          y: Math.max(24, e.clientY - dragStart.y),
        });
      }
      if (isResizing && windowRef.current) {
        const rect = windowRef.current.getBoundingClientRect();
        onSizeChange({
          width: Math.max(400, e.clientX - rect.left),
          height: Math.max(300, e.clientY - rect.top),
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, onPositionChange, onSizeChange]);

  const renderContent = () => {
    switch (window.component) {
      case "finder": return <FinderContent />;
      case "safari": return <SafariContent />;
      case "terminal": return <TerminalContent />;
      case "calendar": return <CalendarContent />;
      case "notes": return <NotesContent />;
      case "photos": return <PhotosContent />;
      case "music": return <MusicContent />;
      case "messages": return <MessagesContent />;
      case "mail": return <MailContent />;
      case "settings": return <SettingsContent />;
      case "about": return <AboutContent />;
      case "appstore": return <AppStoreContent />;
      case "trash": return <TrashContent />;
      default: return <div className="p-8 text-gray-600">Content not available</div>;
    }
  };

  const style = window.isMaximized
    ? { top: 24, left: 0, right: 0, bottom: 0, width: "100%", height: "calc(100vh - 24px)" }
    : {
        left: window.position.x,
        top: window.position.y,
        width: window.size.width,
        height: window.size.height,
      };

  return (
    <div
      ref={windowRef}
      className="absolute window-shadow rounded-xl overflow-hidden glass-dark border border-white/20"
      style={{ ...style, zIndex: window.zIndex }}
      onMouseDown={onFocus}
    >
      {/* Title Bar */}
      <div
        className="h-10 glass-dark flex items-center justify-between px-4 cursor-move border-b border-white/10"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="traffic-light bg-red-500 hover:bg-red-600"
          />
          <button
            onClick={onMinimize}
            className="traffic-light bg-yellow-500 hover:bg-yellow-600"
          />
          <button
            onClick={onMaximize}
            className="traffic-light bg-green-500 hover:bg-green-600"
          />
        </div>
        <div className="text-white text-sm font-medium flex-1 text-center">
          {window.title}
        </div>
        <div className="w-16" />
      </div>

      {/* Content */}
      <div className="window-content h-[calc(100%-2.5rem)] overflow-auto bg-white">
        {renderContent()}
      </div>

      {/* Resize Handle */}
      {!window.isMaximized && (
        <div
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
          onMouseDown={handleResizeMouseDown}
        />
      )}
    </div>
  );
}
