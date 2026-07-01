"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  ArrowRight,
  Check,
  Globe,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreements, setAgreements] = useState({
    all: false,
    terms: false,
    privacy: false,
    marketing: false,
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAll = () => {
    const next = !agreements.all;
    setAgreements({
      all: next,
      terms: next,
      privacy: next,
      marketing: next,
    });
  };

  const toggleAgreement = (key: "terms" | "privacy" | "marketing") => {
    const updated = { ...agreements, [key]: !agreements[key] };
    updated.all = updated.terms && updated.privacy && updated.marketing;
    setAgreements(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreements.terms || !agreements.privacy) {
      alert("이용약관 및 개인정보처리방침 필수 항목에 동의해야 합니다.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    // 회원가입 성공 시 가입된 정보로 자동 로그인 처리
    const success = await login(formData.email, formData.password);
    if (success) {
      alert("회원가입이 완료되었습니다! DBOOK에 오신 것을 환영합니다.");
      router.push("/");
    }
  };

  // Password strength
  const getPasswordStrength = (pw: string) => {
    if (!pw) return { level: 0, label: "", color: "" };
    let score = 0;
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    if (score <= 1) return { level: 1, label: "약함", color: "bg-red-400" };
    if (score <= 2) return { level: 2, label: "보통", color: "bg-orange-400" };
    if (score <= 3) return { level: 3, label: "강함", color: "bg-green-400" };
    return { level: 4, label: "매우 강함", color: "bg-emerald-500" };
  };

  const pwStrength = getPasswordStrength(formData.password);
  const passwordsMatch =
    formData.confirmPassword &&
    formData.password === formData.confirmPassword;

  return (
    <div className="min-h-screen flex">
      {/* Left Side — Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl" />

        <div className="flex flex-col items-center justify-center w-full p-16 relative z-10">
          <div className="relative mb-12">
            <div className="flex gap-3 -rotate-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`w-32 h-44 rounded-xl bg-gradient-to-br from-navy-500 to-navy-600 shadow-xl border border-navy-400/20 flex items-center justify-center ${
                    i === 2 ? "transform rotate-3 scale-110 z-10" : ""
                  }`}
                >
                  <div className="text-center">
                    <div className="w-8 h-0.5 bg-gold-400 mx-auto mb-2 rounded-full" />
                    <BookOpen className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                    <p className="text-white text-[9px] font-medium">대본집 {i}</p>
                    <div className="w-6 h-0.5 bg-gold-500 mx-auto mt-2 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white text-center mb-3">
            DBOOK과 함께
            <br />
            대본집의 세계로
          </h2>
          <p className="text-navy-300 text-sm text-center max-w-sm mb-8">
            회원가입하고 다양한 혜택을 받아보세요
          </p>

          <div className="space-y-3 text-sm">
            {[
              "첫 구매 10% 할인 쿠폰 즉시 지급",
              "위시리스트 & 리뷰 기능 이용",
              "주문 내역 및 배송 추적",
              "맞춤 추천 서비스",
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <Check className="w-3 h-3 text-gold-400" />
                </div>
                <span className="text-navy-200">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side — Register Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background dark:bg-dark-bg overflow-y-auto">
        <div className="w-full max-w-md animate-fade-in-up">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-navy-700 dark:bg-gold-500">
              <BookOpen className="w-5 h-5 text-white dark:text-navy-900" />
            </div>
            <span className="text-2xl font-bold text-navy-800 dark:text-cream-100 tracking-tight">
              D<span className="text-gold-500">BOOK</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100 mb-1">
            회원가입
          </h1>
          <p className="text-sm text-muted dark:text-dark-muted mb-8">
            DBOOK 계정을 만들고 대본집의 세계를 탐험하세요
          </p>

          {/* Social Register */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FEE500] text-[#391B1B] font-semibold text-xs hover:bg-[#FDD800] transition-colors active:scale-[0.98]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.47 1.607 4.647 4.035 5.906l-.864 3.239a.5.5 0 00.77.527l3.751-2.5c.748.117 1.52.178 2.308.178 5.523 0 10-3.477 10-7.85S17.523 3 12 3z" />
              </svg>
              카카오
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#03C75A] text-white font-semibold text-xs hover:bg-[#02B350] transition-colors active:scale-[0.98]">
              <span className="text-sm font-black">N</span>
              네이버
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-navy-700 dark:text-dark-text font-semibold text-xs hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors active:scale-[0.98]">
              <Globe className="w-4 h-4" />
              Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-border-light dark:bg-dark-border" />
            <span className="text-xs text-muted dark:text-dark-muted">또는 이메일로 가입</span>
            <div className="flex-1 h-px bg-border-light dark:bg-dark-border" />
          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                이름
              </label>
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="이름을 입력하세요"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all"
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                이메일
              </label>
              <div className="relative">
                <input
                  id="reg-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                전화번호
              </label>
              <div className="relative">
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all"
                />
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                비밀번호
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => updateField("password", e.target.value)}
                  placeholder="8자 이상, 영문·숫자·특수문자 조합"
                  className="w-full pl-10 pr-12 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-navy-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 h-1 rounded-full transition-colors ${
                          i <= pwStrength.level ? pwStrength.color : "bg-navy-100 dark:bg-dark-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-muted dark:text-dark-muted">
                    비밀번호 강도: <span className="font-medium">{pwStrength.label}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirm-password" className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                비밀번호 확인
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => updateField("confirmPassword", e.target.value)}
                  placeholder="비밀번호를 다시 입력하세요"
                  className={`w-full pl-10 pr-12 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-all ${
                    formData.confirmPassword
                      ? passwordsMatch
                        ? "border-green-400"
                        : "border-red-400"
                      : "border-transparent focus:border-gold-400"
                  }`}
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-navy-600"
                >
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {formData.confirmPassword && !passwordsMatch && (
                <p className="text-[11px] text-red-500 mt-1">비밀번호가 일치하지 않습니다</p>
              )}
            </div>

            {/* Agreements */}
            <div className="p-4 rounded-xl bg-cream-100 dark:bg-dark-surface border border-border-light dark:border-dark-border space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreements.all}
                  onChange={toggleAll}
                  className="w-4 h-4 rounded border-border-light text-gold-500 focus:ring-gold-500 focus:ring-offset-0 cursor-pointer"
                />
                <span className="text-sm font-semibold text-navy-800 dark:text-cream-100">
                  전체 동의
                </span>
              </label>
              <div className="border-t border-border-light dark:border-dark-border" />
              {[
                { key: "terms" as const, label: "[필수] 이용약관 동의", required: true },
                { key: "privacy" as const, label: "[필수] 개인정보처리방침 동의", required: true },
                { key: "marketing" as const, label: "[선택] 마케팅 수신 동의", required: false },
              ].map((item) => (
                <label key={item.key} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreements[item.key]}
                    onChange={() => toggleAgreement(item.key)}
                    className="w-4 h-4 rounded border-border-light text-gold-500 focus:ring-gold-500 focus:ring-offset-0 cursor-pointer"
                  />
                  <span className="text-xs text-navy-600 dark:text-dark-muted">
                    {item.label}
                  </span>
                </label>
              ))}
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold text-sm transition-all active:scale-[0.98] shadow-lg shadow-navy-700/20 dark:shadow-gold-500/20"
            >
              회원가입
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-sm text-muted dark:text-dark-muted mt-8">
            이미 계정이 있으신가요?{" "}
            <Link
              href="/login"
              className="text-gold-600 dark:text-gold-400 hover:text-gold-700 font-semibold"
            >
              로그인
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
