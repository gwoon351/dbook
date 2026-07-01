"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Package,
  Heart,
  MessageSquare,
  User,
  Settings,
  LogOut,
  ChevronRight,
  Ticket,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const sidebarLinks = [
  { href: "/mypage", label: "주문 내역", icon: Package },
  { href: "/mypage/wishlist", label: "위시리스트", icon: Heart },
  { href: "/mypage/reviews", label: "리뷰 관리", icon: MessageSquare },
  { href: "/mypage/coupons", label: "쿠폰함", icon: Ticket },
  { href: "/mypage/profile", label: "회원 정보", icon: Settings },
];

export default function MyPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, isLoggedIn } = useAuth();

  useEffect(() => {
    // 로그인하지 않은 사용자는 로그인 화면으로 리다이렉트
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-dark-bg">
        <div className="h-8 w-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="flex items-center gap-2 text-navy-300 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gold-400">마이페이지</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-navy-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">
                {user.name} 님
              </h1>
              <p className="text-navy-300 text-sm">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar */}
          <aside>
            <nav className="sticky top-32 space-y-1 mb-8 lg:mb-0">
              {sidebarLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/mypage" && pathname.startsWith(link.href));
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-navy-700 text-white shadow-md"
                        : "text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
              <div className="border-t border-border-light dark:border-dark-border my-3" />
              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all w-full text-left"
              >
                <LogOut className="w-4 h-4" />
                로그아웃
              </button>
            </nav>
          </aside>

          {/* Content */}
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
