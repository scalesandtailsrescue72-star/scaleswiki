import Link from "next/link";
import EnclosureLayoutDiagram from "./EnclosureLayoutDiagram";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
<p className="text-sm text-gray-400">Educational content — veterinary review not confirmed. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
<h2 className="mt-10 text-3xl font-bold">Why the Enclosure Matters</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">The enclosure is the foundation of successful Ball Python husbandry.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">A properly designed enclosure provides security, allows natural behaviors, supports correct temperatures and humidity, and helps reduce stress. Even the best heating equipment or substrate cannot compensate for a poorly planned enclosure.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">Think of the enclosure as your Ball Python's permanent home—not simply a container.</p>
<h2 className="mt-10 text-3xl font-bold">Choosing the Right Enclosure</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Modern Ball Python enclosures are available in several materials, including:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>PVC</li>
<li>Glass</li>
<li>Wood (properly sealed)</li>
<li>HDPE and other reptile-specific materials</li>
</ul>
<p className="mt-4 text-lg leading-8 text-gray-300">Each has advantages and disadvantages, but the most important qualities are:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>Security</li>
<li>Proper ventilation</li>
<li>Ease of cleaning</li>
<li>Ability to maintain stable temperatures and humidity</li>
</ul>
<h2 className="mt-10 text-3xl font-bold">Enclosure Size</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">A Ball Python should have enough room to explore, thermoregulate, and perform natural behaviors.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">The enclosure should provide:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>A warm side</li>
<li>A cool side</li>
<li>Multiple secure hiding places</li>
<li>Space for enrichment</li>
<li>Room for exercise</li>
</ul>
<p className="mt-4 text-lg leading-8 text-gray-300">The goal is not simply a large enclosure, but one that is properly furnished so the snake feels secure.</p>
<h2 className="mt-10 text-3xl font-bold">Security</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Ball Pythons are surprisingly strong and capable escape artists.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">Every enclosure should have:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>Secure locks or latches</li>
<li>Tight-fitting doors or lids</li>
<li>No gaps large enough for escape</li>
<li>Properly secured cable openings</li>
</ul>
<p className="mt-4 text-lg leading-8 text-gray-300">Always double-check that doors are closed after maintenance or handling.</p>
<h2 className="mt-10 text-3xl font-bold">Interior Layout</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">A well-designed enclosure should include:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>Put a snug hide at each end so the snake can choose a temperature while staying sheltered.</li>
<li>Place a stable bowl of fresh water where you can reach it for cleaning.</li>
<li>Anchor branches and add cover such as cork bark or plants. Keep a clear route between the hides.</li>
<li>Choose bedding for the setup using the examples below.</li>
</ul>
<EnclosureLayoutDiagram />
<p className="mt-4 text-sm text-gray-400">See the <a href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf" className="text-green-300 underline">Royal Veterinary College, Royal Python Care</a> and <a href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython" className="text-green-300 underline">RSPCA’s royal python guidance</a> for the layout and furnishings.</p>
<h3 className="mt-8 text-2xl font-semibold">Choose bedding for the setup</h3>
<ul className="mt-4 list-disc space-y-3 pl-6 text-gray-300">
<li><strong>For a long-term enclosure,</strong> consider reptile-grade cypress mulch or an organic soil substrate made for reptiles. Check humidity with a hygrometer and inspect the bedding regularly for damp patches and mold.</li>
<li><strong>For short-term quarantine,</strong> use plain paper towels so you can see waste and replace soiled bedding easily.</li>
</ul>
<p className="mt-4 text-sm text-gray-400">See the <a href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf" className="text-green-300 underline">Royal Veterinary College housing guidance</a> and <a href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython" className="text-green-300 underline">RSPCA substrate guidance</a> for bedding options. For cleaning and upkeep, read <Link href="/guides/ball-python/substrate-maintenance" className="text-green-300 underline">Substrate &amp; Enclosure Maintenance</Link>.</p>
<h2 className="mt-10 text-3xl font-bold">Thermal Gradient</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">One side of the enclosure should provide a warm area while the opposite side remains cooler.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">This thermal gradient allows the Ball Python to regulate its own body temperature naturally.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">Connect the heater to a thermostat and check temperatures at both ends with independent thermometers. Use a hygrometer to check humidity. See the <a href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf" className="text-green-300 underline">Royal Veterinary College’s temperature and humidity guidance</a> and the ScalesWiki chapter on <Link href="/guides/ball-python/heating-temperature" className="text-green-300 underline">Heating &amp; Temperature</Link>.</p>
<h2 className="mt-10 text-3xl font-bold">Ventilation</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Fresh air is essential.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">Too little ventilation can contribute to stale air, while excessive ventilation can make maintaining humidity difficult.</p>
<p className="mt-4 text-lg leading-8 text-gray-300">The goal is a balance that provides healthy airflow while supporting proper environmental conditions.</p>
<h2 className="mt-10 text-3xl font-bold">Cleanliness and Maintenance</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Routine maintenance should include:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>Spot cleaning whenever waste is found</li>
<li>Regular water bowl cleaning</li>
<li>Monitoring temperatures and humidity</li>
<li>Inspecting equipment</li>
<li>Periodic deep cleaning when appropriate</li>
</ul>
<p className="mt-4 text-lg leading-8 text-gray-300">A clean enclosure helps support long-term health.</p>
<h2 className="mt-10 text-3xl font-bold">Common Mistakes</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Some common enclosure mistakes include:</p>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>Purchasing an enclosure that is too small</li>
<li>Providing only one hide</li>
<li>Failing to secure the enclosure properly</li>
<li>Relying on inaccurate gauges</li>
<li>Overcrowding the enclosure with decorations</li>
<li>Leaving the enclosure too open with no cover</li>
</ul>
<p className="mt-4 text-lg leading-8 text-gray-300">Planning the enclosure carefully prevents many husbandry problems.</p>
<h2 className="mt-10 text-3xl font-bold">🐍 Did You Know?</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Wild Ball Pythons spend much of their time hidden inside burrows, termite mounds, or dense vegetation. Providing secure hiding places allows captive snakes to display these natural behaviors.</p>
<h2 className="mt-10 text-3xl font-bold">💡 Keeper Tip</h2>
<p className="mt-4 text-lg leading-8 text-gray-300">Build and test the complete enclosure before bringing your Ball Python home. Stable temperatures, humidity, and security are easier to verify before the animal arrives.</p>
<h2 className="mt-10 text-3xl font-bold">Key Points</h2>
<ul className="mt-4 list-disc space-y-2 pl-6 text-gray-300">
<li>The enclosure forms the foundation of proper husbandry.</li>
<li>Provide both warm and cool areas.</li>
<li>Include multiple secure hides.</li>
<li>Maintain good ventilation while supporting humidity.</li>
<li>Inspect and maintain the enclosure regularly.</li>
</ul>
{showGuideNavigation && (<section className="mt-12 rounded-xl border border-green-500/30 p-6"><h2 className="text-2xl font-bold">Continue learning</h2><div className="mt-4 flex flex-wrap gap-4"><Link className="text-green-300 underline" href="/species/ball-python">Complete care reference</Link><Link className="text-green-300 underline" href="/api/download-free-guide">Free Quick-Start PDF</Link><Link className="text-green-300 underline" href="/academy/ball-python">Ball Python Academy</Link></div></section>)}
    </>
  );
}
