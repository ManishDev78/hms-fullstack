"use client"
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

import AlertProvider from "@/context/Alert/provider";

import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupContent,
} from "@/components/ui/sidebar"
import Link from "next/link";
import { usePathname } from "next/navigation"
import { CalendarCheck, Users, BarChart3 } from "lucide-react";

const robotoFont = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const path = usePathname()

  return (
    <html lang="en">
      <body className={`${robotoFont.className} antialiased bg-background text-foreground`}>
        <AlertProvider>
          <SidebarProvider>
            <Sidebar className="border-r border-border bg-sidebar">
              <SidebarHeader className="px-4 py-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-bold text-lg text-sidebar-foreground">HRMS Lite</span>
                </div>
              </SidebarHeader>

              <SidebarContent className="px-3 py-4">
                <SidebarGroup>
                  <SidebarGroupContent className="space-y-2">
                    <Link
                      href="/"
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        path === "/"
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                      }`}
                    >
                      <BarChart3 className="h-5 w-5" />
                      <span className="font-medium">Dashboard</span>
                    </Link>

                    <Link
                      href="/employee"
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        path === "/employee"
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                      }`}
                    >
                      <Users className="h-5 w-5" />
                      <span className="font-medium">Employee</span>
                    </Link>

                    <Link
                      href="/attendance"
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        path === "/attendance"
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                      }`}
                    >
                      <CalendarCheck className="h-5 w-5" />
                      <span className="font-medium">Attendance</span>
                    </Link>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>

            <main className="w-full flex-1">
              {children}
            </main>
          </SidebarProvider>
        </AlertProvider>
      </body>
    </html>
  );
}
