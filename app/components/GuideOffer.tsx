import Link from "next/link";
export function GuideOffer({ source }: { source: "home" | "chapter" }) {
 return <aside className="mx-auto my-8 max-w-5xl rounded-2xl border border-green-500/30 bg-[#102017] p-6 sm:p-8" aria-label="Printable Ball Python resources">
 <p className="text-xs font-semibold uppercase tracking-widest text-green-300">Optional printable resources</p>
 <h2 className="mt-3 text-2xl font-bold text-white">Take your Ball Python care guide offline</h2>
 <p className="mt-3 text-gray-300">Keep the expanded Ball Python 101 PDF, setup checklist and keeper worksheets handy. Our online care information remains free.</p>
 <div className="mt-5 flex flex-wrap gap-3"><Link href={`/species/ball-python?ref=${source}#guide-downloads`} className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700">Compare free and paid editions</Link><a href="/api/download-free-guide" className="rounded-xl border border-green-500/50 px-5 py-3 font-semibold text-green-300">Download free Quick-Start PDF</a></div>
 </aside>;
}
