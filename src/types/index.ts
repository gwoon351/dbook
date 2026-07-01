// ===== 대본집 관련 타입 =====

export interface Book {
  id: string;
  title: string;
  drama: string;
  author: string;
  publisher: string;
  publishDate: string;
  pageCount: number;
  isbn: string;
  price: number;
  discountPrice?: number;
  coverImage: string;
  images: string[];
  genre: Genre[];
  broadcaster: string;
  year: number;
  cast: string[];
  rating: number;
  reviewCount: number;
  description: string;
  inStock: boolean;
  stockCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
}

export type Genre =
  | "로맨스"
  | "스릴러"
  | "사극"
  | "판타지"
  | "드라마"
  | "코미디"
  | "액션"
  | "미스터리"
  | "SF"
  | "가족";

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  content: string;
  createdAt: string;
  helpful: number;
}

// ===== 장바구니 관련 타입 =====

export interface CartItem {
  book: Book;
  quantity: number;
}

// ===== 사용자 관련 타입 =====

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ===== 필터 관련 타입 =====

export interface FilterOptions {
  genre?: Genre;
  broadcaster?: string;
  yearRange?: [number, number];
  priceRange?: [number, number];
  sortBy: SortOption;
}

export type SortOption = "popular" | "newest" | "price-low" | "price-high" | "rating";

export type ViewMode = "grid" | "list";
