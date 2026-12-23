import Link from "next/link";

const rvcCareSheet =
  "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1";
const rspcaCareGuide = "https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>
      <h2 id="substrate" className="mt-8 scroll-mt-24 text-2xl font-bold">Pick bedding you can keep clean</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-300">
        <li><strong>Short-term quarantine:</strong> Plain paper towels make droppings easy to see. Swap the paper as soon as it gets soiled.</li>
        <li><strong>Long-term housing:</strong> Try reptile-grade cypress mulch, orchid bark, or an organic soil substrate made for reptiles. Read the bag and choose untreated bedding without added fertilizers, pesticides, or fragrance.</li>
      </ul>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rvcCareSheet}>Royal Veterinary College bedding examples</a>
        {" · "}<a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA guidance on soil and mold</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Clean the spot when you see it</h2>
      <p className="mt-3 text-gray-300">
        If you find droppings beside a hide, lift out the waste and the soiled bedding around it. Check underneath the hide and replace what you removed with clean bedding. If you see mold or find bedding that stays wet, remove it and check for spills or blocked vents.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Give the enclosure a full clean</h2>
      <p className="mt-3 text-gray-300">
        For a standard enclosure, plan a full clean about once a month. Move the snake to a secure temporary container, remove the old bedding, and wash the enclosure and furnishings. Use a reptile-safe disinfectant and follow the label for dilution, contact time, and rinsing. Let everything dry before adding fresh bedding and returning the snake.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA guidance on spot cleaning and disinfection</a>
      </p>

      <p className="mt-6 text-sm text-gray-300">
        <Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link>
        {showGuideNavigation && <>
          {" · "}<Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link>
          {" · "}<Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link>
        </>}
      </p>
    </>
  );
}
