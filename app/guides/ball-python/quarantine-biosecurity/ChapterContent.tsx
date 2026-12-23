import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        House every new ball python separately from your resident reptiles, ideally in a separate room. Set the enclosure up before pickup so you can start keeping records from day one.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Keep the setup easy to check and clean</h2>
      <p className="mt-3 text-gray-300">
        Use a secure enclosure with thermostat-controlled heat, a warm hide, a cool hide, clean water, and gauges for temperature and humidity. Plain paper towels are easy to check for waste and replace when soiled.
      </p>
      <p className="mt-3 text-gray-300">
        Keep separate tongs, bowls and cleaning supplies. Care for resident animals first, then the new arrival. Wash your hands with soap and water before moving between setups and again when you finish.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles">Merck Veterinary Manual reptile husbandry guidance</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
        {" · "}<a className="text-green-300 underline" href="https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html">CDC guidance on reptiles and feeder rodents</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Use your records to decide when quarantine can end</h2>
      <p className="mt-3 text-gray-300">
        Check the snake daily. Record meals, waste, sheds, weight and changes in breathing or behavior. Call a reptile veterinarian if you notice concerning signs, especially breathing trouble, repeated regurgitation or weight loss.
      </p>
      <p className="mt-3 text-gray-300">
        The Merck Veterinary Manual gives 3–6 months as general guidance for new reptiles. Ask your vet what fits this animal’s history and what checks they recommend. Before ending quarantine, review feeding, body condition, health observations and any test results. One accepted meal is only one entry in the log.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles">Merck Veterinary Manual reptile husbandry guidance</a>
        {" · "}<a className="text-green-300 underline" href="https://vcahospitals.com/know-your-pet/snakes-diseases">VCA guidance on signs of illness in snakes</a>
      </p>

      {showGuideNavigation && (
        <p className="mt-6 text-sm text-gray-300">
          <Link className="text-green-300 underline" href="/species/ball-python">Complete care reference</Link>
          {" · "}<Link className="text-green-300 underline" href="/api/download-free-guide">Free Quick-Start PDF</Link>
          {" · "}<Link className="text-green-300 underline" href="/academy/ball-python">Ball Python Academy</Link>
        </p>
      )}
    </>
  );
}
