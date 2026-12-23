import { GuideOffer } from "@/app/components/GuideOffer";
import Link from "next/link";
import { ReactNode } from "react";

interface ChapterLayoutProps {
  chapter: string;
  title: string;
  readingTime: string;
  guideHref: string;
  nextHref?: string;
  previousHref?: string;
  children: ReactNode;
}

export default function ChapterLayout({
  chapter,
  title,
  readingTime,
  guideHref,
  nextHref,
  previousHref,
  children,
}: ChapterLayoutProps) {
  return (
    <main className="min-h-screen bg-[#08120D] text-[#F5F5F5]">
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-4 text-sm sm:mb-6 text-gray-400">
          <Link href="/">Home</Link>
          {" / "}
          <Link href={guideHref}>Ball Python Guide</Link>
          {" / "}
          {title}
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2ECC71]">
          {chapter}
        </p>

        <h1 className="mt-2 text-3xl font-bold sm:mt-3 sm:text-5xl">{title}</h1>

        <p className="mt-3 text-gray-400">
          {readingTime} to read
        </p>

        <article className="mt-6 rounded-2xl border border-white/10 bg-[#122018] p-4 leading-8 [overflow-wrap:anywhere] sm:mt-12 sm:rounded-3xl sm:p-10">
          {children}
        </article>

        <div className="mt-8 flex flex-wrap justify-between gap-2 sm:mt-14">
          {previousHref ? (
            <Link
              href={previousHref}
              className="rounded-xl border border-white/10 px-6 py-3"
            >
              ← Previous
            </Link>
          ) : (
            <div />
          )}

          {nextHref ? (
            <Link
              href={nextHref}
              className="rounded-xl bg-[#2ECC71] px-6 py-3 font-semibold text-black"
            >
              Next →
            </Link>
          ) : (
            <div />
          )}
        </div>
        <GuideOffer source="chapter" />
      </section>
    </main>
  );
}