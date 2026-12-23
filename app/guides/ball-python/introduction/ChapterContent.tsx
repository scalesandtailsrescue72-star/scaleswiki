import Link from "next/link";

export default function ChapterContent() {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        If you’re thinking about bringing home a ball python, start here before you buy equipment or set a pickup date. This guide walks through the decisions you’ll make before the snake arrives and the checks you’ll do once it’s home.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Plan for the adult snake</h2>
      <p className="mt-3 text-gray-300">
        A ball python can live for decades. Make room for an adult enclosure, plan for whole-prey feeding, and find a reptile veterinarian while you have time to compare options.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Use the guide alongside your own observations</h2>
      <p className="mt-3 text-gray-300">
        When two care suggestions disagree, check where each one came from and what it actually measured. A basking surface and the air above it can give different readings. Log what you measure and what you observe before you decide what needs to change.
      </p>
      <p className="mt-3 text-gray-300">
        Start with natural history. How a ball python uses shelter and moves between warmer and cooler places helps explain why its enclosure needs both.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
      </p>
    </>
  );
}
