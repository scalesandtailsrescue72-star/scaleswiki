import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        Ask the rescue or breeder to walk you through the snake’s recent care. A feeding log, shed dates, weight records and vet notes tell you more than a quick look through the glass.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Ask for dates and details</h2>
      <p className="mt-3 text-gray-300">
        Ask what the snake last ate and when, how often it has refused meals or regurgitated, when it last shed, and whether it has had any injuries, parasites or treatment. If someone won’t answer basic care questions, consider another source.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://vcahospitals.com/know-your-pet/reptiles-choosing">VCA guidance on choosing a reptile</a>
        {" · "}<a className="text-green-300 underline" href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles">Merck Veterinary Manual reptile husbandry guidance</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Watch the snake at rest</h2>
      <p className="mt-3 text-gray-300">
        Look for quiet breathing, intact skin, and any unusual swelling, discharge or changes in body condition. Eyes can turn cloudy before a shed. Discharge, swelling or cloudiness that persists after shedding warrants veterinary evaluation.
      </p>
      <p className="mt-3 text-gray-300">
        Use a visual check to spot concerns to ask about. Arrange a reptile vet exam and set up quarantine even when the snake looks well.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://vcahospitals.com/know-your-pet/snakes-diseases">VCA guidance on signs of illness in snakes</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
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
