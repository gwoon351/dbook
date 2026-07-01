"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Mail, ArrowRight, CheckCircle2, ChevronLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-background dark:bg-dark-bg">
      <div className="w-full max-w-md animate-fade-in-up p-8 rounded-3xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-xl">
        {/* Brand */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-navy-700 dark:bg-gold-500">
            <BookOpen className="w-4.5 h-4.5 text-white dark:text-navy-900" />
          </div>
          <span className="text-xl font-bold text-navy-800 dark:text-cream-100 tracking-tight">
            D<span className="text-gold-500">BOOK</span>
          </span>
        </div>

        {submitted ? (
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-50 dark:bg-green-500/10 mb-5">
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-2">
              이메일이 전송되었습니다
            </h2>
            <p className="text-xs text-muted dark:text-dark-muted mb-6 leading-relaxed">
              <strong>{email}</strong> 주소로 비밀번호 재설정 링크를 발송했습니다. 이메일 보관함을 확인해주세요.
            </p>
            <div className="space-y-3">
              <Link
                href="/login"
                className="w-full block py-3 rounded-xl bg-navy-700 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
              >
                로그인 화면으로 이동
              </Link>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-gold-600 dark:text-gold-400 hover:text-gold-700 font-semibold"
              >
                이메일 다시 입력하기
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h1 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-1">
              비밀번호 재설정
            </h1>
            <p className="text-xs text-muted dark:text-dark-muted mb-6">
              가입하신 이메일 주소를 입력하시면 비밀번호를 재설정할 수 있는 링크를 보내드립니다.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                  이메일
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all"
                  />
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold text-sm transition-all active:scale-[0.98] shadow-lg shadow-navy-700/20"
              >
                재설정 메일 보내기
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1 text-xs text-muted hover:text-navy-900 dark:hover:text-white transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> 로그인으로 돌아가기
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
