"use client";

import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Tag,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCart();

  const shippingCost = totalPrice >= 30000 ? 0 : 3000;
  const finalTotal = totalPrice + shippingCost;

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <div className="bg-cream-100 dark:bg-dark-surface border-b border-border-light dark:border-dark-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-2 text-xs text-muted dark:text-dark-muted">
              <Link href="/" className="hover:text-navy-800 dark:hover:text-white transition-colors">홈</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-navy-800 dark:text-cream-100 font-medium">장바구니</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-32">
          <div className="w-20 h-20 rounded-2xl bg-cream-100 dark:bg-dark-surface flex items-center justify-center mb-6">
            <ShoppingBag className="w-10 h-10 text-muted dark:text-dark-muted" />
          </div>
          <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-2">
            장바구니가 비어있습니다
          </h2>
          <p className="text-sm text-muted dark:text-dark-muted mb-6">
            마음에 드는 대본집을 담아보세요!
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm hover:bg-navy-800 dark:hover:bg-gold-600 transition-all"
          >
            <BookOpen className="w-4 h-4" />
            대본집 둘러보기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-cream-100 dark:bg-dark-surface border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-muted dark:text-dark-muted">
            <Link href="/" className="hover:text-navy-800 dark:hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-navy-800 dark:text-cream-100 font-medium">장바구니</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-navy-800 dark:text-cream-100">
            장바구니
            <span className="text-gold-500 ml-2">({totalItems})</span>
          </h1>
          <button
            onClick={clearCart}
            className="text-xs text-muted dark:text-dark-muted hover:text-red-500 transition-colors"
          >
            전체 삭제
          </button>
        </div>

        <div className="lg:grid lg:grid-cols-[1fr_380px] gap-8">
          {/* ─── Cart Items ─── */}
          <div className="space-y-4 mb-8 lg:mb-0">
            {items.map((item) => {
              const discountPercent = item.book.discountPrice
                ? Math.round(
                    ((item.book.price - item.book.discountPrice) /
                      item.book.price) *
                      100
                  )
                : 0;
              const itemTotal =
                (item.book.discountPrice || item.book.price) * item.quantity;

              return (
                <div
                  key={item.book.id}
                  className="flex gap-5 p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border animate-fade-in"
                >
                  {/* Cover */}
                  <Link
                    href={`/books/${item.book.id}`}
                    className="shrink-0 w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center"
                  >
                    <div className="w-3/4 h-4/5 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 shadow-lg flex flex-col items-center justify-center p-3 text-center">
                      <div className="w-8 h-0.5 bg-gold-400 mb-2 rounded-full" />
                      <h4 className="text-white text-[10px] font-bold leading-snug">
                        {item.book.drama}
                      </h4>
                      <div className="w-5 h-0.5 bg-gold-500 mt-2 rounded-full" />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link href={`/books/${item.book.id}`}>
                          <h3 className="text-sm font-bold text-navy-800 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-400 transition-colors line-clamp-2">
                            {item.book.title}
                          </h3>
                        </Link>
                        <p className="text-xs text-muted dark:text-dark-muted mt-0.5">
                          {item.book.author} · {item.book.publisher}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.book.id)}
                        className="p-1.5 text-muted dark:text-dark-muted hover:text-red-500 transition-colors shrink-0"
                        aria-label="삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="mt-3 flex items-center gap-2">
                      {discountPercent > 0 && (
                        <span className="text-xs font-bold text-red-500">
                          {discountPercent}%
                        </span>
                      )}
                      <span className="text-base font-bold text-navy-800 dark:text-cream-100">
                        {(
                          item.book.discountPrice || item.book.price
                        ).toLocaleString()}
                        원
                      </span>
                      {item.book.discountPrice && (
                        <span className="text-xs text-muted line-through">
                          {item.book.price.toLocaleString()}원
                        </span>
                      )}
                    </div>

                    {/* Quantity */}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-border-light dark:border-dark-border rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item.book.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors disabled:opacity-30"
                          aria-label="수량 감소"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 py-2 text-xs font-semibold text-navy-800 dark:text-cream-100 min-w-[40px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.book.id, item.quantity + 1)
                          }
                          className="p-2 text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors"
                          aria-label="수량 증가"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-navy-800 dark:text-cream-100">
                        {itemTotal.toLocaleString()}원
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ─── Order Summary ─── */}
          <div>
            <div className="sticky top-32 space-y-4">
              {/* Coupon */}
              <div className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-3 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gold-500" />
                  할인 코드
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="코드 입력"
                    className="flex-1 px-3 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none transition-colors"
                  />
                  <button className="px-4 py-2.5 rounded-xl bg-navy-700 dark:bg-dark-border text-white text-xs font-semibold hover:bg-navy-800 transition-colors">
                    적용
                  </button>
                </div>
              </div>

              {/* Summary */}
              <div className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-4">
                  주문 요약
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted dark:text-dark-muted">
                      상품 금액
                    </span>
                    <span className="font-medium text-navy-800 dark:text-cream-100">
                      {totalPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted dark:text-dark-muted">
                      배송비
                    </span>
                    <span className="font-medium text-navy-800 dark:text-cream-100">
                      {shippingCost === 0 ? (
                        <span className="text-green-600 dark:text-green-400">무료</span>
                      ) : (
                        `${shippingCost.toLocaleString()}원`
                      )}
                    </span>
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-[11px] text-gold-600 dark:text-gold-400">
                      💡 {(30000 - totalPrice).toLocaleString()}원 더 담으면 무료배송!
                    </p>
                  )}
                  <div className="border-t border-border-light dark:border-dark-border pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-navy-800 dark:text-cream-100">
                        총 결제 금액
                      </span>
                      <span className="text-xl font-bold text-navy-800 dark:text-cream-100">
                        {finalTotal.toLocaleString()}
                        <span className="text-sm font-medium">원</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-sm transition-all active:scale-[0.98] shadow-lg shadow-gold-500/20"
              >
                주문하기
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-6 pt-2">
                <div className="flex items-center gap-1.5 text-[11px] text-muted dark:text-dark-muted">
                  <Truck className="w-3.5 h-3.5" />
                  빠른 배송
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-muted dark:text-dark-muted">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  안전 결제
                </div>
              </div>

              {/* Continue Shopping */}
              <Link
                href="/books"
                className="block text-center text-xs text-muted dark:text-dark-muted hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
              >
                ← 쇼핑 계속하기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
