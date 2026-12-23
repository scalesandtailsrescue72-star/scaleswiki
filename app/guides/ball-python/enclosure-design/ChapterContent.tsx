import Link from "next/link";
import EnclosureLayoutDiagram from "./EnclosureLayoutDiagram";

const rvcCareSheet =
  "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf";
const rspcaCareGuide = "https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Set up the enclosure before you bring your ball python home. With the doors shut, check the latches and look for gaps around the cords. Then check the temperature at both ends and make sure your snake will have a place to hide on either side.
      </p>

      <h2 className="mt-10 text-3xl font-bold">Pick an enclosure you can work with</h2>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        PVC, glass, sealed wood, and other reptile-safe materials can work. Check that the doors close securely, the vents stay clear, and you can get to the corners to clean. Choose an enclosure long enough for your snake to stretch out, with room for a warm side, a cool side, and secure furnishings.
      </p>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Check around door tracks, lids, and cable openings before you move the snake in. Get in the habit of checking the latch again every time you finish feeding, cleaning, or handling.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        For sizing, ventilation, and furnishings, see the <a className="text-green-300 underline" href={rvcCareSheet}>Royal Veterinary College’s royal python housing guidance</a>.
      </p>

      <h2 className="mt-10 text-3xl font-bold">Put a hide on each side</h2>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Put a snug hide on the warm side and another on the cool side. That way your snake can change temperatures while staying under cover. Anchor any branches, add cover with cork bark or plants, and leave a clear route between the hides. Put a stable water bowl somewhere you can lift it out easily.
      </p>
      <EnclosureLayoutDiagram />
      <p className="mt-3 text-sm text-gray-400">
        The <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA’s royal python guide</a> explains how to size hides and choose sturdy branches.
      </p>

      <h3 className="mt-8 text-2xl font-semibold">Choose bedding for the setup</h3>
      <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-300">
        <li>For a long-term enclosure, consider reptile-grade cypress mulch or an organic soil substrate made for reptiles. Check the humidity with a hygrometer and look for persistently wet areas or mold when you spot-clean.</li>
        <li>For short-term quarantine, plain paper towels make it easy to see waste and swap out the soiled bedding.</li>
      </ul>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        At Scales &amp; Tails Rescue, we used paper bedding for a corn snake in quarantine. Keeping that setup simple let us check and change the bedding without having to dig through loose substrate.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        See the <a className="text-green-300 underline" href={rvcCareSheet}>Royal Veterinary College’s bedding examples</a> and <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA substrate guidance</a>. For cleaning and upkeep, read <Link className="text-green-300 underline" href="/guides/ball-python/substrate-maintenance">Substrate &amp; Enclosure Maintenance</Link>.
      </p>

      <h2 className="mt-10 text-3xl font-bold">Run the setup before move-in</h2>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Connect the heater to a thermostat. Use separate thermometers to check the warm and cool sides, and a hygrometer to check humidity. Let the enclosure run before the snake arrives so you can make adjustments while it’s empty.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        See the <a className="text-green-300 underline" href={rvcCareSheet}>Royal Veterinary College’s temperature and humidity guidance</a> and the ScalesWiki chapter on <Link className="text-green-300 underline" href="/guides/ball-python/heating-temperature">Heating &amp; Temperature</Link>.
      </p>

      <h2 className="mt-10 text-3xl font-bold">What to check once the snake is home</h2>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Pick up waste when you see it. Check the water bowl, read the gauges, and take a quick look at the heater and vents. Keep the bowl easy to reach and the furnishings easy to move when it’s time for a deeper clean.
      </p>

      {showGuideNavigation && (
        <section className="mt-12 rounded-xl border border-green-500/30 p-6">
          <h2 className="text-2xl font-bold">Continue learning</h2>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link className="text-green-300 underline" href="/species/ball-python">Complete care reference</Link>
            <Link className="text-green-300 underline" href="/api/download-free-guide">Free Quick-Start PDF</Link>
            <Link className="text-green-300 underline" href="/academy/ball-python">Ball Python Academy</Link>
          </div>
        </section>
      )}
    </>
  );
}
