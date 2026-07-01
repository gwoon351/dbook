"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  TrendingUp,
  Sparkles,
  Flame,
  Drama,
  Sword,
  Wand2,
  Heart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import BookCard from "@/components/features/BookCard";
import { mockBooks } from "@/data";

/* ───── Hero Slides ───── */
const heroSlides = [
  {
    id: 1,
    badge: "신규 출시",
    title: "눈물의 여왕\n대본집 Vol.1",
    description: "박지은 작가가 그려낸 극적인 사랑 이야기.\n해인과 현우의 감정선을 글로 만나보세요.",
    cta: "지금 구매하기",
    href: "/books/1",
    bgGradient: "from-navy-700 via-navy-800 to-navy-900",
  },
  {
    id: 2,
    badge: "베스트셀러",
    title: "도깨비\n대본집 세트",
    description: "900년을 살아온 도깨비와 도깨비 신부의\n아름답고 슬픈 사랑 이야기.",
    cta: "자세히 보기",
    href: "/books/2",
    bgGradient: "from-navy-800 via-navy-900 to-navy-950",
  },
  {
    id: 3,
    badge: "인기 급상승",
    title: "선재 업고 튀어\n대본집",
    description: "시간을 되돌려 사랑하는 사람을 구하려는\n타임슬립 로맨스 대본집.",
    cta: "지금 구매하기",
    href: "/books/12",
    bgGradient: "from-navy-900 via-navy-800 to-navy-700",
  },
];

/* ───── Genre Cards ───── */
const genreCards = [
  { genre: "로맨스", icon: Heart, color: "from-rose-400 to-pink-500", count: 48 },
  { genre: "스릴러", icon: Flame, color: "from-orange-400 to-red-500", count: 32 },
  { genre: "사극", icon: Sword, color: "from-amber-500 to-orange-600", count: 27 },
  { genre: "판타지", icon: Wand2, color: "from-violet-400 to-purple-500", count: 21 },
  { genre: "드라마", icon: Drama, color: "from-sky-400 to-blue-500", count: 56 },
  { genre: "코미디", icon: Sparkles, color: "from-emerald-400 to-teal-500", count: 18 },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const bestsellers = mockBooks.filter((b) => b.isBestseller);
  const newArrivals = mockBooks.filter((b) => b.isNew);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);

  const slide = heroSlides[currentSlide];

  return (
    <>
      {/* ─────── HERO SECTION ─────── */}
      <section className="relative overflow-hidden">
        <div
          className={`relative bg-gradient-to-br ${slide.bgGradient} transition-all duration-700`}
        >
          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-3xl" />
            <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-3xl" />
            <div className="absolute top-1/4 right-1/3 w-1 h-1 bg-gold-400/40 rounded-full" />
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-gold-300/30 rounded-full" />
            <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-gold-400/30 rounded-full" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div key={slide.id} className="animate-fade-in-up">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold mb-6">
                  <Sparkles className="w-3 h-3" />
                  {slide.badge}
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 whitespace-pre-line">
                  {slide.title}
                </h1>
                <p className="text-lg text-navy-200 leading-relaxed mb-8 whitespace-pre-line max-w-lg">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={slide.href}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-sm transition-all duration-300 active:scale-95 shadow-lg shadow-gold-500/25"
                  >
                    {slide.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/books"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-navy-500 hover:border-navy-400 text-white font-semibold text-sm transition-all duration-300 hover:bg-white/5"
                  >
                    전체 대본집 보기
                  </Link>
                </div>
              </div>

              {/* Book Visual */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="relative">
                  {/* Main Book */}
                  <div
                    key={`book-${slide.id}`}
                    className="relative w-64 h-80 rounded-2xl bg-gradient-to-br from-navy-500 to-navy-700 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 animate-fade-in"
                  >
                    <div className="absolute inset-4 border border-gold-500/30 rounded-xl flex flex-col items-center justify-center text-center p-6">
                      <div className="w-16 h-0.5 bg-gold-400 mb-6 rounded-full" />
                      <BookOpen className="w-10 h-10 text-gold-400 mb-4" />
                      <h3 className="text-white font-bold text-lg leading-tight mb-2">
                        {slide.title.split("\n")[0]}
                      </h3>
                      <p className="text-navy-300 text-xs">대본집</p>
                      <div className="w-10 h-0.5 bg-gold-500 mt-6 rounded-full" />
                    </div>
                  </div>
                  {/* Background Books */}
                  <div className="absolute -top-6 -left-12 w-48 h-64 rounded-xl bg-navy-600/40 -rotate-12 -z-10 blur-sm" />
                  <div className="absolute -bottom-4 -right-8 w-52 h-68 rounded-xl bg-navy-600/30 rotate-6 -z-10 blur-sm" />
                </div>
              </div>
            </div>

            {/* Slide Controls */}
            <div className="flex items-center gap-4 mt-12">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-navy-500 text-navy-300 hover:bg-white/10 transition-colors"
                aria-label="이전 슬라이드"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === currentSlide
                        ? "w-8 bg-gold-400"
                        : "w-1.5 bg-navy-500 hover:bg-navy-400"
                    }`}
                    aria-label={`슬라이드 ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-navy-500 text-navy-300 hover:bg-white/10 transition-colors"
                aria-label="다음 슬라이드"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── STATS BAR ─────── */}
      <section className="border-b border-border-light dark:border-dark-border bg-surface dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "2,400+", label: "대본집 보유" },
              { value: "150+", label: "작가 수록" },
              { value: "50,000+", label: "회원 수" },
              { value: "4.8", label: "평균 평점" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl lg:text-3xl font-bold text-gradient">
                  {stat.value}
                </p>
                <p className="text-xs text-muted dark:text-dark-muted mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── BESTSELLERS ─────── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-gold-500" />
                <span className="text-xs font-semibold text-gold-600 dark:text-gold-400 uppercase tracking-wider">
                  Best Sellers
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-navy-800 dark:text-cream-100">
                베스트셀러 대본집
              </h2>
            </div>
            <Link
              href="/books?sort=popular"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-navy-600 dark:text-dark-muted hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
            >
              전체 보기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {bestsellers.slice(0, 8).map((book, i) => (
              <BookCard key={book.id} book={book} index={i} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/books?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-600 dark:text-dark-muted hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
            >
              전체 보기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────── GENRE SECTION ─────── */}
      <section className="py-16 lg:py-20 bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold text-gold-400 uppercase tracking-wider">
              Browse by Genre
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mt-2">
              장르별 대본집 탐색
            </h2>
            <p className="text-navy-300 text-sm mt-3 max-w-md mx-auto">
              좋아하는 장르를 선택해 최고의 드라마 대본집을 만나보세요
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {genreCards.map((item, i) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.genre}
                  href={`/books?genre=${encodeURIComponent(item.genre)}`}
                  className={`group relative rounded-2xl bg-navy-700/50 hover:bg-navy-700 border border-navy-600/50 hover:border-navy-500 p-6 text-center transition-all duration-300 hover:-translate-y-1 animate-fade-in-up stagger-${Math.min(i + 1, 6)}`}
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">
                    {item.genre}
                  </h3>
                  <p className="text-navy-400 text-xs">{item.count}권</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────── NEW ARRIVALS ─────── */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-gold-500" />
                <span className="text-xs font-semibold text-gold-600 dark:text-gold-400 uppercase tracking-wider">
                  New Arrivals
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-navy-800 dark:text-cream-100">
                신규 입고 대본집
              </h2>
            </div>
            <Link
              href="/books?sort=newest"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-navy-600 dark:text-dark-muted hover:text-gold-600 dark:hover:text-gold-400 transition-colors"
            >
              전체 보기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {newArrivals.map((book, i) => (
              <BookCard key={book.id} book={book} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────── PROMOTION BANNER ─────── */}
      <section className="py-16 lg:py-20 bg-cream-100 dark:bg-dark-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-10 lg:p-16">
            {/* Decorative */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-gold-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gold-400/10 rounded-full blur-3xl" />

            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-300 text-xs font-semibold mb-4">
                  🎉 여름 특별 기획전
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                  김은숙 작가 특별전
                  <br />
                  <span className="text-gradient">전 작품 20% 할인</span>
                </h2>
                <p className="text-navy-200 mb-6 max-w-md">
                  도깨비, 미스터 션샤인, 태양의 후예까지.
                  <br />
                  김은숙 작가의 모든 대본집을 특별 할인가로 만나보세요.
                </p>
                <Link
                  href="/books?author=김은숙"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold text-sm transition-all duration-300 active:scale-95"
                >
                  기획전 보러가기
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="hidden lg:flex justify-center">
                <div className="flex gap-4 -rotate-6">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`w-36 h-48 rounded-xl bg-gradient-to-br from-navy-500 to-navy-600 shadow-xl border border-navy-400/20 flex items-center justify-center ${
                        i === 2 ? "transform rotate-3 scale-110" : ""
                      }`}
                    >
                      <div className="text-center">
                        <div className="w-8 h-0.5 bg-gold-400 mx-auto mb-2 rounded-full" />
                        <BookOpen className="w-6 h-6 text-gold-400 mx-auto mb-1" />
                        <p className="text-white text-[10px] font-medium">김은숙 작품</p>
                        <div className="w-6 h-0.5 bg-gold-500 mx-auto mt-2 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── CTA SECTION ─────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-navy-800 dark:text-cream-100 mb-4">
            드라마의 감동을,
            <br />
            대본으로 다시 만나다
          </h2>
          <p className="text-muted dark:text-dark-muted max-w-lg mx-auto mb-8">
            화면으로 느꼈던 감동을 활자로 다시 경험하세요.
            <br />
            배우의 호흡과 작가의 의도를 온전히 담은 대본집.
          </p>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold transition-all duration-300 active:scale-95 shadow-lg"
          >
            <BookOpen className="w-5 h-5" />
            대본집 둘러보기
          </Link>
        </div>
      </section>
    </>
  );
}
