import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { learningArticles, type LearningCategory } from "./learningCenterData";

export const metadata: Metadata = {
  title: "ScalesWiki Learning Center | Reptile Care Articles",
  description: "Evidence-informed reptile care articles on husbandry, feeding, health, behavior and research, with clear references and veterinary review disclosures.",
  alternates: { canonical: "https://scaleswiki.org/articles" },
  openGraph: {
    type: "website",
    url: "https://scaleswiki.org/articles",
    siteName: "ScalesWiki",
    title: "ScalesWiki Learning Center",
    description: "Practical, welfare-first reptile care education with linked references and transparent review status.",
  },
  twitter: { card: "summary_large_image", title: "ScalesWiki Learning Center", description: "Reptile care articles with evidence, practical guidance and transparent disclosures." },
};

const categories: LearningCategory[] = [
  "Husbandry & Enclosures",
  "Feeding & Nutrition",
  "Health & Wellness",
  "Behavior & Handling",
  "Research & Studies",
];

const existingArticles = [
  {
    slug: "thermal-gradient-for-healthy-reptiles",
    category: "Husbandry & Enclosures" as const,
    title: "The Thermal Gradient: Why One Temperature Is Never Enough for Your Reptile",
    summary: "Build and measure a species-appropriate warm-to-cool range, with clear notes on heat sources, thermostats and uncertainty.",
  },
  {
    slug: "quarantine-for-new-reptiles",
    category: "Health & Wellness" as const,
    title: "Quarantine: The Habit That Protects Every Reptile You'll Ever Keep",
    summary: "Practical reptile quarantine, biosecurity, observation and veterinary screening, with a flexible risk-based timeline.",
  },
];

const cardClass = "block rounded-2xl border border-white/10 bg-[#111D17] p-6 transition hover:border-green-500/60 hover:bg-[#14231B]";

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-[#0B1411] text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">ScalesWiki Learning Center</p>
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">Evidence-informed reptile care, made practical.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">Explore husbandry, nutrition, health, behavior and research articles. Each article links its sources and explains whether the guidance comes from research, veterinary references or established care recommendations.</p>
        <nav aria-label="Learning Center categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => <a key={category} href={`#${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="rounded-full border border-green-500/30 px-4 py-2 text-sm font-semibold text-green-200 hover:bg-green-950/50">{category}</a>)}
        </nav>

        <div className="mt-12 space-y-12">
          {categories.map((category) => {
            const cards = [
              ...existingArticles.filter((article) => article.category === category),
              ...learningArticles.filter((article) => article.category === category),
            ];
            const id = category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
            return <section key={category} id={id} className="scroll-mt-24">
              <div className="mb-5 flex items-end justify-between gap-4 border-b border-white/10 pb-3">
                <h2 className="text-2xl font-bold sm:text-3xl">{category}</h2>
                <span className="text-sm text-gray-400">{cards.length} {cards.length === 1 ? "article" : "articles"}</span>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {cards.map((article) => <Link key={article.slug} href={`/articles/${article.slug}`} className={cardClass}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-400">{category}</p>
                  <h3 className="mt-3 text-xl font-bold sm:text-2xl">{article.title}</h3>
                  <p className="mt-3 leading-7 text-gray-300">{article.summary}</p>
                  <p className="mt-5 font-semibold text-green-300">Read article <span aria-hidden="true">&rarr;</span></p>
                </Link>)}
              </div>
            </section>;
          })}
        </div>
        <p className="mt-14 max-w-3xl border-t border-white/10 pt-7 text-sm leading-6 text-gray-400">ScalesWiki articles are educational resources. A veterinary review is identified only when a named veterinarian has reviewed the specific material; otherwise, the article states that it has not been veterinary reviewed.</p>
      </section>
      <Footer />
    </main>
  );
}

