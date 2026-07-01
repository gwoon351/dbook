"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  Moon,
  Sun,
  Menu,
  X,
  BookOpen,
  User,
  Heart,
  LogOut,
} from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";

const navLinks = [
  { href: "/books", label: "전체 대본집" },
  { href: "/books?genre=로맨스", label: "로맨스" },
  { href: "/books?genre=스릴러", label: "스릴러" },
  { href: "/books?genre=사극", label: "사극" },
  { href: "/books?genre=판타지", label: "판타지" },
];

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const { totalItems } = useCart();
  const { user, logout, isLoggedIn } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 glass">
      {/* Top bar */}
      <div className="border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-navy-700 dark:bg-gold-500 transition-transform duration-300 group-hover:scale-110">
                <BookOpen className="w-5 h-5 text-white dark:text-navy-900" />
              </div>
              <span className="text-xl font-bold tracking-tight text-navy-800 dark:text-cream-100">
                D<span className="text-gold-500">BOOK</span>
              </span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full group">
                <input
                  type="text"
                  placeholder="드라마명, 작가명으로 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted outline-none transition-all duration-300"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted dark:text-dark-muted" />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                aria-label="검색"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                aria-label="테마 변경"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden sm:flex p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                aria-label="위시리스트"
              >
                <Heart className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                aria-label="장바구니"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-white bg-gold-500 rounded-full animate-fade-in">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* User / MyPage & Logout */}
              {isLoggedIn ? (
                <div className="hidden sm:flex items-center gap-1">
                  <Link
                    href="/mypage"
                    className="p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                    aria-label="마이페이지"
                  >
                    <User className="w-5 h-5 text-gold-600 dark:text-gold-500" />
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    aria-label="로그아웃"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:flex p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                  aria-label="로그인"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                aria-label="메뉴"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 h-11">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-lg text-sm font-medium text-navy-600 dark:text-dark-muted hover:text-navy-900 dark:hover:text-white hover:bg-cream-100 dark:hover:bg-dark-surface transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="md:hidden border-b border-border-light dark:border-dark-border p-4 animate-slide-down">
          <div className="relative">
            <input
              type="text"
              placeholder="드라마명, 작가명으로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 text-sm text-navy-800 dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted outline-none transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border-light dark:border-dark-border animate-slide-down">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-navy-700 dark:text-dark-text hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border-light dark:border-dark-border my-2 pt-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-navy-700 dark:text-dark-text hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
              >
                <User className="w-4 h-4" /> 로그인
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-navy-700 dark:text-dark-text hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
              >
                <Heart className="w-4 h-4" /> 위시리스트
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
