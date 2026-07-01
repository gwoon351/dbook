"use client";

import {
  TrendingUp,
  ShoppingBag,
  BookOpen,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { mockOrders } from "@/data/mypage";
import { ORDER_STATUS_MAP } from "@/types/order";

export default function AdminDashboardPage() {
  const summaryCards = [
    {
      title: "오늘 매출액",
      value: "1,245,000원",
      change: "+12.5%",
      isPositive: true,
      icon: TrendingUp,
      color: "from-emerald-400 to-teal-500",
    },
    {
      title: "누적 주문수",
      value: "348건",
      change: "+8.2%",
      isPositive: true,
      icon: ShoppingBag,
      color: "from-blue-400 to-indigo-500",
    },
    {
      title: "등록 도서수",
      value: "12권",
      change: "신규 3권 입고",
      isPositive: true,
      icon: BookOpen,
      color: "from-amber-400 to-orange-500",
    },
    {
      title: "신규 회원수",
      value: "1,420명",
      change: "-2.4%",
      isPositive: false,
      icon: Users,
      color: "from-rose-400 to-pink-500",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100">대시보드</h1>
        <p className="text-xs text-muted dark:text-dark-muted mt-1">오늘 하루 서비스의 지표를 요약해 보여줍니다.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm flex items-center justify-between"
            >
              <div className="space-y-2">
                <p className="text-xs text-muted dark:text-dark-muted font-medium">{card.title}</p>
                <p className="text-xl font-bold text-navy-800 dark:text-cream-100">{card.value}</p>
                <div className="flex items-center gap-1">
                  {card.isPositive ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
                  )}
                  <span
                    className={`text-[11px] font-bold ${
                      card.isPositive ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {card.change}
                  </span>
                  <span className="text-[10px] text-muted">전일 대비</span>
                </div>
              </div>
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Graphs Placeholder */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sales Chart Container */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-navy-800 dark:text-cream-100">최근 주간 매출 추이</h2>
            <span className="text-xs text-muted">단위: 만원</span>
          </div>
          {/* Custom CSS Bar Graph */}
          <div className="h-48 flex items-end justify-between gap-3 pt-4">
            {[
              { day: "월", val: 40, height: "h-[40%]" },
              { day: "화", val: 55, height: "h-[55%]" },
              { day: "수", val: 35, height: "h-[35%]" },
              { day: "목", val: 80, height: "h-[80%]" },
              { day: "금", val: 95, height: "h-[95%]" },
              { day: "토", val: 120, height: "h-[100%]" },
              { day: "일", val: 70, height: "h-[70%]" },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div
                  className={`w-full ${bar.height} rounded-t-lg bg-navy-700 dark:bg-gold-500 transition-all duration-500 hover:opacity-80 relative group cursor-pointer`}
                >
                  {/* Tooltip */}
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-900 text-white text-[10px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {bar.val}만원
                  </span>
                </div>
                <span className="text-xs text-muted font-medium">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Center / Quick Stats */}
        <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-navy-800 dark:text-cream-100 mb-4">실시간 주문 현황</h2>
            <div className="space-y-4">
              {[
                { time: "방금 전", desc: "김*현 님 외 1건 주문 결제 완료", price: "50,400원" },
                { time: "10분 전", desc: "도깨비 대본집 세트 출고 준비 완료", price: "31,500원" },
                { time: "1시간 전", desc: "박*연 님 1:1 고객센터 신규 문의 등록", price: "대기" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 text-xs">
                  <Clock className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-navy-800 dark:text-cream-100 truncate">{item.desc}</p>
                    <p className="text-[10px] text-muted mt-0.5">{item.time}</p>
                  </div>
                  <span className="font-bold text-navy-800 dark:text-cream-100 shrink-0">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/admin/orders"
            className="flex items-center justify-center gap-1.5 mt-6 pt-4 border-t border-border-light dark:border-dark-border text-xs font-bold text-gold-600 hover:text-gold-700"
          >
            주문 관리 바로가기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold text-navy-800 dark:text-cream-100">최근 들어온 주문</h2>
          <Link
            href="/admin/orders"
            className="text-xs text-gold-600 hover:text-gold-700 font-semibold"
          >
            전체 주문 목록
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-border-light dark:border-dark-border pb-3 text-muted">
                <th className="pb-3 font-semibold">주문 번호</th>
                <th className="pb-3 font-semibold">주문 일자</th>
                <th className="pb-3 font-semibold">주문 상품 요약</th>
                <th className="pb-3 font-semibold">결제 금액</th>
                <th className="pb-3 font-semibold">결제 수단</th>
                <th className="pb-3 font-semibold">주문 상태</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order) => {
                const statusInfo = ORDER_STATUS_MAP[order.status];
                return (
                  <tr key={order.id} className="border-b border-border-light dark:border-dark-border last:border-0 hover:bg-cream-100/50 dark:hover:bg-dark-surface-hover/50 transition-colors">
                    <td className="py-3.5 font-semibold text-navy-800 dark:text-cream-100 font-mono">{order.orderNumber}</td>
                    <td className="py-3.5 text-navy-600 dark:text-dark-muted">{order.orderedAt}</td>
                    <td className="py-3.5 text-navy-800 dark:text-cream-100 font-medium truncate max-w-[200px]">
                      {order.items[0].book.title} {order.items.length > 1 ? `외 ${order.items.length - 1}건` : ""}
                    </td>
                    <td className="py-3.5 font-bold text-navy-800 dark:text-cream-100">{order.totalPrice.toLocaleString()}원</td>
                    <td className="py-3.5 text-navy-600 dark:text-dark-muted">{order.paymentMethod}</td>
                    <td className="py-3.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusInfo.color} ${statusInfo.bgColor}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
