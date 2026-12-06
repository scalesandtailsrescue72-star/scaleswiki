import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { veterinaryReviewStatus } from "./review-status";

const title = "Reptile Care Learning Center";
const description = "Browse ScalesWiki reptile care articles on enclosure heating, quarantine, and preventive care.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", url: "/articles", siteName: "ScalesWiki", title, description },
  twitter: { card: "summary", title, description },
};

const categories = [
  {
    id: "husbandry",
    name: "Husbandry",
    articles: [
      {
        href: "/articles/thermal-gradient-for-healthy-reptiles",
        title: "The Thermal Gradient: Why One Temperature Is Never Enough for Your Reptile",
        description: "How reptiles use warm and cool areas, and how to set up and measure a thermal gradient.",
      },
    ],
  },
  {
    id: "health-wellness",
    name: "Health & Wellness",
    articles: [
      {
        href: "/articles/quarantine-for-new-reptiles",
        title: "Quarantine: The Habit That Protects Every Reptile You’ll Ever Keep",
        description: "How to house new reptiles separately, keep daily records, and plan veterinary screening.",
      },
    ],
  },
];

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-[#0B1411] text-white">
      <Navbar />
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-300">{description}</p>

        <nav aria-label="Article categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map(({ id, name }) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-green-500/40 px-4 py-2 text-sm font-semibold text-green-300 hover:bg-green-950">
              {name}
            </a>
          ))}
        </nav>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {categories.map(({ id, name, articles }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
              <h2 id={`${id}-heading`} className="mb-4 text-2xl font-bold">{name}</h2>
              <ul className="space-y-4">
                {articles.map((article) => (
                  <li key={article.href}>
                    <Link href={article.href} className="block rounded-2xl border border-white/10 bg-[#111D17] p-7 transition hover:border-green-500/60 hover:bg-[#14231B]">
                      <h3 className="text-xl font-bold">{article.title}</h3>
                      <p className="mt-3 leading-7 text-gray-300">{article.description}</p>
                      <p className="mt-4 text-sm text-amber-200">{veterinaryReviewStatus}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
