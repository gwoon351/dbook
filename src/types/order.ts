import { Book, Review } from "@/types";

// 주문 관련 타입
export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  totalPrice: number;
  shippingCost: number;
  status: OrderStatus;
  orderedAt: string;
  shippingAddress: string;
  paymentMethod: string;
}

export interface OrderItem {
  book: Book;
  quantity: number;
  price: number;
}

export type OrderStatus =
  | "payment_confirmed"
  | "preparing"
  | "shipping"
  | "delivered"
  | "cancelled";

export const ORDER_STATUS_MAP: Record<
  OrderStatus,
  { label: string; color: string; bgColor: string }
> = {
  payment_confirmed: {
    label: "결제 완료",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-500/10",
  },
  preparing: {
    label: "배송 준비중",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-500/10",
  },
  shipping: {
    label: "배송중",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-50 dark:bg-purple-500/10",
  },
  delivered: {
    label: "배송 완료",
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-500/10",
  },
  cancelled: {
    label: "주문 취소",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-500/10",
  },
};
