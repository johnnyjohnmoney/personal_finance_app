"use client";

import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { Navigation, MobileNavigation } from "@/components/Navigation";
import { ReactNode } from "react";

interface ConditionalLayoutProps {
  children: ReactNode;
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  // Show plain layout for landing page and auth pages
  const isPublicRoute =
    pathname === "/landing" || pathname.startsWith("/auth") || pathname === "/";

  if (isPublicRoute) {
    return <>{children}</>;
  }

  // Show app layout for authenticated routes
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow pt-5 bg-white border-r border-gray-200">
          <div className="flex items-center flex-shrink-0 px-4">
            <h1 className="text-xl font-bold">Personal Finance</h1>
          </div>
          <div className="mt-8 flex-grow flex flex-col px-4">
            <Navigation />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64 flex flex-col flex-1">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
          <h1 className="text-lg font-semibold">Personal Finance</h1>
          <MobileNavigation />
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
