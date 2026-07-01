"use client";

import Link from "next/link";
import { Package, ChevronRight, BookOpen } from "lucide-react";
import { mockOrders } from "@/data/mypage";
import { ORDER_STATUS_MAP } from "@/types/order";

export default function OrdersPage() {
  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-6">
        주문 내역
      </h2>

      {mockOrders.length === 0 ? (
        <div className="text-center py-20">
          <Package className="w-12 h-12 text-muted dark:text-dark-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-navy-800 dark:text-cream-100 mb-2">
            주문 내역이 없습니다
          </h3>
          <p className="text-sm text-muted dark:text-dark-muted mb-6">
            첫 대본집을 주문해보세요!
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-700 text-white text-sm font-medium"
          >
            <BookOpen className="w-4 h-4" />
            대본집 둘러보기
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {mockOrders.map((order) => {
            const statusInfo = ORDER_STATUS_MAP[order.status];
            return (
              <div
                key={order.id}
                className="rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border overflow-hidden"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between px-5 py-3.5 bg-cream-100 dark:bg-dark-surface-hover border-b border-border-light dark:border-dark-border">
                  <div className="flex items-center gap-4">
                    <p className="text-xs font-semibold text-navy-800 dark:text-cream-100">
                      {order.orderNumber}
                    </p>
                    <span className="text-xs text-muted dark:text-dark-muted">
                      {order.orderedAt}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold ${statusInfo.color} ${statusInfo.bgColor}`}
                  >
                    {statusInfo.label}
                  </span>
                </div>

                {/* Order Items */}
                <div className="p-5">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-4 ${
                        idx > 0 ? "mt-4 pt-4 border-t border-border-light dark:border-dark-border" : ""
                      }`}
                    >
                      <Link
                        href={`/books/${item.book.id}`}
                        className="shrink-0 w-16 h-20 rounded-lg overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center"
                      >
                        <div className="w-3/4 h-4/5 rounded bg-gradient-to-br from-navy-600 to-navy-800 flex flex-col items-center justify-center p-1">
                          <div className="w-5 h-px bg-gold-400 mb-1" />
                          <p className="text-white text-[7px] font-bold leading-tight text-center">
                            {item.book.drama}
                          </p>
                          <div className="w-4 h-px bg-gold-500 mt-1" />
                        </div>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/books/${item.book.id}`}>
                          <h4 className="text-sm font-semibold text-navy-800 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-400 transition-colors truncate">
                            {item.book.title}
                          </h4>
                        </Link>
                        <p className="text-xs text-muted dark:text-dark-muted mt-0.5">
                          {item.book.author} · 수량 {item.quantity}개
                        </p>
                      </div>
                      <p className="text-sm font-bold text-navy-800 dark:text-cream-100 shrink-0">
                        {item.price.toLocaleString()}원
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="flex items-center justify-between px-5 py-3.5 bg-cream-50 dark:bg-dark-surface border-t border-border-light dark:border-dark-border">
                  <p className="text-sm text-navy-800 dark:text-cream-100">
                    총 결제 금액{" "}
                    <span className="font-bold text-gold-600 dark:text-gold-400">
                      {order.totalPrice.toLocaleString()}원
                    </span>
                  </p>
                  <div className="flex gap-2">
                    {order.status === "delivered" && (
                      <button className="px-3 py-1.5 rounded-lg bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 text-xs font-semibold hover:bg-navy-800 dark:hover:bg-gold-600 transition-colors">
                        리뷰 작성
                      </button>
                    )}
                    <button className="px-3 py-1.5 rounded-lg border border-border-light dark:border-dark-border text-xs font-medium text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors">
                      주문 상세 <ChevronRight className="w-3 h-3 inline" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
