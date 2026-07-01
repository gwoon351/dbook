import Link from "next/link";
import { Heart, BookOpen, User } from "lucide-react";

export default function WishlistStandalonePage() {
  return (
    <div className="min-h-screen">
      <div className="bg-cream-100 dark:bg-dark-surface border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-muted dark:text-dark-muted">
            <Link href="/" className="hover:text-navy-800 dark:hover:text-white transition-colors">홈</Link>
            <span>/</span>
            <span className="text-navy-800 dark:text-cream-100 font-medium">위시리스트</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-32">
        <div className="w-20 h-20 rounded-2xl bg-cream-100 dark:bg-dark-surface flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-muted dark:text-dark-muted" />
        </div>
        <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-2">
          로그인이 필요합니다
        </h2>
        <p className="text-sm text-muted dark:text-dark-muted mb-6 text-center max-w-sm">
          위시리스트를 이용하시려면 로그인해주세요.
          <br />
          마음에 드는 대본집을 찜하고 한눈에 관리하세요!
        </p>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-700 dark:bg-gold-500 text-white dark:text-navy-900 font-semibold text-sm hover:bg-navy-800 dark:hover:bg-gold-600 transition-all"
          >
            <User className="w-4 h-4" />
            로그인
          </Link>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border-light dark:border-dark-border text-navy-700 dark:text-dark-text font-semibold text-sm hover:bg-cream-100 dark:hover:bg-dark-surface transition-all"
          >
            <BookOpen className="w-4 h-4" />
            둘러보기
          </Link>
        </div>
      </div>
    </div>
  );
}
