import type { LessonExtended, QuizQuestion } from "../../types/course";

type Question = [prompt: string, correct: string, distractor: string, distractor2: string];

interface Chapter {
  number: number;
  slug: string;
  title: string;
  summary: string;
  duration: string;
  checks: Question[];
  exam: Question[];
}

// Lesson numbers are permanent IDs used by URLs and saved completion records.
const chapters: Chapter[] = [
  {
    number: 1,
    slug: "introduction",
    title: "Introduction",
    summary: "Use the guide to build evidence-informed care habits. Plan for specialized care and a long-term commitment. Learn the species’ natural history before designing its enclosure.",
    duration: "10 min",
    checks: [
      ["What should guide a change in husbandry?","Evidence and observations of the animal","The popularity of a social media post","Equipment branding"],
      ["When should a first-time keeper begin learning about care?","Before acquiring the snake","After the first feeding problem","When the snake reaches adult size"],
      ["How should you plan for a ball python’s care?","As a long-term commitment","As a short-term project","Around the first shed only"],
      ["What helps explain why a captive enclosure needs specific features?","The species’ natural history","The color of the snake’s pattern","The age of the enclosure"],
      ["What kind of care should a prospective keeper expect?","Specialized care suited to the species","The same care as any other pet snake","Only occasional feeding and cleaning"],
    ],
    exam: [
      ["A friend offers you a ball python this weekend, but you have not researched its needs. What should you do?","Wait while you learn and prepare for its care","Accept and use the enclosure for your previous pet","Accept and plan to learn after its first shed"],
      ["Two care suggestions conflict. What should guide your decision?","The evidence behind each suggestion and the animal’s observed needs","Whichever suggestion has more likes","Whichever suggestion uses a familiar brand"],
    ],
  },
  {
    number: 2,
    slug: "natural-history",
    title: "Natural History",
    summary: "Ball pythons are native to West and Central Africa. They use sheltered microhabitats, are active mainly around dusk and at night, and hunt by ambush. Their natural history informs the use of secure hides and a thermal gradient.",
    duration: "15 min",
    checks: [
      ["Where are ball pythons native?","West and Central Africa","Central America","Northern Australia"],
      ["When are ball pythons primarily active?","Around dusk and at night","Only at midday","Only after sunrise"],
      ["How do ball pythons typically hunt?","They wait in ambush","They chase prey over long distances","They hunt cooperatively in groups"],
      ["Which enclosure feature reflects their use of natural shelter?","Multiple secure hides","One large open basking area","A clear enclosure with no cover"],
      ["How can an enclosure support natural thermoregulation?","Offer warmer and cooler areas","Hold both ends at the same temperature","Heat the entire floor evenly"],
    ],
    exam: [
      ["A snake remains in its hide at midday but explores in the evening. What does natural history suggest?","Evening activity fits the species’ usual pattern","A healthy ball python should be active mainly at noon","This pattern shows it needs lights left on all night"],
      ["Which design best reflects how ball pythons use their natural habitat?","Sheltered areas across a thermal gradient","A fully exposed enclosure with uniform warmth","A warm hide with no cooler retreat"],
    ],
  },
  {
    number: 3,
    slug: "is-a-ball-python-right-for-you",
    title: "Is a Ball Python Right for You?",
    summary: "Consider the time, cost and space needed for decades of care. Plan for adult housing, frozen-thawed rodents, changes in your living situation, and access to routine and emergency reptile veterinary care.",
    duration: "15 min",
    checks: [
      ["What lifespan should a prospective keeper be prepared for?","20–30 years or more","Five to seven years","Ten to twelve years"],
      ["Which enclosure should you make room for before deciding?","The eventual adult enclosure","A hatchling enclosure only","A transport carrier only"],
      ["What food should you be comfortable storing and offering?","Frozen-thawed rodents","Commercial insect pellets","Prepared fruit"],
      ["Which veterinary costs should you budget for?","Routine and emergency reptile care","Only an initial examination","Only emergency visits"],
      ["Which scenario belongs in a long-term care plan?","A move or a major schedule change","Only the first week at home","Only the first enclosure purchase"],
    ],
    exam: [
      ["You will move in two years. What should you consider before adopting?","Whether future housing can accommodate the adult enclosure and ongoing care","Whether the snake will need care only until the move","Whether a transport box can double as permanent housing"],
      ["You can afford the enclosure but have no room in the budget for a vet. Which decision follows the guide?","Wait until you can budget for routine and emergency veterinary care","Proceed and budget for routine care only","Treat the purchase price as the full cost of ownership"],
    ],
  },
  {
    number: 4,
    slug: "preparing-before-you-buy",
    title: "Preparing Before You Buy",
    summary: "Assemble and test the enclosure before arrival. Monitor heat and humidity and verify heating for at least 48 hours. Budget for supplies, food, routine veterinary care and emergencies. Keep veterinary contact details handy and plan household responsibilities.",
    duration: "15 min",
    checks: [
      ["When should your enclosure be assembled and operating?","Before bringing the snake home","After the first meal","Once the snake outgrows its carrier"],
      ["What does the chapter’s checklist say about testing the heat before arrival?","Test it for at least 48 hours","Test it once at midday","Wait to test it with the snake inside"],
      ["What instrument helps you verify enclosure humidity?","A hygrometer","A scale","A thermostat alone"],
      ["What veterinary information should be available to the household?","Contact details and emergency hours","Only the clinic’s name","Only the cost of a routine visit"],
      ["What should the budget cover beyond the initial setup?","Food, supplies and veterinary expenses","Only the next enclosure","Only optional decorations"],
    ],
    exam: [
      ["You install a new enclosure heater the night before pickup. What should you do?","Delay pickup until you have tested the setup and verified conditions","Assume the heater will maintain conditions because it turns on","Use the snake’s location to make the first temperature check"],
      ["A housemate will care for the snake while you travel. What should you discuss beforehand?","Feeding, cleaning and veterinary emergency contacts","The enclosure model and nothing else","Only where you bought the snake"],
    ],
  },
  {
    number: 5,
    slug: "selecting-a-healthy-ball-python",
    title: "Selecting a Healthy Ball Python",
    summary: "Choose a reputable rescue or breeder who shares feeding, shedding and medical history. Observe breathing at rest, body condition, eyes and skin. Cloudy eyes can occur before a shed, while persistent cloudiness, discharge or swelling warrants closer evaluation. Visual checks cannot guarantee health.",
    duration: "12 min",
    checks: [
      ["What history should you ask a rescue or breeder to share?","Feeding, shedding and veterinary history","Only the snake’s color and pattern","Only the enclosure brand"],
      ["How should breathing generally sound while the snake rests?","Quiet","Regularly wheezy","Audibly clicking"],
      ["When can cloudy eyes be part of a normal cycle?","Just before shedding","Immediately after every meal","Whenever the snake sleeps"],
      ["What does a visual check establish?","Whether there are visible concerns that need further evaluation","Whether the animal is free of all illness","Whether quarantine can be skipped"],
      ["How should you respond if a seller refuses to answer basic care questions?","Consider another source","Use appearance as the sole deciding factor","Commit before asking again"],
    ],
    exam: [
      ["A seller says eye discharge is always normal before a shed. How should you respond?","Ask for further evaluation before making a decision","Treat the discharge as proof that shedding is complete","Ignore the discharge if the snake has eaten"],
      ["A snake appears alert, but the seller has no feeding or medical information. What can you conclude?","Appearance alone cannot establish the animal’s health or history","Its appearance confirms that veterinary care has never been needed","Alertness confirms it has been eating consistently"],
    ],
  },
  {
    number: 6,
    slug: "quarantine-biosecurity",
    title: "Quarantine and Biosecurity",
    summary: "House new reptiles separately and use dedicated supplies. Wash your hands, monitor the animal daily and keep records. Review feeding, body condition and health observations before ending quarantine, and contact a reptile veterinarian if concerning signs develop.",
    duration: "15 min",
    checks: [
      ["Which new arrivals should be quarantined?","Every newly acquired ball python","Only snakes with visible parasites","Only snakes with unknown ages"],
      ["How should you house a new arrival during quarantine?","Separately from resident reptiles","In a shared enclosure with an established snake","In alternating use of a resident enclosure"],
      ["What helps prevent transfer between enclosures?","Dedicated equipment and handwashing","Sharing tools when snakes look healthy","Sharing equipment if feeding days differ"],
      ["What should you do while the snake is in quarantine?","Observe it closely each day and keep records","Wait until the end to note changes","Track only the enclosure temperature"],
      ["What should you consider before ending quarantine?","Feeding, body condition and whether concerning signs have appeared","Whether the snake has eaten once","Whether a permanent enclosure is empty"],
    ],
    exam: [
      ["You have just finished working with a new arrival. What helps protect your resident reptiles?","Wash your hands and keep the new arrival’s tools separate","Share tools once the new arrival accepts a meal","Use separate tools only if the snakes show symptoms"],
      ["A new arrival has eaten once and a permanent enclosure is ready. What else matters before ending quarantine?","Ongoing feeding, stable body condition and health observations","The arrival’s purchase date alone","Whether the resident enclosure has recently been cleaned"],
    ],
  },
  {
    number: 7,
    slug: "enclosure-design",
    title: "Enclosure Design",
    summary: "Plan for a secure, ventilated enclosure that supports stable heat and humidity. Include warm and cool areas, secure hides, water, substrate and opportunities to climb or explore. Inspect latches, door gaps and cable openings and spot-clean waste promptly.",
    duration: "15 min",
    checks: [
      ["Which set of features matters most when choosing enclosure construction?","Security, ventilation and stable conditions","Transparency, color and matching furniture","Material alone, regardless of the design"],
      ["Where should secure hides be available?","On both the warm and cool sides","Only at the warm end","Only in the center"],
      ["What should be checked alongside door latches to prevent escapes?","Gaps around lids and cable openings","The color of the background","The shape of the water bowl"],
      ["Which furnishing provides exercise and enrichment?","Secure climbing branches or cork bark","A bare floor with one hide","A second water bowl in place of cover"],
      ["When should you spot-clean waste?","Whenever you find it","Only during a deep clean","Only before feeding"],
    ],
    exam: [
      ["A secure enclosure has one hide on the warm end. What would improve the setup?","Add a secure hide on the cool end","Move the only hide to the center","Replace the hide with an exposed platform"],
      ["The enclosure doors lock, but a large gap surrounds a power cable. What should you do?","Secure the opening so the snake cannot escape through it","Rely on the door lock","Place a water bowl near the gap"],
    ],
  },
  {
    number: 8,
    slug: "heating-temperature",
    title: "Heating & Temperature",
    summary: "Ball pythons rely on external heat. Provide a warm and cool end so the snake can choose between temperatures. Control heat sources with a thermostat, secure probes, verify temperatures independently, and guard exposed heating elements.",
    duration: "15 min",
    checks: [
      ["Why provide a warm side and a cool side?","So the snake can move between temperatures","So every spot reaches the same temperature","So a thermostat is unnecessary"],
      ["What should control each heat source?","A thermostat","A hygrometer","A timer alone"],
      ["What can you use to check a surface temperature?","An infrared temperature gun","A humidity probe","A feeding scale"],
      ["What should you do with an exposed heating element?","Guard it against contact","Use it unguarded if the enclosure is large","Place a hide directly against it"],
      ["When should you verify that the installed heat system works?","Before introducing the snake","After its first shed","Only when the room gets colder"],
    ],
    exam: [
      ["The thermostat reports its target, but you have not checked the basking surface. What should you do?","Verify the surface with an infrared temperature gun","Assume the thermostat setting is the surface temperature","Use the humidity reading to estimate the temperature"],
      ["Both ends of the enclosure are equally warm. What is missing?","A cooler retreat that lets the snake regulate its temperature","A second heater set to the same target","A timer to keep both ends warm together"],
    ],
  },
  {
    number: 9,
    slug: "humidity-hydration",
    title: "Humidity & Hydration",
    summary: "Measure humidity at snake level on both sides. Inspect the substrate surface and ventilation before adding water, and keep clean drinking water available. Seek veterinary advice when shedding problems persist and leave retained eye caps alone.",
    duration: "12 min",
    checks: [
      ["Where should humidity readings be taken?","At snake level on both sides","At the room door only","Above the enclosure lid"],
      ["What should you check before adding moisture?","Substrate surface and ventilation","Only the water bowl’s size","Only the room temperature"],
      ["When should clean drinking water be available?","At all times","Only after feeding","Only during a shed"],
      ["What should you do if you see a retained eye cap?","Leave it alone and seek advice if shedding problems persist","Peel it off by hand","Remove drinking water until it comes away"],
      ["Which observation is useful alongside a low humidity reading?","Whether the substrate surface is already wet","Whether the water bowl matches the hides","Whether the snake ate in a different enclosure"],
    ],
    exam: [
      ["The hygrometer reads low, but the substrate surface is visibly wet. What should you do before adding more moisture?","Check readings at snake level on both sides and inspect ventilation","Add more water immediately","Use the size of the water dish as your only humidity indicator"],
      ["The snake has had shedding problems more than once. What is the appropriate next step?","Check conditions and consult a reptile veterinarian","Remove any retained eye caps by hand","Remove the water bowl until the next shed"],
    ],
  },
  {
    number: 10,
    slug: "health-preventive-care",
    title: "Health & Preventive Care",
    summary: "Arrange an initial exam with a reptile veterinarian and discuss preventive care. Keep a log of weight, meals, sheds and waste. Open-mouth breathing at rest, severe injury, prolapse or collapse call for urgent veterinary care.",
    duration: "12 min",
    checks: [
      ["When should you first plan to consult a reptile veterinarian?","Arrange an initial examination and discuss preventive checks","Wait for a serious emergency","Wait until the snake reaches adulthood"],
      ["Which records help a veterinarian assess changes over time?","Weight, meals, sheds and waste","The color of new furnishings","Only the purchase date"],
      ["What should you do if a ball python is breathing with its mouth open at rest?","Seek urgent veterinary care","Wait until the next scheduled feeding","Increase handling to check its activity"],
      ["What should you do with leftover medication when a new symptom appears?","Contact a reptile veterinarian for guidance","Give the dose previously used for another animal","Mix it into drinking water"],
      ["Which event warrants urgent veterinary care?","Collapse","Normal hiding during the day","A completed shed"],
    ],
    exam: [
      ["You notice open-mouth breathing while the snake is resting. Which response fits the guide?","Arrange urgent reptile veterinary care","Wait for the next scheduled routine check","Try medication left over from a previous illness"],
      ["You are preparing for a preventive care visit. What would help the veterinarian spot a trend?","A dated record of weight, meals, sheds and waste","The enclosure brand alone","A single weight with no date"],
    ],
  },
  {
    number: 11,
    slug: "common-mistakes-troubleshooting",
    title: "Common Mistakes & Troubleshooting",
    summary: "Start troubleshooting with measured temperatures and humidity, recent meals, weight and equipment changes. Address immediate hazards first. For a nonurgent problem, change one variable at a time and record the response. Persistent appetite changes with weight loss, abnormal breathing or repeated regurgitation warrant veterinary assessment.",
    duration: "12 min",
    checks: [
      ["What information should you collect when troubleshooting?","Measured conditions and recent feeding, weight and equipment history","Only the enclosure brand","Only the temperature set on the thermostat"],
      ["What comes first when you discover an immediate hazard?","Correct the hazard","Wait to see whether it changes by itself","Start adjusting unrelated settings"],
      ["How should you test changes for a nonurgent issue?","Change one variable and record the response","Change heat, humidity and feeding together","Make a different change every day without recording it"],
      ["What should you do about repeated regurgitation?","Seek veterinary assessment","Offer a larger meal","Switch prey repeatedly without tracking results"],
      ["Which appetite change calls for veterinary assessment?","Persistent appetite changes accompanied by weight loss","A change in the type of feeding tongs used","A missed log entry without a change in appetite"],
    ],
    exam: [
      ["Food refusal comes with weight loss over several observations. What should you do?","Seek veterinary assessment and bring your measurements and logs","Keep offering larger meals without assessing the weight trend","Record only the next meal before making any plan"],
      ["You have ruled out immediate hazards in a nonurgent troubleshooting case. How can you tell whether one adjustment helps?","Change a single variable and record what follows","Change several settings at once and compare after one day","Recreate the enclosure without recording its original settings"],
    ],
  },
  {
    number: 12,
    slug: "substrate-maintenance",
    title: "Substrate & Enclosure Maintenance",
    summary: "Choose untreated bedding without fertilizers or pesticides. Remove waste promptly, check for mold and replace contaminated bedding. Disposable paper makes observation easier during quarantine. Follow the disinfectant’s directions and let equipment dry before reuse.",
    duration: "12 min",
    checks: [
      ["Which material should you choose for bedding?","An untreated material free of fertilizer and pesticides","Mulch treated with pesticide","Fertilizer-enriched potting soil"],
      ["When should you remove waste from the substrate?","As soon as you find it","At the next scheduled full clean","Only when an odor develops"],
      ["Which bedding makes quarantine observations easier?","Plain disposable paper","A deep blend of loose materials","A thick layer of leaf litter"],
      ["What should you do with contaminated or moldy bedding?","Remove and replace it","Cover it with clean bedding","Stir it into the clean area"],
      ["How should you use an enclosure disinfectant?","Follow its directions, rinse as directed and allow equipment to dry","Estimate a stronger dilution for every product","Put equipment back before it dries"],
    ],
    exam: [
      ["You find a soiled patch in otherwise clean bedding. What should you do?","Remove the waste and replace the contaminated bedding promptly","Mix the soiled patch into surrounding dry bedding","Wait for the next scheduled deep clean"],
      ["You just disinfected a hide. What should happen before reuse?","Follow the product’s rinsing instructions and let the hide dry","Return it once it looks clean, regardless of the label","Add another disinfectant while the first is still wet"],
    ],
  },
  {
    number: 13,
    slug: "lighting-uvb",
    title: "Lighting & UVB",
    summary: "Use a timer for a consistent day and night cycle, and provide darkness overnight. Offer shaded retreats. Follow lamp-specific guidance on distance and mesh, and use measured output when assessing UVB exposure.",
    duration: "10 min",
    checks: [
      ["What makes the day and night cycle consistent?","A timer","Leaving the lamp on continuously","Switching it on only during handling"],
      ["What should the enclosure provide overnight?","Darkness","The same light as during the day","An always-on UVB lamp"],
      ["What allows the snake to move away from light exposure?","Shaded retreats","A brighter lamp over each hide","A uniformly lit enclosure"],
      ["What should you consult when placing a UVB lamp over mesh?","The lamp’s distance and mesh guidance","Directions for any lamp of similar size","The enclosure’s water bowl instructions"],
      ["What best indicates UVB exposure at the snake’s level?","Measured UVB output","Lamp wattage alone","Visible brightness alone"],
    ],
    exam: [
      ["You move a UVB fixture above a mesh lid. What should you check?","Lamp-specific distance and mesh guidance and UVB output at snake level","Only whether the same lamp wattage is still in use","Only how bright the enclosure looks"],
      ["Your enclosure has a daytime lighting timer but every hide is brightly lit. What should you add?","A shaded retreat so the snake can avoid exposure","A brighter lamp to make lighting more even","Night lighting to extend exposure"],
    ],
  },
  {
    number: 14,
    slug: "feeding-nutrition",
    title: "Feeding & Nutrition",
    summary: "Choose appropriately sized whole prey from a reputable supplier. Thaw frozen prey in the refrigerator, warm it before offering with tongs and discard anything uneaten. Track weight and body condition to guide feeding intervals. Avoid live prey injuries and unnecessary post-meal handling.",
    duration: "12 min",
    checks: [
      ["What type of prey does the guide recommend?","Appropriately sized whole prey from a reputable supplier","A portion of prepared meat","Any rodent regardless of size"],
      ["Where should frozen prey be thawed?","In the refrigerator","On the counter overnight","Inside the snake’s enclosure"],
      ["How should you offer properly thawed and warmed prey?","Use feeding tongs","Place it in the water bowl","Hold it directly by hand"],
      ["What should happen to uneaten prey?","Discard it","Refreeze it for the next meal","Leave it in the enclosure for several days"],
      ["What helps you decide whether feeding intervals need adjustment?","Weight trends and body condition","The enclosure’s age","The calendar alone"],
    ],
    exam: [
      ["A thawed rodent is still uneaten after the feeding offer. How should you handle it?","Discard the uneaten prey","Refreeze it for the next scheduled meal","Keep it to reoffer the following day"],
      ["You have followed a fixed feeding calendar, but the snake’s weight and body condition are changing. What should you review?","Whether portion size and feeding intervals suit the animal’s condition","Whether tongs should be replaced solely because of age","Whether the exact same calendar should be followed regardless"],
    ],
  },
  {
    number: 15,
    slug: "handling-behavior",
    title: "Handling & Behavior",
    summary: "Let a new snake settle and establish feeding before optional handling. Keep sessions low and secure, support the body, and stop if the snake repeatedly tries to escape or becomes defensive. Provide opportunities to climb and explore in a secure enclosure, and wash hands before and after contact.",
    duration: "10 min",
    checks: [
      ["When should optional handling of a new arrival begin?","After it has settled and established feeding","Immediately on arrival","Before its first opportunity to settle"],
      ["How should you hold the snake during a session?","Support its body and keep it low and secure","Lift it by the tail","Hold it high with much of its body unsupported"],
      ["What should you do if the snake repeatedly tries to escape?","End the session and let it settle","Lengthen the session","Hold it more tightly until it stops"],
      ["How can the enclosure encourage exploration?","Offer secure climbing opportunities and cover","Keep furnishings out so the floor stays bare","Leave the door open while unattended"],
      ["When should you wash your hands around handling?","Before and after contact","Only after contact","Only when your hands look dirty"],
    ],
    exam: [
      ["A newly arrived snake has not established feeding. A visitor asks to hold it. What should you do?","Give it time to settle and establish feeding before optional handling","Handle it so it becomes used to visitors immediately","Plan handling around the visitor’s availability alone"],
      ["During handling, a snake repeatedly pulls away and becomes defensive. What should you do?","End the session and return it safely to the enclosure","Extend the session until the snake gives up trying to move","Keep holding it while moving farther from the enclosure"],
    ],
  },
];

function questionsFor(chapter: Chapter, kind: "checks" | "exam"): QuizQuestion[] {
  return chapter[kind].map(([question, ...options], index) => ({
    id: `${chapter.slug}-${kind}-${index + 1}`,
    lesson: chapter.number,
    question,
    options,
    answer: 0,
    ...(kind === "exam" ? {
      explanation: chapter.summary,
      references: [`/guides/ball-python/${chapter.slug}`],
    } : {}),
  }));
}

export const ballPythonLessons: LessonExtended[] = chapters.map((chapter) => ({
  number: chapter.number,
  title: chapter.title,
  description: chapter.summary,
  duration: chapter.duration,
  difficulty: "Beginner",
  guideHref: `/guides/ball-python/${chapter.slug}`,
  quizQuestions: questionsFor(chapter, "checks"),
}));

export const ballPythonFinalExam = chapters.flatMap((chapter) => questionsFor(chapter, "exam"));
