"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  SlidersHorizontal,
  Grid3X3,
  List,
  ChevronDown,
  X,
  Search,
  BookOpen,
  Star,
  ShoppingBag,
  Heart,
} from "lucide-react";
import BookCard from "@/components/features/BookCard";
import { mockBooks, GENRES, BROADCASTERS } from "@/data";
import { Genre, SortOption, ViewMode, Book } from "@/types";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "popular", label: "인기순" },
  { value: "newest", label: "최신순" },
  { value: "price-low", label: "낮은 가격순" },
  { value: "price-high", label: "높은 가격순" },
  { value: "rating", label: "평점순" },
];

export default function BooksPage() {
  return (
    <Suspense fallback={<BooksPageSkeleton />}>
      <BooksContent />
    </Suspense>
  );
}

function BooksPageSkeleton() {
  return (
    <div className="min-h-screen">
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="h-5 w-32 bg-navy-600 rounded animate-pulse mb-3" />
          <div className="h-10 w-64 bg-navy-600 rounded animate-pulse" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border overflow-hidden">
              <div className="aspect-[3/4] bg-cream-200 dark:bg-dark-surface-hover animate-pulse" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-cream-200 dark:bg-dark-surface-hover rounded animate-pulse" />
                <div className="h-3 w-2/3 bg-cream-200 dark:bg-dark-surface-hover rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BooksContent() {
  const searchParams = useSearchParams();
  const genreParam = searchParams.get("genre") as Genre | null;

  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(genreParam);
  const [selectedBroadcaster, setSelectedBroadcaster] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredBooks = useMemo(() => {
    let books = [...mockBooks];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      books = books.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.drama.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.cast.some((c) => c.toLowerCase().includes(q))
      );
    }

    // Genre filter
    if (selectedGenre) {
      books = books.filter((b) => b.genre.includes(selectedGenre));
    }

    // Broadcaster filter
    if (selectedBroadcaster) {
      books = books.filter((b) => b.broadcaster === selectedBroadcaster);
    }

    // Sort
    switch (sortBy) {
      case "popular":
        books.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
        books.sort((a, b) => b.year - a.year);
        break;
      case "price-low":
        books.sort(
          (a, b) =>
            (a.discountPrice || a.price) - (b.discountPrice || b.price)
        );
        break;
      case "price-high":
        books.sort(
          (a, b) =>
            (b.discountPrice || b.price) - (a.discountPrice || a.price)
        );
        break;
      case "rating":
        books.sort((a, b) => b.rating - a.rating);
        break;
    }

    return books;
  }, [searchQuery, selectedGenre, selectedBroadcaster, sortBy]);

  const clearFilters = () => {
    setSelectedGenre(null);
    setSelectedBroadcaster(null);
    setSearchQuery("");
  };

  const hasFilters = selectedGenre || selectedBroadcaster || searchQuery;

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-navy-300 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">홈</Link>
            <span>/</span>
            <span className="text-gold-400">전체 대본집</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white">
            {selectedGenre ? `${selectedGenre} 대본집` : "전체 대본집"}
          </h1>
          <p className="text-navy-300 mt-2">
            총 {filteredBooks.length}개의 대본집
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr] gap-8">
          {/* ─── Sidebar Filters (Desktop) ─── */}
          <aside className="hidden lg:block">
            <div className="sticky top-32 space-y-6">
              {/* Search */}
              <div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none focus:border-gold-400 transition-colors"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                </div>
              </div>

              {/* Genre */}
              <div>
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-3">
                  장르
                </h3>
                <div className="space-y-1">
                  {GENRES.map((genre) => (
                    <button
                      key={genre}
                      onClick={() =>
                        setSelectedGenre(selectedGenre === genre ? null : genre)
                      }
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedGenre === genre
                          ? "bg-navy-700 text-white font-medium"
                          : "text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface"
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Broadcaster */}
              <div>
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-3">
                  방송사
                </h3>
                <div className="space-y-1">
                  {BROADCASTERS.map((bc) => (
                    <button
                      key={bc}
                      onClick={() =>
                        setSelectedBroadcaster(
                          selectedBroadcaster === bc ? null : bc
                        )
                      }
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedBroadcaster === bc
                          ? "bg-navy-700 text-white font-medium"
                          : "text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface"
                      }`}
                    >
                      {bc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="w-full py-2.5 rounded-xl border border-border-light dark:border-dark-border text-sm font-medium text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface transition-colors"
                >
                  필터 초기화
                </button>
              )}
            </div>
          </aside>

          {/* ─── Main Content ─── */}
          <div>
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-border-light dark:border-dark-border">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm font-medium text-navy-700 dark:text-dark-text"
              >
                <SlidersHorizontal className="w-4 h-4" />
                필터
                {hasFilters && (
                  <span className="w-2 h-2 bg-gold-500 rounded-full" />
                )}
              </button>

              {/* Active Filters (Desktop) */}
              <div className="hidden lg:flex items-center gap-2 flex-wrap">
                {selectedGenre && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-100 dark:bg-dark-surface text-xs font-medium text-navy-700 dark:text-dark-text">
                    {selectedGenre}
                    <button onClick={() => setSelectedGenre(null)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedBroadcaster && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-100 dark:bg-dark-surface text-xs font-medium text-navy-700 dark:text-dark-text">
                    {selectedBroadcaster}
                    <button onClick={() => setSelectedBroadcaster(null)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none pl-3 pr-8 py-2 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-700 dark:text-dark-text outline-none cursor-pointer"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
                </div>

                {/* View Mode */}
                <div className="hidden sm:flex items-center bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors ${
                      viewMode === "grid"
                        ? "bg-navy-700 text-white"
                        : "text-navy-400 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover"
                    }`}
                    aria-label="그리드 뷰"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition-colors ${
                      viewMode === "list"
                        ? "bg-navy-700 text-white"
                        : "text-navy-400 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover"
                    }`}
                    aria-label="리스트 뷰"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Filters Panel */}
            {filterOpen && (
              <div className="lg:hidden mb-6 p-4 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border animate-slide-down">
                <div className="space-y-5">
                  {/* Search */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="검색..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover text-sm text-navy-800 dark:text-dark-text placeholder:text-muted outline-none"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  </div>

                  {/* Genre chips */}
                  <div>
                    <h4 className="text-xs font-semibold text-navy-800 dark:text-cream-100 mb-2">장르</h4>
                    <div className="flex flex-wrap gap-2">
                      {GENRES.map((genre) => (
                        <button
                          key={genre}
                          onClick={() =>
                            setSelectedGenre(selectedGenre === genre ? null : genre)
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            selectedGenre === genre
                              ? "bg-navy-700 text-white"
                              : "bg-cream-100 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted"
                          }`}
                        >
                          {genre}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Broadcaster chips */}
                  <div>
                    <h4 className="text-xs font-semibold text-navy-800 dark:text-cream-100 mb-2">방송사</h4>
                    <div className="flex flex-wrap gap-2">
                      {BROADCASTERS.map((bc) => (
                        <button
                          key={bc}
                          onClick={() =>
                            setSelectedBroadcaster(selectedBroadcaster === bc ? null : bc)
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                            selectedBroadcaster === bc
                              ? "bg-navy-700 text-white"
                              : "bg-cream-100 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted"
                          }`}
                        >
                          {bc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {hasFilters && (
                    <button
                      onClick={clearFilters}
                      className="w-full py-2.5 rounded-xl border border-border-light dark:border-dark-border text-xs font-medium text-navy-600 dark:text-dark-muted"
                    >
                      필터 초기화
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Book Grid / List */}
            {filteredBooks.length === 0 ? (
              <div className="text-center py-20">
                <BookOpen className="w-12 h-12 text-muted dark:text-dark-muted mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-navy-800 dark:text-cream-100 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-sm text-muted dark:text-dark-muted mb-4">
                  다른 키워드나 필터로 검색해보세요
                </p>
                <button
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-xl bg-navy-700 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
                >
                  필터 초기화
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 lg:gap-6">
                {filteredBooks.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBooks.map((book, i) => (
                  <BookListItem key={book.id} book={book} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── List View Item ─── */
function BookListItem({ book, index }: { book: Book; index: number }) {
  const { addItem } = useCart();
  const discountPercent = book.discountPrice
    ? Math.round(((book.price - book.discountPrice) / book.price) * 100)
    : 0;

  return (
    <div
      className={`group flex gap-5 p-4 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 animate-fade-in-up stagger-${Math.min((index % 6) + 1, 6)}`}
    >
      {/* Cover */}
      <Link
        href={`/books/${book.id}`}
        className="shrink-0 w-24 sm:w-32 aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-800 dark:to-navy-900 flex items-center justify-center"
      >
        <div className="w-3/4 h-4/5 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 shadow-lg flex flex-col items-center justify-center p-3 text-center book-cover">
          <div className="w-8 h-0.5 bg-gold-400 mb-2 rounded-full" />
          <h4 className="text-white text-[10px] font-bold leading-snug">{book.drama}</h4>
          <div className="w-5 h-0.5 bg-gold-500 mt-2 rounded-full" />
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {book.genre.map((g) => (
            <span
              key={g}
              className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-cream-200 dark:bg-dark-surface-hover text-navy-600 dark:text-dark-muted"
            >
              {g}
            </span>
          ))}
          {book.isBestseller && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-gold-500 text-navy-900 rounded-md">
              베스트
            </span>
          )}
        </div>
        <Link href={`/books/${book.id}`}>
          <h3 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-0.5 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors truncate">
            {book.title}
          </h3>
        </Link>
        <p className="text-xs text-muted dark:text-dark-muted mb-2">
          {book.author} · {book.broadcaster} · {book.year}
        </p>
        <p className="text-xs text-navy-500 dark:text-dark-muted line-clamp-2 mb-3 hidden sm:block">
          {book.description}
        </p>

        <div className="flex items-center gap-3">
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
            {book.rating} ({book.reviewCount})
          </span>
        </div>
      </div>

      {/* Price & Actions */}
      <div className="shrink-0 flex flex-col items-end justify-between">
        <div className="text-right">
          {discountPercent > 0 && (
            <span className="text-xs font-bold text-red-500 mr-1">{discountPercent}%</span>
          )}
          {book.discountPrice ? (
            <>
              <p className="text-xs text-muted line-through">{book.price.toLocaleString()}원</p>
              <p className="text-lg font-bold text-navy-800 dark:text-cream-100">
                {book.discountPrice.toLocaleString()}
                <span className="text-sm">원</span>
              </p>
            </>
          ) : (
            <p className="text-lg font-bold text-navy-800 dark:text-cream-100">
              {book.price.toLocaleString()}
              <span className="text-sm">원</span>
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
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
  );
}
