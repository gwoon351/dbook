"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Globe,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-gold-400/30 rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-gold-300/20 rounded-full" />

        <div className="flex flex-col items-center justify-center w-full p-16 relative z-10">
          {/* Floating Books */}
          <div className="relative mb-12">
            <div className="w-48 h-64 rounded-xl bg-gradient-to-br from-navy-500 to-navy-600 shadow-2xl transform -rotate-6 flex flex-col items-center justify-center p-6 border border-navy-400/20">
              <div className="w-16 h-0.5 bg-gold-400 mb-4 rounded-full" />
              <BookOpen className="w-10 h-10 text-gold-400 mb-3" />
              <p className="text-white text-sm font-bold">DBOOK</p>
              <p className="text-navy-300 text-[10px] mt-1">대본집 서점</p>
              <div className="w-10 h-0.5 bg-gold-500 mt-4 rounded-full" />
            </div>
            <div className="absolute -top-4 -right-8 w-36 h-48 rounded-lg bg-navy-600/40 rotate-6 -z-10 blur-sm" />
            <div className="absolute -bottom-4 -left-6 w-40 h-52 rounded-lg bg-navy-600/30 -rotate-12 -z-10 blur-sm" />
          </div>

          <h2 className="text-3xl font-bold text-white text-center mb-3">
            드라마의 감동을
            <br />
            대본으로 다시 만나다
          </h2>
          <p className="text-navy-300 text-sm text-center max-w-sm">
            DBOOK과 함께 최고의 한국 드라마 대본집을 만나보세요.
            <br />
            회원가입 시 첫 구매 10% 할인 쿠폰을 드립니다.
          </p>
        </div>
      </div>

      {/* Right Side — Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background dark:bg-dark-bg">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-700 dark:bg-gold-500">
              <BookOpen className="w-5 h-5 text-white dark:text-navy-900" />
            </div>
            <span className="text-2xl font-bold text-navy-800 dark:text-cream-100 tracking-tight">
              D<span className="text-gold-500">BOOK</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100 mb-1">
            로그인
          </h1>
          <p className="text-sm text-muted dark:text-dark-muted mb-8">
            계정에 로그인하고 대본집을 둘러보세요
          </p>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-[#FEE500] text-[#391B1B] font-semibold text-sm hover:bg-[#FDD800] transition-colors active:scale-[0.98]">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.47 1.607 4.647 4.035 5.906l-.864 3.239a.5.5 0 00.77.527l3.751-2.5c.748.117 1.52.178 2.308.178 5.523 0 10-3.477 10-7.85S17.523 3 12 3z" />
              </svg>
              카카오로 시작하기
            </button>

            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-[#03C75A] text-white font-semibold text-sm hover:bg-[#02B350] transition-colors active:scale-[0.98]">
              <span className="text-lg font-black">N</span>
              네이버로 시작하기
            </button>

            <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-navy-700 dark:text-dark-text font-semibold text-sm hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors active:scale-[0.98]">
              <Globe className="w-5 h-5" />
              Google로 시작하기
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-border-light dark:bg-dark-border" />
            <span className="text-xs text-muted dark:text-dark-muted">또는 이메일로 로그인</span>
            <div className="flex-1 h-px bg-border-light dark:bg-dark-border" />
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5"
              >
                이메일
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted outline-none transition-all"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted dark:text-dark-muted" />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5"
              >
                비밀번호
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="w-full pl-10 pr-12 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted dark:placeholder:text-dark-muted outline-none transition-all"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted dark:text-dark-muted" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-dark-muted hover:text-navy-600"
                  aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-border-light text-gold-500 focus:ring-gold-500 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-xs text-navy-600 dark:text-dark-muted">
                  로그인 상태 유지
                </span>
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-gold-600 dark:text-gold-400 hover:text-gold-700 font-medium"
              >
                비밀번호 찾기
              </Link>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold text-sm transition-all active:scale-[0.98] shadow-lg shadow-navy-700/20 dark:shadow-gold-500/20"
            >
              로그인
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-sm text-muted dark:text-dark-muted mt-8">
            아직 계정이 없으신가요?{" "}
            <Link
              href="/register"
              className="text-gold-600 dark:text-gold-400 hover:text-gold-700 font-semibold"
            >
              회원가입
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
