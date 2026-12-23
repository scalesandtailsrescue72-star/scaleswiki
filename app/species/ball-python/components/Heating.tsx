import Link from "next/link";
import { Callout } from "@/app/components/ui/Callout";
import { SectionHeading } from "@/app/components/ui/SectionHeading";

export function Heating() {
  return (
    <section
  id="heating"
  className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
>

      <SectionHeading
        eyebrow="Heating"
        title="Creating a Safe Thermal Gradient"
        description="Ball Pythons rely on environmental temperatures to regulate their body functions. A properly designed thermal gradient allows them to choose the temperature they need throughout the day."
      />

      <p className="mt-5 text-gray-300">
        For a step-by-step setup, read <Link href="/articles/thermal-gradient-for-healthy-reptiles" className="font-semibold text-green-300 underline underline-offset-4 hover:text-green-200">how to build and measure a reptile thermal gradient</Link>.
      </p>

      <div className="mt-16 grid gap-8 md:grid-cols-2">

        <div className="rounded-3xl border border-white/10 bg-[#101B15] p-8">
          <h3 className="text-2xl font-bold text-white">Basking Area</h3>

          <p className="mt-4 text-gray-300">
            Daytime temperature
          </p>

          <p className="mt-2 text-3xl font-bold text-green-400">
            86–90°F (30–32°C)
          </p>

          <p className="mt-6 text-gray-300">
            Check the basking area at snake level with a digital thermometer. Use an infrared thermometer to check surfaces your snake can touch.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#101B15] p-8">
          <h3 className="text-2xl font-bold text-white">Cool End</h3>

          <p className="mt-4 text-gray-300">
            Daytime temperature
          </p>

          <p className="mt-2 text-3xl font-bold text-blue-400">
            75–79°F (24–26°C)
          </p>

          <p className="mt-6 text-gray-300">
            The cool side allows your Ball Python to cool down naturally and
            avoid overheating.
          </p>
        </div>

      </div>

      <p className="mt-4 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA daytime temperature guidance</a>
        {" · "}<Link className="text-green-300 underline" href="/guides/ball-python/heating-temperature">Heating &amp; Temperature chapter</Link>
      </p>

      <Callout
        type="tip"
        title="ScalesWiki Tip"
      >
        Always use a quality thermostat with every heat source. A thermostat
        helps maintain consistent temperatures and reduces the risk of
        overheating.
      </Callout>

      <Callout
        type="warning"
        title="Common Mistake"
      >
        Heat rocks are not recommended. They can develop localized hot spots
        capable of causing thermal burns even when the air
        temperature appears normal.
      </Callout>

      <Callout
        type="science"
        title="Science Note"
      >
        Ball Pythons regulate their body temperature behaviorally by moving
        between warmer and cooler areas. Providing a thermal gradient allows
        them to select the temperature that best supports digestion,
        activity, and other physiological processes.
      </Callout>

    </section>
  );
}