"use client";

import Link from "next/link";
import { Star, Heart, ShoppingBag } from "lucide-react";
import { Book } from "@/types";
import { useCart } from "@/hooks/useCart";

interface BookCardProps {
  book: Book;
  index?: number;
}

export default function BookCard({ book, index = 0 }: BookCardProps) {
  const { addItem } = useCart();
  const discountPercent = book.discountPrice
    ? Math.round(((book.price - book.discountPrice) / book.price) * 100)
    : 0;

  return (
    <div
      className={`group relative animate-fade-in-up stagger-${Math.min(index % 6 + 1, 6)}`}
    >
      <div className="relative rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border overflow-hidden transition-all duration-500 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1">
        {/* Cover Image */}
        <Link href={`/books/${book.id}`} className="block relative overflow-hidden aspect-[3/4]">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center p-4">
            {book.coverImage && !book.coverImage.includes("book-") ? (
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-4/5 h-11/12 rounded-lg object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="book-cover w-3/4 h-5/6 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 dark:from-navy-500 dark:to-navy-700 shadow-lg flex flex-col items-center justify-center p-4 text-center">
                <div className="w-10 h-0.5 bg-gold-400 mb-3 rounded-full" />
                <h3 className="text-white text-sm font-bold leading-snug mb-1">
                  {book.drama}
                </h3>
                <p className="text-navy-200 text-[10px]">대본집</p>
                <div className="w-6 h-0.5 bg-gold-500 mt-3 rounded-full" />
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {book.isBestseller && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-gold-500 text-navy-900 rounded-full">
                베스트
              </span>
            )}
            {book.isNew && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-navy-700 text-white rounded-full">
                NEW
              </span>
            )}
            {discountPercent > 0 && (
              <span className="px-2.5 py-1 text-[10px] font-bold bg-red-500 text-white rounded-full">
                {discountPercent}%
              </span>
            )}
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <span className="px-5 py-2 bg-white/95 dark:bg-dark-surface/95 rounded-full text-xs font-semibold text-navy-800 dark:text-dark-text shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
              자세히 보기
            </span>
          </div>
        </Link>

        {/* Info */}
        <div className="p-4">
          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {book.genre.slice(0, 2).map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-cream-200 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted"
              >
                {g}
              </span>
            ))}
            <span className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-cream-200 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted">
              {book.broadcaster}
            </span>
          </div>

          {/* Title */}
          <Link href={`/books/${book.id}`}>
            <h3 className="text-sm font-bold text-navy-800 dark:text-cream-100 line-clamp-2 mb-1 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
              {book.title}
            </h3>
          </Link>
          <p className="text-xs text-muted dark:text-dark-muted mb-2.5">
            {book.author} · {book.year}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3 h-3 ${
                    star <= Math.round(book.rating)
                      ? "star-filled fill-current"
                      : "star-empty"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-muted dark:text-dark-muted">
              ({book.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end justify-between">
            <div>
              {book.discountPrice ? (
                <>
                  <p className="text-xs text-muted dark:text-dark-muted line-through">
                    {book.price.toLocaleString()}원
                  </p>
                  <p className="text-base font-bold text-navy-800 dark:text-cream-100">
                    {book.discountPrice.toLocaleString()}
                    <span className="text-sm font-medium">원</span>
                  </p>
                </>
              ) : (
                <p className="text-base font-bold text-navy-800 dark:text-cream-100">
                  {book.price.toLocaleString()}
                  <span className="text-sm font-medium">원</span>
                </p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-1.5">
              <button
                className="p-2 rounded-lg text-navy-400 dark:text-dark-muted hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                aria-label="위시리스트에 추가"
              >
                <Heart className="w-4 h-4" />
              </button>
              <button
                onClick={() => addItem(book)}
                className="p-2 rounded-lg bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 hover:bg-navy-800 dark:hover:bg-gold-600 transition-all active:scale-95"
                aria-label="장바구니에 추가"
              >
                <ShoppingBag className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
