// src/components/layout/Topbar.tsx
"use client";

import { Bell, Menu } from "lucide-react";
import { Button } from "../ui/button";
import { SidebarTrigger } from "../ui/sidebar";
import Image from "next/image";

export default function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="w-full h-14 border-b bg-background flex items-center px-4 justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger />

        <h1 className="text-lg font-semibold">Seafood Export System</h1>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2">
          <Image
            width={40}
            height={40}
            src="/avatar.png"
            alt="User"
            className="w-8 h-8 rounded-full border"
          />
          <span className="hidden md:block font-medium">Admin</span>
        </div>
      </div>
    </header>
  );
}
