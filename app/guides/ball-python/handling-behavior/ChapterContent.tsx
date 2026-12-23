import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p id="handling" className="mt-4 scroll-mt-24 text-lg leading-8 text-gray-300">
        Give a new ball python time to settle and establish feeding before optional handling. If a visitor asks to hold it while it’s still settling in, let them watch it in the enclosure.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Support the body and stay low</h2>
      <p className="mt-3 text-gray-300">
        Wash your hands before and after contact. Scoop the snake up gently, support its body with both hands, and keep it low enough that a slip won’t mean a long fall. Give it time to digest after a meal before handling.
      </p>
      <p className="mt-3 text-gray-300">
        If it repeatedly pulls away, coils tightly or becomes defensive, end the session and return it safely to its enclosure.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html">CDC guidance on reptiles and feeder rodents</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Make the enclosure a place to explore</h2>
      <p className="mt-3 text-gray-300">
        Give the snake sturdy climbing options, floor-level cover and snug hides at both ends. Check that branches stay firm under its weight. Watch in the evening to see which parts of the setup it uses.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
        {" · "}<a className="text-green-300 underline" href="https://pubmed.ncbi.nlm.nih.gov/34043634/">Hollandt and colleagues’ ball python housing study</a>
      </p>

      {showGuideNavigation && (
        <p className="mt-6 text-sm text-gray-300">
          <Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link>
          {" · "}<Link className="text-green-300 underline" href="/academy/ball-python">Ball Python Academy</Link>
          {" · "}<Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link>
        </p>
      )}
    </>
  );
}
