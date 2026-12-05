import Image from "next/image";
import { GUIDE } from "@/lib/guide";

export function PublicationCover() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="relative h-[500px] w-full bg-gray-200">
        <Image
          src="/images/species/ball-python/cover.jpg"
          alt={`${GUIDE.species} Cover`}
          fill
          sizes="(max-width: 1024px) calc(100vw - 48px), 976px"
          className="object-cover"
        />
      </div>
    </section>
  );
}