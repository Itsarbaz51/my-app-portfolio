"use client";

import { Home, Box, Brush, Mail } from "lucide-react";

const navItems = [
  { name: "Home", icon: Home },
  { name: "Service", icon: Box },
  { name: "Project", icon: Brush },
  { name: "Contact", icon: Mail },
];

export default function BottomNav() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-100 p-3 rounded-2xl flex gap-3">
      {navItems.map((item, i) => {
        const Icon = item.icon;

        return (
          <button
            key={i}
            className="flex flex-col items-center justify-center px-4 py-2 rounded-xl bg-white hover:bg-gray-200 transition"
          >
            <Icon size={20} className="text-gray-700" />
            <span className="text-xs mt-1 text-gray-700">{item.name}</span>
          </button>
        );
      })}
    </div>
  );
}
