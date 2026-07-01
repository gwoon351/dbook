"use client";

import { useState } from "react";
import { Search, ShoppingBag, Eye, Truck, CheckCircle2, ChevronRight } from "lucide-react";
import { mockOrders } from "@/data/mypage";
import { ORDER_STATUS_MAP, OrderStatus } from "@/types/order";
import { Order } from "@/types/order";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchQuery, setSearchQuery] = useState("");

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.shippingAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.items.some((i) => i.book.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100">주문 관리</h1>
        <p className="text-xs text-muted dark:text-dark-muted mt-1">
          주문 내역을 검색하고 배송 상태를 직접 변경할 수 있습니다.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center max-w-md bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border rounded-xl px-3 py-2">
        <Search className="w-4 h-4 text-muted dark:text-dark-muted shrink-0 mr-2" />
        <input
          type="text"
          placeholder="주문 번호, 도서명, 배송지로 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-navy-800 dark:text-dark-text outline-none"
        />
      </div>

      {/* Orders Table */}
      <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[750px]">
            <thead>
              <tr className="border-b border-border-light dark:border-dark-border pb-3 text-muted">
                <th className="pb-3 font-semibold">주문 번호</th>
                <th className="pb-3 font-semibold">주문 날짜</th>
                <th className="pb-3 font-semibold">주문 도서 요약</th>
                <th className="pb-3 font-semibold">결제 금액</th>
                <th className="pb-3 font-semibold">배송지</th>
                <th className="pb-3 font-semibold text-center">주문 상태</th>
                <th className="pb-3 font-semibold text-center">배송 상태 변경</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const statusInfo = ORDER_STATUS_MAP[order.status];
                return (
                  <tr key={order.id} className="border-b border-border-light dark:border-dark-border last:border-0 hover:bg-cream-100/30 dark:hover:bg-dark-surface-hover/30 transition-colors">
                    <td className="py-4 font-semibold text-navy-800 dark:text-cream-100 font-mono">{order.orderNumber}</td>
                    <td className="py-4 text-navy-600 dark:text-dark-muted">{order.orderedAt}</td>
                    <td className="py-4 font-medium text-navy-800 dark:text-cream-100 max-w-[180px] truncate">
                      {order.items[0].book.title} {order.items.length > 1 ? `외 ${order.items.length - 1}건` : ""}
                    </td>
                    <td className="py-4 font-bold text-navy-800 dark:text-cream-100">{order.totalPrice.toLocaleString()}원</td>
                    <td className="py-4 text-navy-600 dark:text-dark-muted max-w-[200px] truncate" title={order.shippingAddress}>
                      {order.shippingAddress}
                    </td>
                    <td className="py-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusInfo.color} ${statusInfo.bgColor}`}>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => updateStatus(order.id, "preparing")}
                          disabled={order.status !== "payment_confirmed"}
                          className="px-2 py-1 bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[10px] font-bold rounded-lg disabled:opacity-20 hover:opacity-80 transition-opacity"
                        >
                          준비
                        </button>
                        <button
                          onClick={() => updateStatus(order.id, "shipping")}
                          disabled={order.status !== "preparing"}
                          className="px-2 py-1 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-bold rounded-lg disabled:opacity-20 hover:opacity-80 transition-opacity"
                        >
                          배송중
                        </button>
                        <button
                          onClick={() => updateStatus(order.id, "delivered")}
                          disabled={order.status !== "shipping"}
                          className="px-2 py-1 bg-green-100 dark:bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-bold rounded-lg disabled:opacity-20 hover:opacity-80 transition-opacity"
                        >
                          완료
                        </button>
                      </div>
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
