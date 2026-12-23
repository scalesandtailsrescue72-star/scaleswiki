import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p id="feeding" className="mt-4 scroll-mt-24 text-lg leading-8 text-gray-300">
        Use appropriately sized whole frozen-thawed rodents from a reputable supplier. Keep a dated feeding and weight log so you can see whether the prey size and schedule suit your snake as it grows.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Thaw, warm and offer the prey</h2>
      <p className="mt-3 text-gray-300">
        Thaw the rodent in the refrigerator in a sealed container kept separate from human food. Warm it before offering it with feeding tongs. Offer it in the enclosure over a clean surface so loose bedding stays off the prey.
      </p>
      <p className="mt-3 text-gray-300">
        Discard uneaten thawed prey. Clean the tools and contact surfaces and wash your hands with soap and water. Frozen-thawed prey avoids bites and other injuries from live rodents.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.merckvetmanual.com/management-and-nutrition/nutrition-exotic-and-zoo-animals/nutrition-in-snakes">Merck Veterinary Manual snake nutrition guidance</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html">CDC guidance on reptiles and feeder rodents</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Let the feeding log guide changes</h2>
      <p className="mt-3 text-gray-300">
        Record what you offered and whether the snake ate. Review weight and body condition with your reptile vet if you’re unsure about portion size or feeding intervals. Give the snake time to digest before optional handling.
      </p>
      <p className="mt-3 text-gray-300">
        If refusals continue and the snake is losing weight, or if it repeatedly regurgitates, contact a reptile veterinarian.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://vcahospitals.com/know-your-pet/snakes-diseases">VCA guidance on signs of illness in snakes</a>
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
