import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  쇼핑: [
    { label: "전체 대본집", href: "/books" },
    { label: "베스트셀러", href: "/books?sort=popular" },
    { label: "신규 입고", href: "/books?sort=newest" },
    { label: "할인 중", href: "/books?sale=true" },
  ],
  "고객 지원": [
    { label: "공지사항", href: "/notice" },
    { label: "자주 묻는 질문", href: "/faq" },
    { label: "1:1 문의", href: "/contact" },
    { label: "배송 안내", href: "/shipping" },
  ],
  "회사 정보": [
    { label: "DBOOK 소개", href: "/about" },
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "사업자 정보", href: "/business" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-800 dark:bg-navy-950 text-navy-200 mt-auto">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-gold-500">
                <BookOpen className="w-5 h-5 text-navy-900" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                D<span className="text-gold-400">BOOK</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-navy-300 mb-6 max-w-sm">
              한국 드라마의 감동을 대본집으로 다시 만나보세요.
              <br />
              명작 드라마의 대사와 감정을 온전히 담은
              <br />
              프리미엄 대본집 전문 서점입니다.
            </p>
            <div className="space-y-2.5 text-sm text-navy-300">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-500" />
                <span>02-1234-5678</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-500" />
                <span>help@dbook.kr</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>서울특별시 마포구 연남로 123</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-300 hover:text-gold-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-400">
            <p>© 2024 DBOOK. All rights reserved.</p>
            <p>
              상호명: (주)디북 | 대표: 홍길동 | 사업자등록번호: 123-45-67890
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
