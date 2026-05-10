"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function ConditionalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const minimalChrome =
    pathname?.startsWith("/auth") || pathname?.startsWith("/share");

  if (minimalChrome) {
    return (
      <div className="min-h-screen flex flex-col bg-background">{children}</div>
    );
  }

  return (
    <>
      <Sidebar />
      <TopBar />
      <main className="flex-1 pl-[80px] pt-4 pr-4 pb-4">
        <div className="w-full h-full max-w-[1600px] mx-auto">{children}</div>
      </main>
    </>
  );
}
