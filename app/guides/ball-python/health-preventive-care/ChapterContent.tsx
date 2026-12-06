import Link from "next/link";
import { Health } from "@/app/species/ball-python/components/Health";

export default function ChapterContent({ showGuideNavigation = false }: { showGuideNavigation?: boolean }) {
  return (
    <>
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Health />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Arrange an initial reptile veterinary examination and discuss routine preventive checks. Record weight, meals, shedding and waste. Open-mouth breathing at rest, severe injury, prolapse or collapse warrant urgent veterinary care. Do not use leftover medication or attempt invasive treatment at home.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link>{showGuideNavigation && <> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></>}</p>
    </>
  );
}
