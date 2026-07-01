import { Order } from "@/types/order";
import { mockBooks } from "@/data";

export const mockOrders: Order[] = [
  {
    id: "ord-1",
    orderNumber: "DBOOK-2024-00127",
    items: [
      { book: mockBooks[0], quantity: 1, price: 25200 },
      { book: mockBooks[6], quantity: 1, price: 29700 },
    ],
    totalPrice: 54900,
    shippingCost: 0,
    status: "delivered",
    orderedAt: "2024-06-20",
    shippingAddress: "서울특별시 강남구 테헤란로 123, 4층 401호",
    paymentMethod: "신용카드 (국민 ****1234)",
  },
  {
    id: "ord-2",
    orderNumber: "DBOOK-2024-00198",
    items: [
      { book: mockBooks[1], quantity: 1, price: 31500 },
    ],
    totalPrice: 31500,
    shippingCost: 0,
    status: "shipping",
    orderedAt: "2024-07-15",
    shippingAddress: "서울특별시 마포구 연남로 45, 2층",
    paymentMethod: "카카오페이",
  },
  {
    id: "ord-3",
    orderNumber: "DBOOK-2024-00234",
    items: [
      { book: mockBooks[10], quantity: 2, price: 52200 },
      { book: mockBooks[4], quantity: 1, price: 22500 },
    ],
    totalPrice: 74700,
    shippingCost: 0,
    status: "preparing",
    orderedAt: "2024-08-01",
    shippingAddress: "경기도 성남시 분당구 판교역로 235",
    paymentMethod: "토스페이",
  },
];

export const mockWishlist = [mockBooks[3], mockBooks[5], mockBooks[8], mockBooks[9]];

export const mockUserReviews = [
  {
    id: "ur1",
    bookId: "1",
    book: mockBooks[0],
    userId: "current-user",
    userName: "김디북",
    rating: 5,
    content:
      "대사 하나하나가 정말 주옥같아요. 드라마를 다시 보는 것 같은 느낌! 해인이와 현우의 감정선을 글로 읽으니 더 깊이 느껴집니다. 소장 가치 200%!",
    createdAt: "2024-07-20",
    helpful: 45,
  },
  {
    id: "ur2",
    bookId: "7",
    book: mockBooks[6],
    userId: "current-user",
    userName: "김디북",
    rating: 4,
    content:
      "사랑의 불시착 대본을 읽으면서 다시 한번 감동받았습니다. 다만 Vol.2도 빨리 나왔으면 좋겠어요. 북한 사투리 대사들이 특히 재미있었습니다.",
    createdAt: "2024-08-05",
    helpful: 32,
  },
];
