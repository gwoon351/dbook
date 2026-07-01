"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "주문/결제",
    title: "",
    content: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 문의 접수 처리 성공 피드백 토글
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-navy-800 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="flex items-center gap-2 text-navy-300 text-sm mb-3">
            <Link href="/" className="hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gold-400">고객센터</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white flex items-center gap-3">
            고객센터
          </h1>
          <p className="text-navy-300 mt-2">
            궁금한 점이 있거나 도움이 필요하신가요? 1:1 문의를 남겨주시면 신속하게 답변해 드리겠습니다.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column: Contact Info */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
              <h2 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-6">
                연락처 정보
              </h2>
              <div className="space-y-4 text-sm text-navy-600 dark:text-dark-muted">
                <div className="flex items-start gap-3">
                  <Phone className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-800 dark:text-cream-100">고객행복센터</p>
                    <p className="mt-0.5">02-1234-5678</p>
                    <p className="text-[11px] text-muted mt-0.5">평일 09:00 - 18:00 (점심시간 12:00 - 13:00)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-800 dark:text-cream-100">이메일 문의</p>
                    <p className="mt-0.5">help@dbook.kr</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-800 dark:text-cream-100">회사 주소</p>
                    <p className="mt-0.5">서울특별시 마포구 연남로 123</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-cream-100 dark:bg-dark-surface border border-border-light dark:border-dark-border">
              <h3 className="text-sm font-bold text-navy-800 dark:text-cream-100 mb-2">
                자주 묻는 질문 먼저 찾아보기
              </h3>
              <p className="text-xs text-muted dark:text-dark-muted mb-4 leading-relaxed">
                문의를 남기시기 전에 FAQ를 확인해 보세요. 대부분의 궁금증을 더 신속하게 해결하실 수 있습니다.
              </p>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 dark:text-gold-400 hover:text-gold-700"
              >
                FAQ 바로가기 <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Right/Middle Column: Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="p-8 rounded-3xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border text-center shadow-md animate-fade-in py-16">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 dark:bg-green-500/10 mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-navy-800 dark:text-cream-100 mb-2">
                  문의가 접수되었습니다!
                </h2>
                <p className="text-sm text-muted dark:text-dark-muted mb-6 max-w-sm mx-auto">
                  접수해주신 문의사항은 담당자가 확인 후, 영업일 기준 24시간 이내에 기재해주신 이메일로 답변해 드리겠습니다.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-navy-700 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                >
                  새로운 문의하기
                </button>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm">
                <h2 className="text-lg font-bold text-navy-800 dark:text-cream-100 mb-6">
                  1:1 문의 작성
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                        작성자 성함
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                        이메일 주소 (답변 수신용)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                      문의 분류
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all cursor-pointer"
                    >
                      {["주문/결제", "배송 관련", "대본집 상품 문의", "오류 및 건의사항", "기타 문의"].map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                      문의 제목
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                      문의 내용
                    </label>
                    <textarea
                      rows={6}
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      required
                      placeholder="자세한 문의 내용을 입력해주세요. 상세하게 남겨주실수록 더 정확한 안내가 가능합니다."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-semibold text-sm transition-all active:scale-[0.98] shadow-lg shadow-navy-700/20"
                  >
                    <Send className="w-4 h-4" />
                    문의 보내기
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
