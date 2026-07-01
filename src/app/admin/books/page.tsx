"use client";

import { useState } from "react";
import { Plus, Search, Edit2, Trash2, X, BookOpen, AlertCircle } from "lucide-react";
import { mockBooks } from "@/data";
import { Book } from "@/types";

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    title: "",
    drama: "",
    author: "",
    publisher: "문학동네",
    price: 25000,
    stockCount: 100,
    genre: "로맨스",
    broadcaster: "tvN",
    year: 2024,
    description: "",
  });

  const handleOpenAddModal = () => {
    setEditingBook(null);
    setFormData({
      title: "",
      drama: "",
      author: "",
      publisher: "문학동네",
      price: 25000,
      stockCount: 100,
      genre: "로맨스",
      broadcaster: "tvN",
      year: 2024,
      description: "",
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      drama: book.drama,
      author: book.author,
      publisher: book.publisher,
      price: book.price,
      stockCount: book.stockCount,
      genre: book.genre[0] || "로맨스",
      broadcaster: book.broadcaster,
      year: book.year,
      description: book.description,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("정말 이 대본집을 삭제하시겠습니까?")) {
      setBooks(books.filter((b) => b.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingBook) {
      // Edit
      setBooks(
        books.map((b) =>
          b.id === editingBook.id
            ? {
                ...b,
                title: formData.title,
                drama: formData.drama,
                author: formData.author,
                publisher: formData.publisher,
                price: Number(formData.price),
                stockCount: Number(formData.stockCount),
                genre: [formData.genre] as any,
                broadcaster: formData.broadcaster,
                year: Number(formData.year),
                description: formData.description,
              }
            : b
        )
      );
    } else {
      // Add
      const newBook: Book = {
        id: String(books.length + 1),
        title: formData.title,
        drama: formData.drama,
        author: formData.author,
        publisher: formData.publisher,
        publishDate: new Date().toISOString().split("T")[0],
        pageCount: 380,
        isbn: "978-89-" + Math.floor(100000 + Math.random() * 900000),
        price: Number(formData.price),
        coverImage: "/images/book-placeholder.jpg",
        images: ["/images/book-placeholder.jpg"],
        genre: [formData.genre] as any,
        broadcaster: formData.broadcaster,
        year: Number(formData.year),
        cast: ["배우A", "배우B"],
        rating: 5.0,
        reviewCount: 0,
        description: formData.description,
        inStock: Number(formData.stockCount) > 0,
        stockCount: Number(formData.stockCount),
      };
      setBooks([newBook, ...books]);
    }
    setIsModalOpen(false);
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.drama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy-800 dark:text-cream-100">대본집 관리</h1>
          <p className="text-xs text-muted dark:text-dark-muted mt-1">
            등록된 대본집을 추가, 수정하거나 삭제할 수 있습니다.
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-bold text-xs shadow-md transition-all active:scale-95 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> 새 대본집 등록
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center max-w-md bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border rounded-xl px-3 py-2">
        <Search className="w-4 h-4 text-muted dark:text-dark-muted shrink-0 mr-2" />
        <input
          type="text"
          placeholder="도서명, 드라마명, 작가로 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent text-sm text-navy-800 dark:text-dark-text outline-none"
        />
      </div>

      {/* Books Table */}
      <div className="p-6 rounded-2xl bg-surface dark:bg-dark-surface border border-border-light dark:border-dark-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-border-light dark:border-dark-border pb-3 text-muted">
                <th className="pb-3 font-semibold">도서 정보</th>
                <th className="pb-3 font-semibold">작가</th>
                <th className="pb-3 font-semibold">방송사/연도</th>
                <th className="pb-3 font-semibold">판매 금액</th>
                <th className="pb-3 font-semibold">재고 수량</th>
                <th className="pb-3 font-semibold text-center">관리</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id} className="border-b border-border-light dark:border-dark-border last:border-0 hover:bg-cream-100/30 dark:hover:bg-dark-surface-hover/30 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="shrink-0 w-10 h-13 rounded bg-navy-100 dark:bg-dark-border flex items-center justify-center p-1 text-[7px] font-bold text-center text-navy-700">
                        {book.drama}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-navy-800 dark:text-cream-100 truncate max-w-[220px]">
                          {book.title}
                        </p>
                        <p className="text-[10px] text-muted dark:text-dark-muted mt-0.5">{book.publisher}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 text-navy-700 dark:text-dark-muted font-medium">{book.author}</td>
                  <td className="py-3.5 text-navy-600 dark:text-dark-muted">
                    {book.broadcaster} ({book.year}년)
                  </td>
                  <td className="py-3.5 font-bold text-navy-800 dark:text-cream-100">{book.price.toLocaleString()}원</td>
                  <td className="py-3.5">
                    <span className={`font-semibold ${book.stockCount <= 50 ? "text-red-500" : "text-navy-800 dark:text-cream-100"}`}>
                      {book.stockCount}개
                    </span>
                  </td>
                  <td className="py-3.5 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(book)}
                        className="p-1.5 rounded-lg text-navy-600 dark:text-dark-muted hover:text-gold-600 dark:hover:text-gold-400 hover:bg-cream-100 dark:hover:bg-dark-surface-hover transition-colors"
                        aria-label="수정"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(book.id)}
                        className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                        aria-label="삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-surface dark:bg-dark-surface rounded-3xl border border-border-light dark:border-dark-border w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[90vh] animate-scale-in">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-border-light dark:border-dark-border flex items-center justify-between">
              <h2 className="text-base font-bold text-navy-800 dark:text-cream-100">
                {editingBook ? "대본집 수정" : "새 대본집 등록"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-muted hover:text-navy-900 dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">도서명</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">드라마명</label>
                  <input
                    type="text"
                    required
                    value={formData.drama}
                    onChange={(e) => setFormData({ ...formData, drama: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">작가명</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">출판사</label>
                  <input
                    type="text"
                    required
                    value={formData.publisher}
                    onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">방송사</label>
                  <input
                    type="text"
                    required
                    value={formData.broadcaster}
                    onChange={(e) => setFormData({ ...formData, broadcaster: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">판매가 (원)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">재고수량</label>
                  <input
                    type="number"
                    required
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">방영연도</label>
                  <input
                    type="number"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-navy-700 dark:text-cream-200 mb-1">상세 설명</label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="대본집 작품에 대한 간략한 시놉시스나 설명을 입력하세요."
                  className="w-full px-3 py-2 rounded-lg bg-cream-100 dark:bg-dark-surface-hover border border-transparent focus:border-gold-400 text-navy-800 dark:text-dark-text outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-border-light dark:border-dark-border">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-navy-700 dark:bg-gold-500 hover:bg-navy-800 dark:hover:bg-gold-600 text-white dark:text-navy-900 font-bold rounded-xl transition-all"
                >
                  {editingBook ? "변경사항 저장" : "새 대본집 추가"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 border border-border-light dark:border-dark-border text-navy-700 dark:text-dark-text rounded-xl hover:bg-cream-100 dark:hover:bg-dark-surface-hover font-semibold transition-colors"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
