"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Map, 
  LineChart, 
  MessageSquare, 
  Bell, 
  Target, 
  FileText, 
  Settings,
  ShieldCheck
} from "lucide-react";

const routes = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", color: "text-primary" },
  { label: "Digital Twin", icon: Map, href: "/digital-twin", color: "text-emerald-500" },
  { label: "Predictions", icon: LineChart, href: "/predictions", color: "text-blue-500" },
  { label: "AI Assistant", icon: MessageSquare, href: "/assistant", color: "text-violet-500" },
  { label: "Alerts", icon: Bell, href: "/alerts", color: "text-amber-500" },
  { label: "SDG Impact", icon: Target, href: "/sdg", color: "text-pink-500" },
  { label: "Reports", icon: FileText, href: "/reports", color: "text-orange-500" },
  { label: "Responsible AI", icon: ShieldCheck, href: "/responsible-ai", color: "text-teal-500" },
  { label: "Admin Panel", icon: Settings, href: "/admin", color: "text-gray-500" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-4 flex flex-col h-full bg-card/50 border-r border-border/50 text-white">
      <div className="px-3 py-2 flex-1">
        <Link href="/dashboard" className="flex items-center pl-3 mb-14 gap-2">
          <div className="relative h-8 w-8 flex items-center justify-center bg-primary/20 rounded-lg">
            <Globe className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-xl font-bold">EarthTwin AI</h1>
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-white/10 rounded-lg transition",
                pathname === route.href ? "text-white bg-white/10" : "text-zinc-400"
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                {route.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Globe(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
