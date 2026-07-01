"use client";

import { Ticket, Copy, Check, Clock } from "lucide-react";
import { useState } from "react";

interface Coupon {
  id: string;
  code: string;
  name: string;
  discount: string;
  minOrder: number;
  expiresAt: string;
  isUsed: boolean;
}

const mockCoupons: Coupon[] = [
  {
    id: "c1",
    code: "WELCOME10",
    name: "첫 구매 할인",
    discount: "10% 할인",
    minOrder: 15000,
    expiresAt: "2025-12-31",
    isUsed: false,
  },
  {
    id: "c2",
    code: "SUMMER3000",
    name: "여름 특별 쿠폰",
    discount: "3,000원 할인",
    minOrder: 20000,
    expiresAt: "2025-08-31",
    isUsed: false,
  },
  {
    id: "c3",
    code: "REVIEW2000",
    name: "리뷰 감사 쿠폰",
    discount: "2,000원 할인",
    minOrder: 15000,
    expiresAt: "2025-07-15",
    isUsed: true,
  },
];

export default function CouponsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeCoupons = mockCoupons.filter((c) => !c.isUsed);
  const usedCoupons = mockCoupons.filter((c) => c.isUsed);

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-6">
        쿠폰함
        <span className="text-gold-500 ml-2">({activeCoupons.length})</span>
      </h2>

      {/* Active Coupons */}
      {activeCoupons.length > 0 && (
        <div className="space-y-3 mb-8">
          {activeCoupons.map((coupon) => (
            <div
              key={coupon.id}
              className="relative overflow-hidden rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border"
            >
              {/* Left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-gold-400 to-gold-600" />

              <div className="flex items-center gap-5 p-5 pl-6">
                <div className="shrink-0 w-14 h-14 rounded-xl bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center">
                  <Ticket className="w-7 h-7 text-gold-600 dark:text-gold-400" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-navy-800 dark:text-cream-100">
                    {coupon.discount}
                  </h3>
                  <p className="text-xs text-muted dark:text-dark-muted mt-0.5">
                    {coupon.name} · {coupon.minOrder.toLocaleString()}원 이상 구매 시
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Clock className="w-3 h-3 text-muted dark:text-dark-muted" />
                    <span className="text-[11px] text-muted dark:text-dark-muted">
                      {coupon.expiresAt}까지
                    </span>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-end gap-2">
                  <code className="text-xs font-mono font-bold text-navy-800 dark:text-cream-100 bg-cream-200 dark:bg-dark-surface-hover px-2.5 py-1 rounded-lg">
                    {coupon.code}
                  </code>
                  <button
                    onClick={() => copyCode(coupon.code, coupon.id)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95 ${
                      copiedId === coupon.id
                        ? "bg-green-500 text-white"
                        : "bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 hover:bg-navy-800 dark:hover:bg-gold-600"
                    }`}
                  >
                    {copiedId === coupon.id ? (
                      <>
                        <Check className="w-3 h-3" /> 복사됨
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> 복사
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Used Coupons */}
      {usedCoupons.length > 0 && (
        <>
          <h3 className="text-sm font-semibold text-muted dark:text-dark-muted mb-3">
            사용 완료
          </h3>
          <div className="space-y-3">
            {usedCoupons.map((coupon) => (
              <div
                key={coupon.id}
                className="relative overflow-hidden rounded-2xl bg-cream-100 dark:bg-dark-surface border border-border-light dark:border-dark-border opacity-50"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-navy-200 dark:bg-dark-border" />
                <div className="flex items-center gap-5 p-5 pl-6">
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-navy-100 dark:bg-dark-border flex items-center justify-center">
                    <Ticket className="w-7 h-7 text-muted dark:text-dark-muted" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-muted dark:text-dark-muted line-through">
                      {coupon.discount}
                    </h3>
                    <p className="text-xs text-muted dark:text-dark-muted mt-0.5">{coupon.name}</p>
                  </div>
                  <span className="text-xs font-semibold text-muted dark:text-dark-muted">사용 완료</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
