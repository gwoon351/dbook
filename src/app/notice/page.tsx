"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, ChevronDown, Bell, Calendar } from "lucide-react";

interface Notice {
  id: string;
  title: string;
  date: string;
  content: string;
  isImportant?: boolean;
}

const mockNotices: Notice[] = [
  {
    id: "n-1",
    title: "[공지] DBOOK 론칭 기념 첫 구매 할인 쿠폰 이벤트 안내",
    date: "2024-06-01",
    isImportant: true,
    content: `안녕하세요, 드라마 대본집 전문 서점 DBOOK입니다!
    
DBOOK 서비스 론칭을 기념하여 신규 회원가입을 하시는 모든 분들께 '첫 구매 10% 할인 쿠폰'을 즉시 지급해 드립니다.
    
• 쿠폰 혜택: 대본집 전체 상품 대상 10% 즉시 할인
• 발급 방법: 회원가입 완료 시 마이페이지 > 쿠폰함으로 자동 지급
• 유효 기간: 발급일로부터 30일 이내
    
많은 참여와 관심 부탁드립니다. 감사합니다!`,
  },
  {
    id: "n-2",
    title: "[안내] 여름 휴가 기간 배송 일정 안내",
    date: "2024-07-25",
    content: `안녕하세요, DBOOK입니다.
    
여름 배송 물량 및 택배사 휴무로 인해 다음과 같이 배송 일정이 일시적으로 조정됩니다.
    
• 배송 마감: 2024년 8월 1일(목) 오후 2시 주문건까지 당일 발송
• 발송 중단: 2024년 8월 2일(금) ~ 8월 5일(월)
• 배송 재개: 2024년 8월 6일(화)부터 순차 발송
    
휴가 기간 동안에도 주문은 정상적으로 접수되오니, 이용에 차질 없으시길 바랍니다. 감사합니다.`,
  },
  {
    id: "n-3",
    title: "[신간] '눈물의 여왕' 대본집 입고 및 바로배송 시작",
    date: "2024-06-15",
    content: `독자 여러분들의 뜨거운 사랑을 받은 '눈물의 여왕' 대본집 Vol.1이 입고되어 드디어 판매를 시작합니다!
    
박지은 작가의 섬세한 지문과 명대사를 고스란히 담은 고급 양장본으로 준비되었습니다. 지금 구매하시면 당일 발송 혜택으로 빠르게 만나보실 수 있습니다.`,
  },
  {
    id: "n-4",
    title: "[안내] 네이버페이 결제 장애 복구 안내",
    date: "2024-06-10",
    content: `2024년 6월 10일 오전 발생했던 네이버페이 결제 오류 현상이 현재 정상적으로 복구되었습니다.
    
이용에 불편을 드려 대단히 죄송하며, 더욱 안정적인 서비스 제공을 위해 최선을 다하겠습니다.`,
  },
];

export default function NoticePage() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleNotice = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-navy-300 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gold-400">공지사항</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white flex items-center gap-3">
            <Bell className="w-8 h-8 text-gold-500 shrink-0" />
            공지사항
          </h1>
          <p className="text-navy-300 mt-2">
            DBOOK의 새로운 소식과 안내 사항을 확인하세요.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-4">
          {mockNotices.map((notice) => {
            const isOpen = openId === notice.id;
            return (
              <div
                key={notice.id}
                className="rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border overflow-hidden transition-all duration-300"
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleNotice(notice.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {notice.isImportant && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-md">
                          중요
                        </span>
                      )}
                      <span className="text-xs text-muted dark:text-dark-muted flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {notice.date}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-navy-800 dark:text-cream-100 truncate">
                      {notice.title}
                    </h3>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 text-gold-500 shrink-0 transform rotate-180 transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-navy-400 dark:text-dark-muted shrink-0 transition-transform duration-300" />
                  )}
                </button>

                {/* Content Panel */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-border-light dark:border-dark-border bg-cream-50 dark:bg-dark-surface animate-fade-in">
                    <pre className="text-sm text-navy-600 dark:text-dark-muted whitespace-pre-wrap font-sans leading-relaxed">
                      {notice.content}
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
