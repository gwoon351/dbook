"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  Camera,
  Shield,
} from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "김디북",
    email: "dbook@email.com",
    phone: "010-1234-5678",
    address: "서울특별시 강남구 테헤란로 123, 4층 401호",
    zipcode: "06234",
  });
  const [saved, setSaved] = useState(false);

  const updateField = (field: string, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-6">
        회원 정보 수정
      </h2>

      <form onSubmit={handleSave} className="space-y-6 max-w-xl">
        {/* Avatar */}
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
              <User className="w-10 h-10 text-navy-900" />
            </div>
            <button
              type="button"
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-navy-700 dark:bg-dark-border text-white flex items-center justify-center shadow-md hover:bg-navy-800 transition-colors"
              aria-label="프로필 사진 변경"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h3 className="text-base font-bold text-navy-800 dark:text-cream-100">
              {profile.name}
            </h3>
            <p className="text-xs text-muted dark:text-dark-muted">
              가입일: 2024년 3월 15일
            </p>
          </div>
        </div>

        <div className="border-t border-border-light dark:border-dark-border" />

        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
            이름
          </label>
          <div className="relative">
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
            />
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          </div>
        </div>

        {/* Email (read-only) */}
        <div>
          <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
            이메일
          </label>
          <div className="relative">
            <input
              type="email"
              value={profile.email}
              disabled
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-200 dark:bg-dark-border text-sm text-muted dark:text-dark-muted cursor-not-allowed"
            />
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          </div>
          <p className="text-[11px] text-muted dark:text-dark-muted mt-1">
            이메일은 변경할 수 없습니다
          </p>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
            전화번호
          </label>
          <div className="relative">
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
            />
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
            기본 배송지
          </label>
          <div className="relative">
            <input
              type="text"
              value={profile.address}
              onChange={(e) => updateField("address", e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream-100 dark:bg-dark-surface border border-transparent focus:border-gold-400 focus:bg-white dark:focus:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
            />
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          </div>
        </div>

        <div className="border-t border-border-light dark:border-dark-border" />

        {/* Password Change */}
        <div className="p-5 rounded-2xl bg-cream-100 dark:bg-dark-surface border border-border-light dark:border-dark-border">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-5 h-5 text-gold-500" />
            <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100">
              비밀번호 변경
            </h3>
          </div>
          <p className="text-xs text-muted dark:text-dark-muted mb-3">
            보안을 위해 주기적으로 비밀번호를 변경해주세요
          </p>
          <button
            type="button"
            className="px-4 py-2 rounded-lg border border-border-light dark:border-dark-border text-xs font-medium text-navy-600 dark:text-dark-muted hover:bg-white dark:hover:bg-dark-surface-hover transition-colors"
          >
            비밀번호 변경하기
          </button>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all active:scale-[0.98] ${
            saved
              ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
              : "bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 hover:bg-navy-800 dark:hover:bg-gold-600 shadow-lg shadow-navy-700/20 dark:shadow-gold-500/20"
          }`}
        >
          <Save className="w-4 h-4" />
          {saved ? "저장 완료!" : "변경사항 저장"}
        </button>
      </form>

      {/* Account Danger Zone */}
      <div className="mt-12 max-w-xl">
        <div className="border-t border-border-light dark:border-dark-border pt-8">
          <h3 className="text-sm font-semibold text-red-500 mb-3">
            계정 삭제
          </h3>
          <p className="text-xs text-muted dark:text-dark-muted mb-4">
            계정을 삭제하면 모든 주문 내역, 리뷰, 위시리스트가 삭제되며 복구할 수 없습니다.
          </p>
          <button className="px-4 py-2 rounded-lg border border-red-200 dark:border-red-500/30 text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
            계정 삭제하기
          </button>
        </div>
      </div>
    </div>
  );
}
