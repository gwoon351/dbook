"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Phone,
  MapPin,
  CreditCard,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
  Ticket,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";

declare global {
  interface Window {
    daum: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCart();

  const [shippingInfo, setShippingInfo] = useState({
    recipient: "김디북",
    phone: "010-1234-5678",
    zipcode: "06234",
    address: "서울특별시 강남구 테헤란로 123",
    detailAddress: "4층 401호",
    memo: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [agreed, setAgreed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // 결제 수단별 세부 상태값
  const [cardInfo, setCardInfo] = useState({ number: "", expiry: "", cvc: "", password: "" });
  const [transferInfo, setTransferInfo] = useState({ bank: "국민은행", depositor: "김디북" });
  const [phoneInfo, setPhoneInfo] = useState({ carrier: "SKT", number: "" });

  // Daum 우편번호 스크립트 로드
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.async = true;
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handlePostcode = () => {
    if (window.daum && window.daum.Postcode) {
      new window.daum.Postcode({
        oncomplete: function (data: any) {
          let fullAddress = data.address;
          let extraAddress = "";

          if (data.addressType === "R") {
            if (data.bname !== "") {
              extraAddress += data.bname;
            }
            if (data.buildingName !== "") {
              extraAddress += extraAddress !== "" ? `, ${data.buildingName}` : data.buildingName;
            }
            fullAddress += extraAddress !== "" ? ` (${extraAddress})` : "";
          }

          setShippingInfo((prev) => ({
            ...prev,
            zipcode: data.zonecode,
            address: fullAddress,
            detailAddress: "", // 주소 변경 시 상세주소 리셋
          }));
        },
      }).open();
    } else {
      alert("우편번호 서비스 스크립트가 아직 로드되지 않았습니다. 잠시 후 다시 시도해 주세요.");
    }
  };

  const shippingCost = totalPrice >= 30000 ? 0 : 3000;
  const discount = 0; // 쿠폰 할인 등 확장 가능
  const finalTotal = totalPrice + shippingCost - discount;

  const { clearCart } = useCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert("결제 진행을 위해 구매 조건 및 약관에 동의해주세요.");
      return;
    }

    // 신용카드 결제 시 가상 유효성 검증
    if (paymentMethod === "card") {
      const numOnly = cardInfo.number.replace(/\D/g, "");
      if (numOnly.length < 15 || numOnly.length > 16) {
        alert("올바른 신용카드 번호 15~16자리를 입력해주세요.");
        return;
      }
      if (cardInfo.expiry.length < 4) {
        alert("올바른 카드 유효기간(MM/YY)을 입력해주세요.");
        return;
      }
      if (cardInfo.cvc.length < 3) {
        alert("올바른 CVC 3자리를 입력해주세요.");
        return;
      }
    }

    // 휴대폰 결제 검증
    if (paymentMethod === "phone") {
      const phoneOnly = phoneInfo.number.replace(/\D/g, "");
      if (phoneOnly.length < 10 || phoneOnly.length > 11) {
        alert("올바른 휴대폰 번호를 입력해주세요.");
        return;
      }
    }

    setIsProcessing(true);

    // 2초간 결제 승인 시뮬레이션
    setTimeout(() => {
      setIsProcessing(false);
      clearCart(); // 결제 완료 후 장바구니 비우기
      router.push("/checkout/success");
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center py-20">
        <ShoppingBag className="w-16 h-16 text-muted mx-auto mb-4" />
        <h2 className="text-xl font-bold text-navy-800 dark:text-cream-100 mb-2">
          결제할 상품이 없습니다
        </h2>
        <Link
          href="/books"
          className="px-5 py-2.5 rounded-xl bg-navy-700 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
        >
          대본집 보러가기
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      {/* Breadcrumb */}
      <div className="bg-cream-100 dark:bg-dark-surface border-b border-border-light dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-muted dark:text-dark-muted">
            <Link href="/" className="hover:text-navy-800 dark:hover:text-white transition-colors">홈</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/cart" className="hover:text-navy-800 dark:hover:text-white transition-colors">장바구니</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-navy-800 dark:text-cream-100 font-medium">주문/결제</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <h1 className="text-2xl lg:text-3xl font-bold text-navy-800 dark:text-cream-100 mb-8">
          주문 / 결제
        </h1>

        <form onSubmit={handleSubmit} className="lg:grid lg:grid-cols-[1fr_400px] gap-8">
          <div className="space-y-6">
            {/* 1. 주문자 정보 */}
            <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
              <h2 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-4 flex items-center gap-2">
                <User className="w-4 h-4 text-gold-500" />
                주문자 정보
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted dark:text-dark-muted font-medium mb-1">이름</p>
                  <p className="text-sm font-semibold text-navy-800 dark:text-cream-100">김디북</p>
                </div>
                <div>
                  <p className="text-xs text-muted dark:text-dark-muted font-medium mb-1">연락처</p>
                  <p className="text-sm font-semibold text-navy-800 dark:text-cream-100">010-1234-5678</p>
                </div>
              </div>
            </div>

            {/* 2. 배송 정보 */}
            <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
              <h2 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500" />
                배송지 정보
              </h2>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                      수령인
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.recipient}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, recipient: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                      연락처
                    </label>
                    <input
                      type="tel"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                    주소
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="우편번호"
                      value={shippingInfo.zipcode}
                      readOnly
                      className="w-28 px-3.5 py-2.5 rounded-xl bg-cream-200 dark:bg-dark-surface-hover text-sm text-navy-800 dark:text-cream-100 outline-none"
                    />
                    <button
                      type="button"
                      onClick={handlePostcode}
                      className="px-4 py-2.5 rounded-xl bg-navy-700 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                    >
                      우편번호 찾기
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="기본 주소"
                    value={shippingInfo.address}
                    readOnly
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-200 dark:bg-dark-surface-hover text-sm text-navy-800 dark:text-cream-100 outline-none mb-2"
                  />
                  <input
                    type="text"
                    placeholder="상세 주소"
                    value={shippingInfo.detailAddress}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, detailAddress: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy-700 dark:text-cream-200 mb-1.5">
                    배송 요청사항 (선택)
                  </label>
                  <input
                    type="text"
                    placeholder="예: 문 앞에 놓아주세요"
                    value={shippingInfo.memo}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, memo: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 focus:bg-white text-sm text-navy-800 dark:text-dark-text outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* 3. 결제 수단 */}
            <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
              <h2 className="text-base font-bold text-navy-800 dark:text-cream-100 mb-4 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-gold-500" />
                결제 수단 선택
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: "card", label: "신용/체크카드" },
                  { id: "kakao", label: "카카오페이" },
                  { id: "naver", label: "네이버페이" },
                  { id: "toss", label: "토스페이" },
                  { id: "phone", label: "휴대폰 결제" },
                  { id: "transfer", label: "무통장 입금" },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center justify-center p-3.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      paymentMethod === method.id
                        ? "border-gold-500 bg-gold-50 text-navy-800 dark:bg-gold-500/10 dark:text-cream-100"
                        : "border-border-light dark:border-dark-border text-navy-600 dark:text-dark-muted hover:bg-cream-100 dark:hover:bg-dark-surface-hover"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment_method"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="sr-only"
                    />
                    {method.label}
                  </label>
                ))}
              </div>

              {/* 3.1. 결제 수단별 상세 정보 입력 */}
              <div className="mt-4 border-t border-border-light dark:border-dark-border pt-4">
                {paymentMethod === "card" && (
                  <div className="space-y-3.5 bg-cream-50 dark:bg-dark-surface-hover/30 p-4 rounded-xl border border-dashed border-border-light dark:border-dark-border">
                    <p className="text-xs font-bold text-navy-800 dark:text-cream-100">카드 정보 입력</p>
                    <div className="space-y-3">
                      <div>
                        <input
                          type="text"
                          placeholder="카드번호 (16자리)"
                          maxLength={19}
                          value={cardInfo.number}
                          onChange={(e) => {
                            // 4자리마다 하이픈 자동 추가 포맷팅
                            const value = e.target.value.replace(/\D/g, "").replace(/(\d{4})(?=\d)/g, "$1-");
                            setCardInfo({ ...cardInfo, number: value });
                          }}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400 transition-all"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          maxLength={5}
                          value={cardInfo.expiry}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "").replace(/(\d{2})(?=\d)/g, "$1/");
                            setCardInfo({ ...cardInfo, expiry: value });
                          }}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400 transition-all text-center"
                        />
                        <input
                          type="password"
                          placeholder="CVC"
                          maxLength={3}
                          value={cardInfo.cvc}
                          onChange={(e) => setCardInfo({ ...cardInfo, cvc: e.target.value.replace(/\D/g, "") })}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400 transition-all text-center"
                        />
                        <input
                          type="password"
                          placeholder="비밀번호 앞2자리"
                          maxLength={2}
                          value={cardInfo.password}
                          onChange={(e) => setCardInfo({ ...cardInfo, password: e.target.value.replace(/\D/g, "") })}
                          required
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400 transition-all text-center"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "kakao" && (
                  <div className="bg-[#fee500]/10 border border-[#fee500]/30 p-4 rounded-xl text-xs text-[#3c1e1e] dark:text-yellow-100 flex flex-col gap-1">
                    <p className="font-bold flex items-center gap-1.5 text-navy-800 dark:text-cream-100">
                      <span className="w-2 h-2 rounded-full bg-[#fee500]" />
                      카카오페이 안내
                    </p>
                    <p>결제하기를 누르시면 카카오페이 결제 팝업창이 표시됩니다.</p>
                  </div>
                )}

                {paymentMethod === "naver" && (
                  <div className="bg-[#03c75a]/10 border border-[#03c75a]/30 p-4 rounded-xl text-xs text-[#03c75a] dark:text-green-100 flex flex-col gap-1">
                    <p className="font-bold flex items-center gap-1.5 text-navy-800 dark:text-cream-100">
                      <span className="w-2 h-2 rounded-full bg-[#03c75a]" />
                      네이버페이 안내
                    </p>
                    <p>결제하기를 누르시면 네이버페이 간편인증 팝업창이 표시됩니다.</p>
                  </div>
                )}

                {paymentMethod === "toss" && (
                  <div className="bg-[#0064ff]/10 border border-[#0064ff]/30 p-4 rounded-xl text-xs text-[#0064ff] dark:text-blue-100 flex flex-col gap-1">
                    <p className="font-bold flex items-center gap-1.5 text-navy-800 dark:text-cream-100">
                      <span className="w-2 h-2 rounded-full bg-[#0064ff]" />
                      토스페이 안내
                    </p>
                    <p>결제하기를 누르시면 토스페이 모바일 간편인증이 진행됩니다.</p>
                  </div>
                )}

                {paymentMethod === "phone" && (
                  <div className="space-y-3.5 bg-cream-50 dark:bg-dark-surface-hover/30 p-4 rounded-xl border border-dashed border-border-light dark:border-dark-border">
                    <p className="text-xs font-bold text-navy-800 dark:text-cream-100">휴대폰 결제 정보</p>
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <select
                        value={phoneInfo.carrier}
                        onChange={(e) => setPhoneInfo({ ...phoneInfo, carrier: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400"
                      >
                        <option value="SKT">SKT</option>
                        <option value="KT">KT</option>
                        <option value="LGU">LGU+</option>
                        <option value="알뜰폰">알뜰폰</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="휴대폰 번호 (- 제외)"
                        maxLength={11}
                        value={phoneInfo.number}
                        onChange={(e) => setPhoneInfo({ ...phoneInfo, number: e.target.value.replace(/\D/g, "") })}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === "transfer" && (
                  <div className="space-y-3.5 bg-cream-50 dark:bg-dark-surface-hover/30 p-4 rounded-xl border border-dashed border-border-light dark:border-dark-border text-xs">
                    <p className="text-xs font-bold text-navy-800 dark:text-cream-100">무통장 입금 정보</p>
                    <div className="grid grid-cols-[120px_1fr] gap-2 mb-2">
                      <select
                        value={transferInfo.bank}
                        onChange={(e) => setTransferInfo({ ...transferInfo, bank: e.target.value })}
                        className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400"
                      >
                        <option value="국민은행">국민은행</option>
                        <option value="신한은행">신한은행</option>
                        <option value="우리은행">우리은행</option>
                        <option value="하나은행">하나은행</option>
                        <option value="농협은행">농협은행</option>
                        <option value="카카오뱅크">카카오뱅크</option>
                      </select>
                      <input
                        type="text"
                        placeholder="입금자명"
                        value={transferInfo.depositor}
                        onChange={(e) => setTransferInfo({ ...transferInfo, depositor: e.target.value })}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-dark-surface border border-border-light dark:border-dark-border text-sm text-navy-800 dark:text-dark-text outline-none focus:border-gold-400"
                      />
                    </div>
                    <p className="text-muted dark:text-dark-muted">
                      주문 완료 후 생성되는 가상계좌로 24시간 내에 입금하셔야 배송이 접수됩니다.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 우측 결제 요약 */}
          <div>
            <div className="sticky top-32 space-y-4">
              {/* 주문 상품 요약 */}
              <div className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-3 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-gold-500" />
                  주문 상품 ({items.length})
                </h3>
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.book.id} className="flex gap-3 text-xs">
                      <div className="shrink-0 w-10 h-13 rounded bg-navy-100 dark:bg-dark-border flex items-center justify-center p-1 text-[7px] font-bold text-center text-navy-700">
                        {item.book.drama}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-navy-800 dark:text-cream-100 truncate">
                          {item.book.title}
                        </p>
                        <p className="text-muted dark:text-dark-muted mt-0.5">수량 {item.quantity}개</p>
                      </div>
                      <span className="font-bold text-navy-800 dark:text-cream-100">
                        {((item.book.discountPrice || item.book.price) * item.quantity).toLocaleString()}원
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 금액 합계 */}
              <div className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
                <h3 className="text-sm font-semibold text-navy-800 dark:text-cream-100 mb-4">
                  결제 상세
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted dark:text-dark-muted">주문 금액</span>
                    <span className="font-medium text-navy-800 dark:text-cream-100">
                      {totalPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted dark:text-dark-muted">배송비</span>
                    <span className="font-medium text-navy-800 dark:text-cream-100">
                      {shippingCost === 0 ? "무료" : `${shippingCost.toLocaleString()}원`}
                    </span>
                  </div>
                  <div className="border-t border-border-light dark:border-dark-border pt-3">
                    <div className="flex justify-between">
                      <span className="font-semibold text-navy-800 dark:text-cream-100">최종 결제 금액</span>
                      <span className="text-xl font-bold text-navy-800 dark:text-cream-100">
                        {finalTotal.toLocaleString()}원
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 약관 동의 */}
              <div className="p-5 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 rounded border-border-light text-gold-500 focus:ring-gold-500 focus:ring-offset-0 cursor-pointer mt-0.5"
                  />
                  <span className="text-xs text-navy-600 dark:text-dark-muted leading-relaxed">
                    구매조건, 주문 내용 확인 및 결제 진행 동의 [필수]
                  </span>
                </label>
              </div>

              {/* 결제하기 버튼 */}
              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-gold-500/20 ${
                  isProcessing
                    ? "bg-gold-500/50 text-navy-900/50 cursor-not-allowed"
                    : "bg-gold-500 hover:bg-gold-600 text-navy-900 active:scale-[0.98]"
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-navy-900/30 border-t-navy-900 rounded-full animate-spin" />
                    안전하게 결제 처리 중...
                  </>
                ) : (
                  `${finalTotal.toLocaleString()}원 결제하기`
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted dark:text-dark-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-500" />
                안전한 보안 결제 시스템 적용
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* 결제 로딩 오버레이 */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-surface dark:bg-dark-surface p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-sm w-full mx-4 border border-border-light dark:border-dark-border text-center">
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 border-4 border-gold-500/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-gold-500" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-navy-800 dark:text-cream-100 mb-2">결제가 진행 중입니다</h3>
            <p className="text-sm text-navy-600 dark:text-dark-muted mb-6 leading-relaxed">
              안전한 결제 처리를 위해<br />
              창을 닫거나 새로고침하지 마세요.
            </p>
            <div className="w-full h-1.5 bg-navy-100 dark:bg-dark-border rounded-full overflow-hidden">
              <div className="w-full h-full bg-gold-500 rounded-full animate-[progress_2s_ease-in-out]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
