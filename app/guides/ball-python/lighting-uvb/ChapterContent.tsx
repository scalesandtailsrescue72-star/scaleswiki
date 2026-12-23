import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p id="lighting" className="mt-4 scroll-mt-24 text-lg leading-8 text-gray-300">
        Put daytime lamps on a timer and give the enclosure darkness overnight. Set up a brighter area at one end and keep shaded retreats available so the snake can choose its exposure.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Check the lamp in the enclosure you actually use</h2>
      <p className="mt-3 text-gray-300">
        If you move a UVB fixture above a mesh lid, check the instructions for that exact lamp, reflector, distance and mesh arrangement. Measure the UV Index at snake level with a suitable meter, including the highest accessible perch and the shaded retreats.
      </p>
      <p className="mt-3 text-gray-300">
        A visible lamp can still be bright after its UVB output has declined. Follow the manufacturer’s replacement guidance and recheck exposure after you move or replace equipment.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://jzar.org/jzar/article/view/150">Baines and colleagues’ UV-Tool</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Give the snake somewhere to get out of the light</h2>
      <p className="mt-3 text-gray-300">
        Use a shaded hide and keep climbing surfaces below the lamp’s safe distance. Guard lamps the snake could reach. If you need overnight heat, use an appropriate thermostatically controlled source that gives off no light.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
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
