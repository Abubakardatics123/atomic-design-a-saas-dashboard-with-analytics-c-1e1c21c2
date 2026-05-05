"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layout,
  Activity,
  Users,
  FileText,
  Settings,
  Sparkles,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Overview", icon: Layout },
  { href: "/analytics", label: "Analytics", icon: Activity },
  { href: "/users", label: "Users", icon: Users },
  { href: "/revenue", label: "Revenue", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-30 h-full w-64 flex flex-col",
          "bg-[#1e1b4b] border-r border-indigo-900/50",
          "transition-transform duration-300 ease-in-out",
          "lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-indigo-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              Metric<span className="text-indigo-400">IQ</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-indigo-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          <p className="px-3 mb-3 text-xs font-semibold text-indigo-400/60 uppercase tracking-widest">
            Main Menu
          </p>
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                  active
                    ? "bg-gradient-to-r from-indigo-600/80 to-violet-600/60 text-white shadow-lg shadow-indigo-500/20"
                    : "text-indigo-200/70 hover:text-white hover:bg-indigo-800/40"
                )}
              >
                <Icon
                  className={cn(
                    "w-4.5 h-4.5 flex-shrink-0 transition-colors",
                    active ? "text-white" : "text-indigo-400 group-hover:text-indigo-200"
                  )}
                  size={18}
                />
                <span className="flex-1">{label}</span>
                {active && (
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-300" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom card */}
        <div className="px-4 pb-6">
          <div className="rounded-xl bg-gradient-to-br from-indigo-600/30 to-violet-700/20 border border-indigo-500/20 p-4">
            <p className="text-xs font-semibold text-white mb-1">Upgrade to Enterprise</p>
            <p className="text-xs text-indigo-300/70 mb-3">
              Unlock advanced analytics and unlimited seats.
            </p>
            <button className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity shadow-md shadow-indigo-500/30">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
