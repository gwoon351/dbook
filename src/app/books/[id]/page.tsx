import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mockBooks } from "@/data";
import BookDetailClient from "./BookDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

// 1. Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const book = mockBooks.find((b) => b.id === id);

  if (!book) {
    return {
      title: "대본집을 찾을 수 없습니다 — DBOOK",
    };
  }

  const title = `${book.title} — DBOOK 대본집`;
  const description = `${book.drama} 대본집 (지은이: ${book.author}, 출판사: ${book.publisher}). ${book.description.slice(0, 80)}...`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: book.publishDate,
      authors: [book.author],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// 2. Server Component Entry Point
export default async function BookDetailPage({ params }: Props) {
  const { id } = await params;
  const book = mockBooks.find((b) => b.id === id);

  if (!book) {
    notFound();
  }

  return <BookDetailClient book={book} />;
}
