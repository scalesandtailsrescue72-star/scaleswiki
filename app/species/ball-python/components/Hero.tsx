import Image from "next/image";

export function Hero() {
  return (
    <section className="relative sm:h-[70vh] sm:min-h-[600px]">

      {/* Background Image */}
      <Image
        src="/species/ball-python.jpeg"
        alt="Ball Python resting on a branch"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08120D] via-[#08120D]/60 to-black/40" />

      {/* Content */}
      <div className="relative flex items-center py-9 sm:absolute sm:inset-0 sm:py-0">

        <div className="mx-auto flex w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl">

            <span className="rounded-full border border-green-500/40 bg-green-900/40 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-green-300">
              Species Guide
            </span>

            <h1 className="mt-4 text-4xl font-black sm:mt-8 sm:text-6xl tracking-tight text-white lg:text-7xl">
              Ball Python
            </h1>

            <p className="mt-1 text-xl italic sm:mt-4 sm:text-3xl text-green-300">
              Python regius
            </p>

            <p className="mt-3 max-w-2xl text-base leading-7 sm:mt-8 sm:text-xl sm:leading-9 text-gray-200">
              The Ball Python is one of the world's most popular pet snakes,
              prized for its calm temperament, manageable size, and incredible
              diversity of naturally occurring and selectively bred color
              morphs. This guide combines evidence-based husbandry practices
              with practical experience to help keepers provide exceptional,
              welfare-focused care.
            </p>

            <nav aria-label="Ball python guide shortcuts" className="mt-3 flex flex-wrap gap-x-4 text-sm font-semibold text-green-300 sm:hidden">
              <a href="#care-topics" className="inline-flex min-h-11 items-center underline underline-offset-4">Jump to care topics</a>
              <a href="/api/download-free-guide" className="inline-flex min-h-11 items-center underline underline-offset-4">Free Quick-Start PDF</a>
            </nav>

            <div className="mt-12 hidden flex-wrap gap-4 sm:flex">

              <div className="rounded-2xl bg-green-600 px-6 py-4 shadow-lg">
                <div className="text-sm uppercase tracking-wider text-green-100">
                  Difficulty
                </div>

                <div className="mt-1 text-xl font-bold">
                  Beginner
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 px-6 py-4 backdrop-blur">

                <div className="text-sm uppercase tracking-wider text-gray-300">
                  Adult Size
                </div>

                <div className="mt-1 text-xl font-bold text-white">
                  3–5 ft
                </div>

              </div>

              <div className="rounded-2xl border border-white/10 bg-black/30 px-6 py-4 backdrop-blur">

                <div className="text-sm uppercase tracking-wider text-gray-300">
                  Lifespan
                </div>

                <div className="mt-1 text-xl font-bold text-white">
                  20–30 Years
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}