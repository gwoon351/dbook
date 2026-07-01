"use client";

import { useState } from "react";
import { Search, User, ShieldAlert, Award } from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  orderCount: number;
  grade: "일반" | "VIP" | "VVIP";
  isActive: boolean;
}

const mockAdminUsers: AdminUser[] = [
  { id: "u-1", name: "김디북", email: "dbook@email.com", joinedAt: "2024-03-15", orderCount: 5, grade: "VIP", isActive: true },
  { id: "u-2", name: "이지원", email: "jiwon@email.com", joinedAt: "2024-04-10", orderCount: 2, grade: "일반", isActive: true },
  { id: "u-3", name: "박수현", email: "soohyun@email.com", joinedAt: "2024-05-02", orderCount: 12, grade: "VVIP", isActive: true },
  { id: "u-4", name: "최준혁", email: "junhyuk@email.com", joinedAt: "2024-05-20", orderCount: 0, grade: "일반", isActive: true },
  { id: "u-5", name: "한민아", email: "mina@email.com", joinedAt: "2024-06-05", orderCount: 1, grade: "일반", isActive: false },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(mockAdminUsers);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleUserActive = (userId: string) => {
    setUsers(
      users.map((u) => (u.id === userId ? { ...u, isActive: !u.isActive } : u))
    );
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100">회원 관리</h1>
        <p className="text-xs text-muted dark:text-dark-muted mt-1">
          가입된 사용자 목록을 관리하고 정지 처리를 관리할 수 있습니다.
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center max-w-md bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border rounded-xl px-3 py-2">
        <Search className="w-4 h-4 text-muted dark:text-dark-muted shrink-0 mr-2" />
        <input
          type="text"
          placeholder="이름, 이메일로 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-navy-800 dark:text-dark-text outline-none"
        />
      </div>

      {/* Users Table */}
      <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[650px]">
            <thead>
              <tr className="border-b border-border-light dark:border-dark-border pb-3 text-muted">
                <th className="pb-3 font-semibold">회원명/이메일</th>
                <th className="pb-3 font-semibold">가입 일자</th>
                <th className="pb-3 font-semibold">주문 횟수</th>
                <th className="pb-3 font-semibold">회원 등급</th>
                <th className="pb-3 font-semibold text-center">계정 상태</th>
                <th className="pb-3 font-semibold text-center">동작</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border-light dark:border-dark-border last:border-0 hover:bg-cream-100/30 dark:hover:bg-dark-surface-hover/30 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-navy-100 dark:bg-dark-border flex items-center justify-center text-xs font-bold text-navy-700">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-navy-800 dark:text-cream-100">{user.name}</p>
                        <p className="text-[10px] text-muted dark:text-dark-muted mt-0.5">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-navy-600 dark:text-dark-muted">{user.joinedAt}</td>
                  <td className="py-4 font-semibold text-navy-800 dark:text-cream-100">{user.orderCount}회</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      user.grade === "VVIP"
                        ? "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400"
                        : user.grade === "VIP"
                        ? "bg-gold-100 text-gold-700 dark:bg-gold-500/10 dark:text-gold-400"
                        : "bg-navy-100 text-navy-700 dark:bg-dark-border dark:text-dark-muted"
                    }`}>
                      <Award className="w-3 h-3" />
                      {user.grade}
                    </span>
                  </td>
                  <td className="py-4 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      user.isActive
                        ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                        : "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                    }`}>
                      {user.isActive ? "정상" : "정지"}
                    </span>
                  </td>
                  <td className="py-4 text-center">
                    <button
                      onClick={() => toggleUserActive(user.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors ${
                        user.isActive
                          ? "border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                          : "bg-navy-700 text-white hover:bg-navy-800"
                      }`}
                    >
                      {user.isActive ? "계정 정지" : "정지 해제"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
