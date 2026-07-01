"use client";

import Link from "next/link";
import { CheckCircle2, ShoppingBag, CreditCard, Calendar, Truck } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/hooks/useCart";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  const [orderInfo, setOrderInfo] = useState({ orderNumber: "", formattedDate: "" });

  useEffect(() => {
    // 주문 완료 시 장바구니 비우기
    clearCart();

    // 클라이언트 마운트 시점에 난수 및 날짜 계산
    const num = "DBOOK-2024-" + Math.floor(10000 + Math.random() * 90000);
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);
    const dateStr = `${deliveryDate.getMonth() + 1}월 ${deliveryDate.getDate()}일`;

    setOrderInfo({ orderNumber: num, formattedDate: dateStr });
  }, [clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center py-16">
      <div className="w-full max-w-md p-8 rounded-3xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-center shadow-xl animate-fade-in-up">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 dark:bg-green-500/10 mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>

        <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100 mb-2">
          주문이 완료되었습니다!
        </h1>
        <p className="text-sm text-muted dark:text-dark-muted mb-8">
          소중한 주문 감사합니다. 안전하게 포장하여 배송해 드리겠습니다.
        </p>

        {/* 주문 정보 상세 */}
        <div className="text-left bg-cream-100 dark:bg-dark-surface-hover rounded-2xl p-5 border border-border-light dark:border-dark-border space-y-3.5 mb-8 text-sm">
          <div className="flex justify-between">
            <span className="text-muted dark:text-dark-muted">주문 번호</span>
            <span className="font-bold text-navy-800 dark:text-cream-100 font-mono">{orderInfo.orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted dark:text-dark-muted">결제 수단</span>
            <span className="font-semibold text-navy-800 dark:text-cream-100 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-gold-500" />
              신용카드
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted dark:text-dark-muted">배송 예정일</span>
            <span className="font-semibold text-navy-800 dark:text-cream-100 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold-500" />
              {orderInfo.formattedDate} 도착 예정
            </span>
          </div>
        </div>

        {/* CTA 버튼 */}
        <div className="space-y-3">
          <Link
            href="/mypage"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold text-sm transition-all"
          >
            주문 내역 확인
          </Link>
          <Link
            href="/books"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-border-light dark:border-dark-border text-navy-700 dark:text-dark-text font-semibold text-sm hover:bg-cream-100 dark:hover:bg-dark-surface transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            쇼핑 계속하기
          </Link>
        </div>
      </div>
    </div>
  );
}
