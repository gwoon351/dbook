"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2, BookOpen } from "lucide-react";
import { mockWishlist } from "@/data/mypage";
import { useCart } from "@/hooks/useCart";
import { Book } from "@/types";
import { useState } from "react";

export default function WishlistPage() {
  const { addItem } = useCart();
  const [items, setItems] = useState<Book[]>(mockWishlist);

  const removeFromWishlist = (bookId: string) => {
    setItems((prev) => prev.filter((b) => b.id !== bookId));
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100">
          위시리스트
          <span className="text-gold-500 ml-2">({items.length})</span>
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-12 h-12 text-muted dark:text-dark-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-navy-800 dark:text-cream-100 mb-2">
            위시리스트가 비어있습니다
          </h3>
          <p className="text-sm text-muted dark:text-dark-muted mb-6">
            마음에 드는 대본집을 찜해보세요!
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((book) => {
            const discountPercent = book.discountPrice
              ? Math.round(((book.price - book.discountPrice) / book.price) * 100)
              : 0;

            return (
              <div
                key={book.id}
                className="flex gap-4 p-4 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border group hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
              >
                <Link
                  href={`/books/${book.id}`}
                  className="shrink-0 w-20 aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center"
                >
                  <div className="w-3/4 h-4/5 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 shadow-lg flex flex-col items-center justify-center p-2 text-center">
                    <div className="w-6 h-px bg-gold-400 mb-1 rounded-full" />
                    <p className="text-white text-[8px] font-bold leading-tight">
                      {book.drama}
                    </p>
                    <div className="w-5 h-px bg-gold-500 mt-1 rounded-full" />
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-1 mb-1">
                    {book.genre.slice(0, 2).map((g) => (
                      <span
                        key={g}
                        className="px-1.5 py-0.5 text-[9px] font-medium rounded bg-cream-200 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <Link href={`/books/${book.id}`}>
                    <h3 className="text-sm font-bold text-navy-800 dark:text-cream-100 truncate group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors">
                      {book.title}
                    </h3>
                  </Link>
                  <p className="text-[11px] text-muted dark:text-dark-muted mt-0.5">
                    {book.author} · {book.year}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    {discountPercent > 0 && (
                      <span className="text-xs font-bold text-red-500">{discountPercent}%</span>
                    )}
                    <span className="text-sm font-bold text-navy-800 dark:text-cream-100">
                      {(book.discountPrice || book.price).toLocaleString()}원
                    </span>
                    {book.discountPrice && (
                      <span className="text-[11px] text-muted line-through">
                        {book.price.toLocaleString()}원
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => addItem(book)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 text-xs font-semibold hover:bg-navy-800 dark:hover:bg-gold-600 transition-all active:scale-95"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      담기
                    </button>
                    <button
                      onClick={() => removeFromWishlist(book.id)}
                      className="p-1.5 rounded-lg text-muted dark:text-dark-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                      aria-label="위시리스트에서 제거"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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
