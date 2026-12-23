import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p id="health" className="mt-4 scroll-mt-24 text-lg leading-8 text-gray-300">
        Book an initial exam with a reptile veterinarian once you bring your snake home. Bring its care history and your enclosure readings, and ask about parasite screening, preventive exams and who sees reptile emergencies after hours.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Keep a log you can bring to the vet</h2>
      <p className="mt-3 text-gray-300">
        Record the date, weight, meals accepted or refused, sheds and waste. Note any change in breathing, activity or body condition. If a new symptom appears, contact your vet before giving anything left over from another treatment.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
        {" · "}<a className="text-green-300 underline" href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles">Merck Veterinary Manual reptile husbandry guidance</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Know when to call urgently</h2>
      <p className="mt-3 text-gray-300">
        Open-mouth breathing at rest, collapse, severe injury or tissue protruding from the vent need urgent veterinary care. Call ahead to confirm the clinic can see reptiles. For repeated regurgitation, discharge, or ongoing appetite changes with weight loss, contact your reptile vet and share your records.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://vcahospitals.com/know-your-pet/snakes-diseases">VCA guidance on signs of illness in snakes</a>
        {" · "}<a className="text-green-300 underline" href="https://www.vettimes.co.uk/app/uploads/wp-post-to-pdf-enhanced-cache/1/cloacal-organ-prolapse-in-reptiles.pdf#page=5">Veterinary guidance on reptile prolapse</a>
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
