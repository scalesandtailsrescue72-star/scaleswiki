import Link from "next/link";

export default function ChapterContent() {
  return (
    <>
      <p className="text-sm text-gray-400">
        Educational content. Veterinary review is pending. <Link className="underline" href="/veterinary-review">Review process</Link>.
      </p>

      <p className="mt-4 text-lg leading-8 text-gray-300">
        Think about where the adult enclosure will go, who can care for the snake when you’re away, and what you’ll do if it needs a vet after hours. Those answers will tell you more about whether a ball python fits your life than the purchase price will.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Make room for decades of care</h2>
      <p className="mt-3 text-gray-300">
        Plan for 20–30 years of care and potentially longer. Measure the space for the adult enclosure now. If you expect to move, consider whether your next place will allow a snake and have room for its setup.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.animaldiversity.org/accounts/Python_regius/">Animal Diversity Web species account</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
      </p>

      <h2 className="mt-8 text-2xl font-bold">Budget for the recurring costs</h2>
      <p className="mt-3 text-gray-300">
        Include frozen rodents, bedding, equipment replacement, electricity, routine exams and emergency veterinary care. Think through where you’ll store frozen prey and who will feed the snake if you travel.
      </p>
      <p className="mt-3 text-gray-300">
        If the space, food, or emergency care is hard to arrange right now, give yourself time to work it out before committing.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        <a className="text-green-300 underline" href="https://www.rspca.org.uk/adviceandwelfare/pets/other/royalpython">RSPCA royal python care guide</a>
        {" · "}<a className="text-green-300 underline" href="https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Royal-python-care-and-advice-Dec-2022-jh.pdf#page=1">Royal Veterinary College care sheet</a>
      </p>
    </>
  );
}
