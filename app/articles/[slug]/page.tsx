import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/app/components/Footer";
import { Navbar } from "@/app/components/Navbar";
import { getLearningArticle, learningArticles } from "../learningCenterData";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return learningArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getLearningArticle(slug);
  if (!article) return {};
  const canonical = `https://scaleswiki.org/articles/${article.slug}`;
  return {
    title: article.seoTitle,
    description: article.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: "ScalesWiki",
      title: article.seoTitle,
      description: article.description,
      publishedTime: `${article.published}T12:00:00Z`,
      modifiedTime: `${article.revised}T12:00:00Z`,
      tags: [article.category, "reptile care", "animal welfare"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.description,
    },
    robots: { index: true, follow: true },
  };
}

const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T12:00:00Z`));

export default async function LearningArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getLearningArticle(slug);
  if (!article) notFound();
  const canonical = `https://scaleswiki.org/articles/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: `${article.published}T12:00:00Z`,
    dateModified: `${article.revised}T12:00:00Z`,
    mainEntityOfPage: canonical,
    author: { "@type": "Organization", name: "ScalesWiki Editorial Team", url: "https://scaleswiki.org" },
    publisher: { "@type": "Organization", name: "ScalesWiki", url: "https://scaleswiki.org" },
    articleSection: article.category,
    keywords: [article.category, "reptile care", "animal welfare"],
  };

  return (
    <main className="min-h-screen bg-[#0B1411] text-white">
      <Navbar />
      <article className="mx-auto max-w-4xl px-6 py-14 lg:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <Link href="/articles" className="text-sm font-semibold text-green-400 hover:text-green-300">&larr; ScalesWiki Learning Center</Link>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">{article.category}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{article.title}</h1>
        <p className="mt-6 text-xl leading-8 text-gray-300">{article.summary}</p>
        <p className="mt-5 text-sm leading-6 text-gray-400">By the ScalesWiki Editorial Team  |  Published {formatDate(article.published)}  |  Revised {formatDate(article.revised)}</p>

        <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-950/20 p-5 text-sm leading-7 text-gray-300">
          <strong className="text-amber-200">Review disclosure:</strong> This educational article was researched and edited by ScalesWiki. It has not been reviewed or approved by a veterinarian. References are provided so readers can assess the evidence. It is not a substitute for an examination or advice from a qualified reptile veterinarian.
        </div>

        <div className="mt-10 space-y-12">
          {article.sections.map((section, index) => (
            <section key={section.heading} id={`section-${index + 1}`} className="scroll-mt-28 border-t border-white/10 pt-10">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{section.heading}</h2>
              <div className="mt-5 space-y-5 text-[17px] leading-8 text-gray-300">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul className="list-disc space-y-3 pl-6">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 border-t border-white/10 pt-10">
          <h2 className="text-2xl font-bold">References & further reading</h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">Sources are linked to the claims they support. Consensus care guidance and limited or emerging research are described as such.</p>
          <ul className="mt-6 space-y-5 text-sm leading-6 text-gray-300">
            {article.references.map((reference) => <li key={reference.url}>
              <a className="font-semibold text-green-300 underline decoration-green-500/40 underline-offset-4 hover:text-green-200" href={reference.url} target="_blank" rel="noopener noreferrer">{reference.label}</a>
              <br />{reference.note}
            </li>)}
          </ul>
        </section>

        <section className="mt-12 rounded-2xl border border-white/10 bg-[#111D17] p-6">
          <h2 className="text-xl font-bold">Continue learning</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {article.related.map((item) => <Link key={item.href} href={item.href} className="rounded-xl border border-green-500/30 px-4 py-2 text-sm font-semibold text-green-200 transition hover:bg-green-950/50">{item.label}</Link>)}
          </div>
        </section>
      </article>
      <Footer />
    </main>
  );
}

