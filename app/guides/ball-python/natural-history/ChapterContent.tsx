import Link from "next/link";

export default function ChapterContent() {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        If your ball python spends the afternoon under cover and comes out around dusk, that fits its usual activity pattern. You may see more of its behavior by watching quietly in the evening.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Where ball pythons live and hunt</h2>
      <p className="mt-3 text-gray-300">
        Ball pythons are native to West and Central Africa. They use sheltered places such as burrows and termite mounds. They can climb, and they typically hunt by waiting for prey to come close enough to strike.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.animaldiversity.org/accounts/Python_regius/">Animal Diversity Web species account</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Give the snake cover at both ends</h2>
      <p className="mt-3 text-gray-300">
        Offer a snug hide at the warm end and another at the cool end. With both in place, the snake can change temperatures while staying hidden. Sturdy branches and cover give it more ways to use the enclosure.
      </p>
      <p className="mt-3 text-gray-300">
        In a published comparison of housing systems, ball pythons showed a wider range of behaviors in furnished terrariums. Use that finding to think about what your snake can do in its enclosure.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
        {" · "}<a className="text-green-300 underline" href="https://pubmed.ncbi.nlm.nih.gov/34043634/">Hollandt and colleagues’ ball python housing study</a>
      </p>
    </>
  );
}
