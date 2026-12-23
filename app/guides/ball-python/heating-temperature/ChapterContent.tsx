import Link from "next/link";

const rspcaCareGuide = "https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython";
const rvcCareSheet =
  "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>
      <p className="mt-4 text-lg leading-8 text-gray-300">
        Heat one end of the enclosure and put a snug hide at each end. Your ball python can then warm up or cool down without having to give up cover.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Check the warm and cool ends</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-300">
        <li><strong>Basking area:</strong> 86–90°F (30–32°C).</li>
        <li><strong>Cool end:</strong> 75–79°F (24–26°C).</li>
      </ul>
      <p className="mt-3 text-gray-300">
        These are the RSPCA’s daytime targets. It recommends a digital thermometer at each end. Set the thermometers where the snake actually spends time, near its level. Use an infrared temperature gun to check the surface the snake can rest on, such as the top of a basking rock.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rspcaCareGuide}>RSPCA royal python temperature guidance</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Set up the heater and thermostat</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-gray-300">
        <li>Connect each heater to a compatible thermostat. Secure the thermostat probe where the heater and thermostat instructions specify.</li>
        <li>Guard any heating element the snake could reach, including by climbing.</li>
        <li>Run the enclosure while it’s empty. Check both ends during the day and overnight before moving your snake in.</li>
      </ol>
      <p className="mt-3 text-gray-300">
        If the thermostat says 90°F but you haven’t measured the basking rock, point an infrared thermometer at the rock before calling the setup ready. If both ends are equally warm, move the heat source toward one end and check both thermometers again.
      </p>
      <p className="mt-3 text-gray-300">
        Turn lights off at night. Use a thermostatically controlled heater that gives off no light if needed to keep the enclosure from dropping below about 75°F (24°C) overnight.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href={rvcCareSheet}>Royal Veterinary College guidance on thermostats, guards, and overnight heat</a>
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
