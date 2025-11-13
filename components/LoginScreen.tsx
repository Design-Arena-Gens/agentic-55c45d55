"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500"
        style={{
          backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"grid\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M 100 0 L 0 0 0 100\" fill=\"none\" stroke=\"rgba(255,255,255,0.05)\" stroke-width=\"1\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100%25\" height=\"100%25\" fill=\"url(%23grid)\" /%3E%3C/svg%3E')"
        }}
      />

      {/* Time Display */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 text-center text-white">
        <div className="text-7xl font-thin mb-2 text-shadow">
          {format(currentTime, "h:mm")}
        </div>
        <div className="text-2xl font-light text-shadow">
          {format(currentTime, "EEEE, MMMM d")}
        </div>
      </div>

      {/* Login Form */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 mt-20">
        <div className="flex flex-col items-center">
          {/* User Avatar */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center mb-4 shadow-2xl">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>

          <div className="text-white text-xl mb-6 font-medium text-shadow">Guest</div>

          {!showPassword ? (
            <button
              onClick={() => setShowPassword(true)}
              className="px-8 py-2 rounded-full glass text-white font-medium hover:bg-white/30 transition-all"
            >
              Click to Enter
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col items-center">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                autoFocus
                className="px-6 py-3 rounded-full glass text-white placeholder-white/60 text-center outline-none border-2 border-white/30 focus:border-white/60 transition-all mb-4"
              />
              <button
                type="submit"
                className="px-8 py-2 rounded-full bg-white/30 text-white font-medium hover:bg-white/40 transition-all"
              >
                Login
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
        <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/30 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
          </svg>
        </button>
        <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/30 transition-all">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </div>
    </div>
  );
}
