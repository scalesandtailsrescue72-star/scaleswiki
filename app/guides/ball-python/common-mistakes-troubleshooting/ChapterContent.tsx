import Link from "next/link";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p id="common-mistakes" className="mt-4 scroll-mt-24 text-lg leading-8 text-gray-300">
        If something changes, start by writing down what you can measure. Record warm and cool readings, humidity at snake level, recent meals, weight, and anything you recently changed in the setup.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Fix immediate hazards first</h2>
      <p className="mt-3 text-gray-300">
        If the heat source is exposed, a probe has come loose, or the door won’t latch, secure the snake and correct the hazard. Check the setup again before relying on it.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Change one thing when the problem can wait</h2>
      <p className="mt-3 text-gray-300">
        If the cool-end humidity reads low but the bedding is wet, check the probe location and vents before adding water. Once you’ve made an adjustment, date it and write down what the next readings show.
      </p>
      <p className="mt-3 text-gray-300">
        Poor appetite alongside weight loss, repeated regurgitation or abnormal breathing warrants veterinary assessment. Bring the measurements, feeding history and weight log so the vet can see what changed.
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
