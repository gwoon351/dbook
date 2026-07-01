"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  BookOpen,
  Calendar,
  Building2,
  Users,
  Hash,
  FileText,
  ChevronRight,
  ThumbsUp,
  Share2,
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { mockBooks, mockReviews } from "@/data";
import { useCart } from "@/hooks/useCart";
import BookCard from "@/components/features/BookCard";
import RatingStars from "@/components/ui/RatingStars";
import { Book } from "@/types";
import { useRouter } from "next/navigation";

export default function BookDetailClient({ book }: { book: Book }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");

  const reviews = mockReviews.filter((r) => r.bookId === book.id);
  const relatedBooks = mockBooks
    .filter(
      (b) =>
        b.id !== book.id &&
        (b.author === book.author ||
          b.genre.some((g) => book.genre.includes(g)))
    )
    .slice(0, 4);

  const discountPercent = book.discountPrice
    ? Math.round(((book.price - book.discountPrice) / book.price) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(book);
    }
  };

  const handleDirectBuy = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(book);
    }
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-cream-100 dark:bg-dark-surface border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-muted dark:text-dark-muted">
            <Link href="/" className="hover:text-navy-800 dark:hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/books" className="hover:text-navy-800 dark:hover:text-white transition-colors">전체 대본집</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-navy-800 dark:text-cream-100 font-medium">{book.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* ─── Left: Book Cover ─── */}
          <div className="animate-fade-in-up">
            <div className="sticky top-32">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center shadow-xl p-6">
                {book.coverImage && !book.coverImage.includes("book-") ? (
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-3/5 h-11/12 rounded-lg object-cover shadow-2xl transition-transform duration-500 hover:scale-102"
                  />
                ) : (
                  <div className="book-cover w-3/5 h-4/5 rounded-xl bg-gradient-to-br from-navy-600 to-navy-800 dark:from-navy-500 dark:to-navy-700 shadow-2xl flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-0.5 bg-gold-400 mb-6 rounded-full" />
                    <BookOpen className="w-12 h-12 text-gold-400 mb-4" />
                    <h2 className="text-white text-xl font-bold leading-tight mb-2">
                      {book.drama}
                    </h2>
                    <p className="text-navy-200 text-xs mb-1">대본집</p>
                    <p className="text-gold-400 text-xs font-medium">{book.author}</p>
                    <div className="w-12 h-0.5 bg-gold-500 mt-6 rounded-full" />
                  </div>
                )}
              </div>

              {/* Badges */}
              <div className="flex gap-2 mt-4">
                {book.isBestseller && (
                  <span className="px-3 py-1.5 text-xs font-bold bg-gold-500 text-navy-900 rounded-full">
                    🏆 베스트셀러
                  </span>
                )}
                {book.isNew && (
                  <span className="px-3 py-1.5 text-xs font-bold bg-navy-700 text-white rounded-full">
                    ✨ NEW
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* ─── Right: Book Info ─── */}
          <div className="animate-fade-in-up stagger-2">
            {/* Genre Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {book.genre.map((g) => (
                <Link
                  key={g}
                  href={`/books?genre=${encodeURIComponent(g)}`}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-cream-200 dark:bg-dark-surface text-navy-600 dark:text-dark-muted hover:bg-cream-300 dark:hover:bg-dark-surface-hover transition-colors"
                >
                  {g}
                </Link>
              ))}
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-navy-100 dark:bg-dark-surface text-navy-600 dark:text-dark-muted">
                {book.broadcaster}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl lg:text-3xl font-bold text-navy-800 dark:text-cream-100 mb-2">
              {book.title}
            </h1>
            <p className="text-muted dark:text-dark-muted text-sm mb-4">
              {book.author} 지음 · {book.publisher} 출판
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <RatingStars rating={book.rating} size="md" showValue reviewCount={book.reviewCount} />
            </div>

            {/* Price */}
            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-dark-surface border border-border-light dark:border-dark-border mb-6">
              <div className="flex items-end gap-3 mb-1">
                {discountPercent > 0 && (
                  <span className="text-2xl font-bold text-red-500">
                    {discountPercent}%
                  </span>
                )}
                <span className="text-3xl font-bold text-navy-800 dark:text-cream-100">
                  {(book.discountPrice || book.price).toLocaleString()}
                  <span className="text-lg font-medium">원</span>
                </span>
              </div>
              {book.discountPrice && (
                <p className="text-sm text-muted line-through">
                  정가 {book.price.toLocaleString()}원
                </p>
              )}
            </div>

            {/* Book Details */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: Calendar, label: "출간일", value: book.publishDate },
                { icon: FileText, label: "페이지", value: `${book.pageCount}쪽` },
                { icon: Building2, label: "출판사", value: book.publisher },
                { icon: Hash, label: "ISBN", value: book.isbn },
                { icon: Users, label: "출연", value: book.cast.slice(0, 3).join(", ") },
                { icon: BookOpen, label: "방영", value: `${book.year}년 · ${book.broadcaster}` },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border"
                >
                  <item.icon className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] text-muted dark:text-dark-muted uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-xs font-medium text-navy-800 dark:text-cream-100">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity + Cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-border-light dark:border-dark-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                  aria-label="수량 감소"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-3 text-sm font-semibold text-navy-800 dark:text-cream-100 min-w-[50px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                  aria-label="수량 증가"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-muted dark:text-dark-muted">
                재고 {book.stockCount}개
              </p>
            </div>

             <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-navy-700 dark:border-gold-500 text-navy-700 dark:text-gold-500 hover:bg-cream-100 dark:hover:bg-dark-surface-hover font-semibold text-sm transition-all active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4" />
                장바구니 담기
              </button>
              <button
                onClick={handleDirectBuy}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold text-sm transition-all active:scale-[0.98] shadow-lg shadow-gold-500/25"
              >
                바로 구매
              </button>
              <button className="p-3.5 rounded-xl border border-border-light dark:border-dark-border text-navy-500 dark:text-dark-muted hover:text-red-400 hover:border-red-200 transition-all">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-3.5 rounded-xl border border-border-light dark:border-dark-border text-navy-500 dark:text-dark-muted hover:text-navy-700 dark:hover:text-white transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-3 p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
              {[
                { icon: Truck, text: "오늘 주문 시 내일 도착 (서울/경기)" },
                { icon: ShieldCheck, text: "정품 보장 · 안전 포장 배송" },
                { icon: RotateCcw, text: "수령 후 7일 이내 교환/반품 가능" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-gold-500 shrink-0" />
                  <p className="text-xs text-navy-600 dark:text-dark-muted">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─── Tabs: Description / Reviews ─── */}
        <div className="mt-16 lg:mt-20">
          <div className="flex border-b border-border-light dark:border-dark-border">
            <button
              onClick={() => setActiveTab("description")}
              className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all ${
                activeTab === "description"
                  ? "border-gold-500 text-navy-800 dark:text-cream-100"
                  : "border-transparent text-muted dark:text-dark-muted hover:text-navy-600"
              }`}
            >
              상세 설명
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all ${
                activeTab === "reviews"
                  ? "border-gold-500 text-navy-800 dark:text-cream-100"
                  : "border-transparent text-muted dark:text-dark-muted hover:text-navy-600"
              }`}
            >
              리뷰 ({reviews.length})
            </button>
          </div>

          <div className="py-8">
            {activeTab === "description" ? (
              <div className="prose prose-sm max-w-none dark:prose-invert animate-fade-in">
                <h3 className="text-lg font-bold text-navy-800 dark:text-cream-100 mb-4">
                  작품 소개
                </h3>
                <p className="text-navy-600 dark:text-dark-muted leading-relaxed mb-6">
                  {book.description}
                </p>
                <h4 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-3">
                  이 대본집의 특징
                </h4>
                <ul className="space-y-2 text-navy-600 dark:text-dark-muted text-sm">
                  <li>• 작가의 원본 대본을 충실히 수록</li>
                  <li>• 지문, 대사, 연출 지시가 모두 포함된 완전판</li>
                  <li>• 작가 인터뷰 및 제작 비하인드 수록</li>
                  <li>• 명대사 하이라이트 및 인덱스 제공</li>
                  <li>• 고급 용지 사용, 소장 가치가 높은 양장본</li>
                </ul>
              </div>
            ) : (
              <div className="animate-fade-in">
                {/* Rating Summary */}
                <div className="flex items-center gap-8 p-6 rounded-2xl bg-cream-100 dark:bg-dark-surface mb-8">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-navy-800 dark:text-cream-100">
                      {book.rating}
                    </p>
                    <RatingStars rating={book.rating} size="md" />
                    <p className="text-xs text-muted dark:text-dark-muted mt-1">
                      {book.reviewCount}개 리뷰
                    </p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => {
                      const count = reviews.filter(
                        (r) => Math.round(r.rating) === star
                      ).length;
                      const pct =
                        reviews.length > 0
                          ? (count / reviews.length) * 100
                          : 0;
                      return (
                        <div key={star} className="flex items-center gap-2">
                          <span className="text-xs text-muted dark:text-dark-muted w-4">
                            {star}
                          </span>
                          <Star className="w-3 h-3 star-filled fill-current" />
                          <div className="flex-1 h-2 rounded-full bg-navy-100 dark:bg-dark-border overflow-hidden">
                            <div
                              className="h-full bg-gold-400 rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted dark:text-dark-muted w-6 text-right">
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Review List */}
                <div className="space-y-4">
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <div
                        key={review.id}
                        className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-navy-100 dark:bg-dark-border flex items-center justify-center text-xs font-bold text-navy-600 dark:text-dark-muted">
                              {review.userName.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-navy-800 dark:text-cream-100">
                                {review.userName}
                              </p>
                              <p className="text-[11px] text-muted dark:text-dark-muted">
                                {review.createdAt}
                              </p>
                            </div>
                          </div>
                          <RatingStars rating={review.rating} size="sm" />
                        </div>
                        <p className="text-sm text-navy-600 dark:text-dark-muted leading-relaxed">
                          {review.content}
                        </p>
                        <div className="mt-3 flex items-center gap-1.5">
                          <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs text-muted dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors">
                            <ThumbsUp className="w-3 h-3" />
                            도움됨 ({review.helpful})
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-muted dark:text-dark-muted text-sm">
                        아직 리뷰가 없습니다. 첫 번째 리뷰를 작성해보세요!
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ─── Related Books ─── */}
        {relatedBooks.length > 0 && (
          <section className="mt-16 lg:mt-20">
            <h2 className="text-xl lg:text-2xl font-bold text-navy-800 dark:text-cream-100 mb-8">
              관련 대본집 추천
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-6">
              {relatedBooks.map((b, i) => (
                <BookCard key={b.id} book={b} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
