"use client";

import Link from "next/link";
import { Star, Edit3, Trash2, MessageSquare, ThumbsUp } from "lucide-react";
import { mockUserReviews } from "@/data/mypage";
import RatingStars from "@/components/ui/RatingStars";

export default function ReviewsPage() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100">
          리뷰 관리
          <span className="text-gold-500 ml-2">({mockUserReviews.length})</span>
        </h2>
      </div>

      {mockUserReviews.length === 0 ? (
        <div className="text-center py-20">
          <MessageSquare className="w-12 h-12 text-muted dark:text-dark-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-navy-800 dark:text-cream-100 mb-2">
            작성한 리뷰가 없습니다
          </h3>
          <p className="text-sm text-muted dark:text-dark-muted">
            대본집을 읽고 리뷰를 남겨보세요!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockUserReviews.map((review) => (
            <div
              key={review.id}
              className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border"
            >
              {/* Book Info */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border-light dark:border-dark-border">
                <Link
                  href={`/books/${review.bookId}`}
                  className="shrink-0 w-12 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center"
                >
                  <div className="w-3/4 h-4/5 rounded bg-gradient-to-br from-navy-600 to-navy-800 flex flex-col items-center justify-center p-1">
                    <div className="w-4 h-px bg-gold-400 mb-0.5" />
                    <p className="text-white text-[6px] font-bold leading-tight text-center">
                      {review.book.drama}
                    </p>
                    <div className="w-3 h-px bg-gold-500 mt-0.5" />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/books/${review.bookId}`}>
                    <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-400 transition-colors truncate">
                      {review.book.title}
                    </h3>
                  </Link>
                  <p className="text-[11px] text-muted dark:text-dark-muted">
                    {review.book.author}
                  </p>
                </div>
                <span className="text-xs text-muted dark:text-dark-muted shrink-0">
                  {review.createdAt}
                </span>
              </div>

              {/* Review Content */}
              <div className="mb-4">
                <RatingStars rating={review.rating} size="sm" showValue />
                <p className="text-sm text-navy-600 dark:text-dark-muted leading-relaxed mt-2.5">
                  {review.content}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-muted dark:text-dark-muted">
                  <ThumbsUp className="w-3 h-3" />
                  도움됨 {review.helpful}
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors">
                    <Edit3 className="w-3 h-3" />
                    수정
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <Trash2 className="w-3 h-3" />
                    삭제
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
