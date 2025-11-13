"use client";

import { useState, useEffect } from "react";
import MenuBar from "@/components/MenuBar";
import Dock from "@/components/Dock";
import Window from "@/components/Window";
import Desktop from "@/components/Desktop";
import LoginScreen from "@/components/LoginScreen";

export interface WindowState {
  id: string;
  title: string;
  component: string;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [highestZIndex, setHighestZIndex] = useState(1);

  const openWindow = (appName: string, component: string) => {
    const existingWindow = windows.find(w => w.title === appName && !w.isMinimized);

    if (existingWindow) {
      bringToFront(existingWindow.id);
      return;
    }

    const newWindow: WindowState = {
      id: `${appName}-${Date.now()}`,
      title: appName,
      component,
      isMinimized: false,
      isMaximized: false,
      position: {
        x: 100 + windows.length * 30,
        y: 80 + windows.length * 30
      },
      size: { width: 800, height: 600 },
      zIndex: highestZIndex + 1,
    };

    setWindows([...windows, newWindow]);
    setHighestZIndex(highestZIndex + 1);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  };

  const maximizeWindow = (id: string) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    ));
  };

  const bringToFront = (id: string) => {
    const newZIndex = highestZIndex + 1;
    setWindows(windows.map(w =>
      w.id === id ? { ...w, zIndex: newZIndex, isMinimized: false } : w
    ));
    setHighestZIndex(newZIndex);
  };

  const updateWindowPosition = (id: string, position: { x: number; y: number }) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, position } : w
    ));
  };

  const updateWindowSize = (id: string, size: { width: number; height: number }) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, size } : w
    ));
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <main className="h-screen w-screen overflow-hidden">
      <Desktop />
      <MenuBar openWindow={openWindow} />

      {windows.map(window => (
        !window.isMinimized && (
          <Window
            key={window.id}
            window={window}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onMaximize={() => maximizeWindow(window.id)}
            onFocus={() => bringToFront(window.id)}
            onPositionChange={(pos) => updateWindowPosition(window.id, pos)}
            onSizeChange={(size) => updateWindowSize(window.id, size)}
          />
        )
      ))}

      <Dock
        openWindow={openWindow}
        windows={windows}
        onWindowRestore={(id) => {
          const window = windows.find(w => w.id === id);
          if (window) {
            bringToFront(id);
          }
        }}
      />
    </main>
  );
}
