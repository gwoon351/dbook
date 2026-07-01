"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  ShoppingBag,
  Users,
  Settings,
  ArrowLeft,
  Bell,
} from "lucide-react";

const adminSidebarLinks = [
  { href: "/admin", label: "대시보드", icon: LayoutDashboard },
  { href: "/admin/books", label: "대본집 관리", icon: BookOpen },
  { href: "/admin/orders", label: "주문 관리", icon: ShoppingBag },
  { href: "/admin/users", label: "회원 관리", icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-dark-bg flex flex-col">
      {/* Top Header */}
      <header className="h-16 border-b border-border-light dark:border-dark-border bg-surface dark:bg-dark-surface px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-semibold text-navy-600 dark:text-dark-muted hover:text-navy-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 사용자 홈
          </Link>
          <div className="h-4 w-px bg-border-light dark:bg-dark-border" />
          <span className="text-sm font-bold text-navy-800 dark:text-cream-100">
            DBOOK <span className="text-gold-500 font-semibold">Admin Panel</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-xl hover:bg-cream-100 dark:hover:bg-dark-surface-hover text-navy-600 dark:text-dark-muted transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <div className="h-8 w-px bg-border-light dark:bg-dark-border" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-navy-700 text-white flex items-center justify-center text-xs font-bold">
              AD
            </div>
            <span className="text-xs font-semibold text-navy-800 dark:text-cream-100 hidden sm:inline">
              관리자님
            </span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-60 border-r border-border-light dark:border-dark-border bg-surface dark:bg-dark-surface p-4 hidden md:block">
          <nav className="space-y-1">
            {adminSidebarLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/admin" && pathname.startsWith(link.href));
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-navy-700 text-white shadow-sm"
                      : "text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Admin Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
