"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ChevronDown, HelpCircle, Search } from "lucide-react";

interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const faqCategories = ["전체", "주문/결제", "배송", "취소/반품", "회원정보"];

const mockFAQs: FAQ[] = [
  {
    id: "f-1",
    category: "주문/결제",
    question: "결제 수단은 어떤 것들이 있나요?",
    answer: "신용카드(체크카드 포함) 결제뿐만 아니라, 카카오페이, 네이버페이, 토스페이, 휴대폰 소액 결제, 그리고 무통장 입금을 지원하고 있습니다. 원하시는 결제 방법을 주문 창에서 편하게 선택하여 결제하실 수 있습니다.",
  },
  {
    id: "f-2",
    category: "배송",
    question: "배송비는 얼마인가요?",
    answer: "총 주문 금액이 30,000원 이상인 경우 배송비는 무료입니다. 30,000원 미만인 경우 기본 배송비 3,000원이 부과됩니다. (도서 산간 지역의 경우 추가 금액이 발생할 수 있습니다.)",
  },
  {
    id: "f-3",
    category: "배송",
    question: "주문 후 배송까지 얼마나 걸리나요?",
    answer: "평일 오후 2시 이전 주문 완료 건은 당일 출고되어 평균적으로 서울/경기 지역은 1~2일, 그 외 지역은 2~3일 이내에 수령이 가능합니다. (택배사 사정이나 공휴일 등에 따라 지연될 수 있습니다.)",
  },
  {
    id: "f-4",
    category: "취소/반품",
    question: "대본집을 교환하거나 반품하고 싶어요.",
    answer: "상품 수령 후 7일 이내에 교환/반품 신청이 가능합니다. 단, 책의 래핑 비닐을 훼손하거나 상품 가치가 파손된 경우에는 반품이 제한될 수 있습니다. 반품 배송비는 단순 변심인 경우 왕복 배송비(6,000원)가 발생하며, 상품 불량의 경우는 무료로 처리됩니다.",
  },
  {
    id: "f-5",
    category: "회원정보",
    question: "회원탈퇴는 어떻게 하나요?",
    answer: "로그인 후 마이페이지 > 회원 정보 메뉴의 최하단에 있는 '계정 삭제하기' 버튼을 통해 탈퇴가 가능합니다. 탈퇴 시 보유하셨던 주문 내역, 리뷰, 위시리스트 정보는 모두 영구 삭제되므로 유의해 주시기 바랍니다.",
  },
  {
    id: "f-6",
    category: "주문/결제",
    question: "쿠폰은 어떻게 사용하나요?",
    answer: "쿠폰은 주문서 작성(checkout) 페이지의 우측 '할인 코드' 입력창에 쿠폰 코드를 입력하고 '적용' 버튼을 누르시면 즉시 할인이 적용됩니다. 하나의 주문에는 한 개의 쿠폰만 사용 가능합니다.",
  },
  {
    id: "f-7",
    category: "배송",
    question: "해외 배송도 가능한가요?",
    answer: "현재 DBOOK은 국내 배송 서비스만 지원하고 있습니다. 해외 거주 고객님들을 위한 글로벌 직배송 서비스는 향후 고도화 단계에서 추가될 예정입니다.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("전체");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFAQs = mockFAQs.filter((faq) => {
    const matchesCategory = activeCategory === "전체" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-navy-300 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gold-400">자주 묻는 질문</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-gold-500 shrink-0" />
            자주 묻는 질문
          </h1>
          <p className="text-navy-300 mt-2">
            궁금한 점이 있으신가요? 카테고리별로 빠르게 해결해 보세요.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <input
            type="text"
            placeholder="궁금한 내용을 입력해보세요..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400 transition-colors shadow-sm"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-navy-700 text-white"
                  : "bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        {filteredFAQs.length === 0 ? (
          <div className="text-center py-20 bg-surface dark:bg-dark-surface rounded-2xl border border-border-light dark:border-dark-border">
            <HelpCircle className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-base font-bold text-navy-800 dark:text-cream-100">
              일치하는 질문을 찾을 수 없습니다
            </h3>
            <p className="text-xs text-muted mt-1">다른 검색어를 입력하거나 필터를 적용해보세요.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFAQs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-gold-600 dark:text-gold-400 bg-gold-50 dark:bg-gold-500/10 px-2.5 py-1 rounded-md shrink-0">
                        {faq.category}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-navy-800 dark:text-cream-100">
                        {faq.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 text-gold-500 shrink-0 transform rotate-180 transition-transform" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-navy-400 dark:text-dark-muted shrink-0 transition-transform" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-border-light dark:border-dark-border bg-cream-50 dark:bg-dark-surface animate-fade-in">
                      <p className="text-sm text-navy-600 dark:text-dark-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
