import Link from "next/link";

const rspcaCareGuide = "https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython";
const retainedShedGuide = "https://theexoticpetvets.com/resources/shedding-in-reptiles/";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Put a digital hygrometer probe near the height where your snake rests and check both ends. The RSPCA uses about 50–60% at the cool end as its usual reading, with brief increases up to about 80% and time for the enclosure to dry between mistings.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Read the gauge and check the bedding</h2>
      <p className="mt-3 text-gray-300">
        If the gauge reads low but the bedding is already wet, hold off on adding water. Recheck both ends at snake level, look for a spill, and make sure the vents are clear. Replace any soaked or moldy bedding you find.
      </p>
      <p className="mt-3 text-gray-300">
        A humid hide with damp moss gives the snake a more humid spot it can choose. Check the moss as part of your cleaning routine and replace it if it gets soiled.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA guidance on humidity, ventilation, and humid hides</a>
      </p>

      <h2 id="water" className="mt-8 scroll-mt-24 text-2xl font-bold">Keep the water bowl fresh</h2>
      <p className="mt-3 text-gray-300">
        Leave fresh water available at all times. Use a stable bowl on the cool end that’s big enough for your snake to soak in. Change the water daily and again whenever it gets dirty.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA guidance on drinking water</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">When a shed comes off in patches</h2>
      <p className="mt-3 text-gray-300">
        Review your temperature and humidity readings. If you think an eye cap is still on, leave it alone and ask a reptile veterinarian for advice. If patchy sheds keep happening, bring your readings and shed dates when you talk with the vet.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={retainedShedGuide}>Veterinary guidance on retained shed and eye caps</a>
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
