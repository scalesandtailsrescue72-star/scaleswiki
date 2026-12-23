import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        Have the enclosure running before you agree to a pickup date. It’s easier to move a probe or change a heater while the enclosure is empty.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Run the enclosure ahead of pickup</h2>
      <p className="mt-3 text-gray-300">
        Assemble the enclosure with secure doors, hides at both ends, a water bowl, thermostat-controlled heat, thermometers and a hygrometer. Check the warm and cool ends and log humidity at snake level.
      </p>
      <p className="mt-3 text-gray-300">
        Use at least 48 hours of recorded day and night readings as this checklist’s minimum for checking heat. The RSPCA recommends running the full enclosure for a week before introducing the snake. If you make an adjustment, leave time to check the new setup again.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Plan for the first month and the next emergency</h2>
      <p className="mt-3 text-gray-300">
        Set aside money for food, bedding, replacement equipment, routine veterinary care and emergencies. Call a clinic to confirm it treats snakes and ask where it refers after-hours emergencies.
      </p>
      <p className="mt-3 text-gray-300">
        Give everyone who will care for the snake the feeding and cleaning instructions, the clinic’s number, and the emergency hours. If you keep other reptiles, set up quarantine and label the new animal’s tools before pickup.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
        {" · "}<a className="text-green-300 underline" href="https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles">Merck Veterinary Manual reptile husbandry guidance</a>
      </p>

      {showGuideNavigation && (
        <p className="mt-6 text-sm text-gray-300">
          <Link className="text-green-300 underline" href="/shop/ball-python-supplies">Setup and supplies</Link>
          {" · "}<Link className="text-green-300 underline" href="/api/download-free-guide">Free Quick-Start PDF</Link>
          {" · "}<Link className="text-green-300 underline" href="/academy/ball-python">Ball Python Academy</Link>
        </p>
      )}
    </>
  );
}
