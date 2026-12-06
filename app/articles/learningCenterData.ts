export type LearningCategory =
  | "Husbandry & Enclosures"
  | "Feeding & Nutrition"
  | "Health & Wellness"
  | "Behavior & Handling"
  | "Research & Studies";

export type LearningArticle = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: LearningCategory;
  published: string;
  revised: string;
  summary: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  references: { label: string; url: string; note: string }[];
  related: { label: string; href: string }[];
};

const revised = "2026-12-06";

export const learningArticles: LearningArticle[] = [
  {
    slug: "ball-python-not-eating",
    title: "Ball Python Not Eating? A Calm, Step-by-Step Guide",
    seoTitle: "Ball Python Not Eating: What to Check and When to Call a Vet",
    description: "A measured guide to ball python food refusal: review weight, husbandry, prey and stress, and recognize when a reptile veterinarian should assess your snake.",
    category: "Feeding & Nutrition",
    published: revised,
    revised,
    summary: "A skipped meal is information, not a diagnosis. Use the snake's body condition, weight trend, behavior and husbandry to decide what to do next.",
    sections: [
      { heading: "Start with the whole snake", paragraphs: [
        "Ball pythons may refuse food for many reasons, including a recent move, seasonal or reproductive changes, prey presentation, stress, or illness. A refusal by itself cannot tell you which explanation is right, and a fixed number of skipped meals is not a safe universal threshold.",
        "Record the date and type of each offer, whether it was accepted, and the snake's weight on a consistent gram scale. Compare weights over time and look at body condition rather than reacting to a single reading. Hatchlings and juveniles have less reserve than healthy adults, so age and growth stage matter."
      ]},
      { heading: "Check the environment before changing the menu", paragraphs: [
        "Confirm that the enclosure has a species-appropriate warm-to-cool gradient and that the snake can choose secure hides on both ends. Measure temperatures where the snake rests; do not rely on a single dial thermometer or a reading taken high above the animal. Verify heat sources are controlled safely. Review current species guidance because target ranges depend on measurement location and equipment.",
        "Check humidity with a reliable hygrometer, along with ventilation, lighting schedule, water access, enclosure cover and recent changes. A new animal may need a quiet settling period. Avoid repeated handling, moving the enclosure, or offering food every day, which can add disturbance without identifying the cause."
      ], bullets: ["Warm and cool retreats remain available.", "The snake has snug hides and enough cover to feel secure.", "Temperature and humidity are measured, not guessed.", "Recent moves, shed cycles, breeding activity or equipment changes are recorded."]},
      { heading: "Review prey and feeding routine", paragraphs: [
        "Check that prey is an appropriate size for the individual and that the snake recognizes the prey type. If using frozen-thawed prey, thaw it safely and warm it evenly before offering; never microwave prey. Offer with clean feeding tongs in a calm, low-disturbance setting. Follow safe local animal-welfare rules and do not leave live prey unattended: prey can injure a snake.",
        "Do not force-feed, use scenting chemicals, or make repeated diet changes without veterinary advice. Assisted feeding and appetite stimulants can be medically risky and depend on the animal's condition and cause of anorexia."
      ]},
      { heading: "When to call a reptile veterinarian", paragraphs: [
        "Arrange a prompt examination if food refusal comes with weight loss, a change in body condition, unusual lethargy, regurgitation, abnormal stool, swelling, mouth changes, or suspected dehydration. Open-mouth breathing, wheezing, bubbles or discharge around the nose or mouth, marked weakness, or injury warrant urgent veterinary advice. Do not wait for a particular percentage of weight loss if other signs are present.",
        "A veterinarian can assess the snake, review husbandry, and decide whether diagnostic testing is needed. This article cannot determine whether fasting is normal for a particular animal."
      ]},
      { heading: "A simple tracking routine", paragraphs: [
        "Weigh at a consistent interval that is appropriate for the snake's age and health, and note meals, sheds, stools and relevant enclosure readings. Make one husbandry adjustment at a time where it is safe to do so, then observe the response. If the trend is worsening or you are unsure, bring the log and clear enclosure photographs to an exotics veterinarian."
      ], bullets: ["Log offers and meals without repeatedly offering food.", "Track body weight and condition over time.", "Correct measured husbandry problems first.", "Seek veterinary care for illness signs or concerning trends."]}
    ],
    references: [
      { label: "Merck Veterinary Manual: Management and Husbandry of Reptiles", url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles", note: "Veterinary overview of reptile husbandry, environmental factors and feeding." },
      { label: "Merck Veterinary Manual: Routine Health Care of Reptiles", url: "https://www.merckvetmanual.com/all-other-pets/reptiles/routine-health-care-of-reptiles", note: "Preventive health guidance; advises veterinary direction before changing feeding or attempting assisted feeding." },
      { label: "Merck Veterinary Manual: Nutrition in Snakes", url: "https://www.merckvetmanual.com/management-and-nutrition/nutrition-exotic-and-zoo-animals/nutrition-in-snakes", note: "Clinical nutrition reference for snakes." },
      { label: "Association of Reptile and Amphibian Veterinarians", url: "https://arav.org/", note: "Directory and resources for reptile-experienced veterinary care." }
    ],
    related: [
      { label: "Ball python species guide", href: "/species/ball-python" },
      { label: "Thermal gradient guide", href: "/articles/thermal-gradient-for-healthy-reptiles" },
      { label: "Ball Python 101 Academy", href: "/academy/ball-python" },
      { label: "Free feeding and health worksheets", href: "/guides/ball-python" }
    ]
  },
  {
    slug: "crested-gecko-diet",
    title: "Crested Gecko Diet: What the Evidence Actually Says",
    seoTitle: "Crested Gecko Diet: Complete Food, Insects, and Supplements",
    description: "How to feed a crested gecko with a complete formulated diet, appropriately prepared insects, careful supplement use, and attention to body condition.",
    category: "Feeding & Nutrition",
    published: revised,
    revised,
    summary: "A complete diet formulated for crested geckos is a practical staple. Insects can add variety, but their preparation and supplementation matter.",
    sections: [
      { heading: "Choose a complete staple", paragraphs: [
        "Crested geckos are omnivores. In captivity, a reputable complete powdered diet formulated specifically for crested geckos is a convenient nutritional base. Check the label to distinguish a complete diet from a treat or fruit-only blend, follow the manufacturer's mixing and storage directions, and keep fresh water available.",
        "Do not substitute baby food, fruit puree, or a homemade fruit-only mix as a complete long-term diet. Those foods are not reliably balanced for a reptile's calcium, phosphorus, protein, vitamins and trace nutrients. Avoid assuming that every commercial product or flavor is nutritionally equivalent; the label and formulation matter."
      ]},
      { heading: "Offer insects thoughtfully", paragraphs: [
        "Appropriately sized captive-bred feeder insects can provide dietary variety and opportunities for foraging. Gut-load feeders with a suitable nutritious food and use a calcium supplement only as directed for the gecko's overall diet and lighting plan. Insects have very different calcium-to-phosphorus profiles, so dusting and variety are not optional details when insects form a meaningful part of the diet.",
        "A five-week trial of 60 juvenile geckos compared one commercial diet with calcium-dusted Dubia roaches and papaya. Both groups grew; the roach-and-papaya group gained more weight during that short study. It does not establish that this combination is a superior lifelong diet: the trial was brief, limited to juveniles and one commercial formulation, and did not measure long-term health. Treat it as an early piece of evidence, not a universal prescription."
      ]},
      { heading: "Use supplements and UVB as a coordinated plan", paragraphs: [
        "Crested gecko keepers use different UVB and dietary vitamin D3 approaches. Species-specific UV exposure recommendations are still informed by limited field data and husbandry consensus. If you provide UVB, choose a low, measurable exposure with ample shade and a way for the gecko to move out of it. If relying on dietary D3, use a complete formulation and follow product directions. Do not stack supplements or increase doses because a gecko appears unwell; excessive supplementation can also cause harm.",
        "A reptile veterinarian can help assess the diet, lighting, body condition and any signs of metabolic bone disease. UVB bulb percentage alone does not tell you the UVI at the animal's level."
      ]},
      { heading: "Adjust portions to the individual", paragraphs: [
        "There is no single feeding calendar or portion that fits every age, growth rate and product. Follow the complete diet's label and watch whether the gecko is maintaining healthy condition and growing appropriately. Remove uneaten prepared food on the schedule stated by its manufacturer; warm, moist food can spoil. Track weight periodically with a gram scale, especially during growth or when appetite changes.",
        "Contact a reptile veterinarian for persistent refusal, weight loss, poor growth, abnormal droppings, weakness, tremors, a soft or distorted jaw, or difficulty climbing. These signs need assessment rather than a home supplement experiment."
      ], bullets: ["Use a product labeled as a complete crested gecko diet for the staple.", "Prepare, offer, store and discard it according to the label.", "Offer suitable feeder insects with appropriate gut-loading and calcium guidance.", "Track body condition and weight trends; seek veterinary help for concerning changes."]}
    ],
    references: [
      { label: "Merck Veterinary Manual: Nutrition in Reptiles", url: "https://www.merckvetmanual.com/management-and-nutrition/nutrition-exotic-and-zoo-animals/nutrition-in-reptiles", note: "Veterinary review of reptile nutrition, feeder nutrient variation and husbandry effects on feeding." },
      { label: "Merck Veterinary Manual: Nutritional, Metabolic, and Endocrine Diseases of Reptiles", url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/nutritional-metabolic-and-endocrine-diseases-of-reptiles", note: "Clinical signs and causes of nutritional disease, including metabolic bone disease." },
      { label: "Royal Veterinary College: Crested gecko care (2024)", url: "https://www.rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Crested%20gecko%20care%202024%20jh.pdf", note: "Veterinary hospital care sheet describing complete formulated diets and gut-loaded live food." },
      { label: "Brundage et al. (2024), juvenile crested gecko diet trial", url: "https://doi.org/10.17352/ijvsr.000147", note: "Five-week comparison of a commercial diet with calcium-dusted Dubia roaches and papaya in juvenile geckos; limited duration and scope." },
      { label: "Baines et al. (2016), The UV-Tool", url: "https://jzar.org/jzar/article/view/150", note: "Consensus framework for selecting UV lighting by species ecology and measured UV Index; some assignments rely on inference." }
    ],
    related: [
      { label: "Species care guides", href: "/species" },
      { label: "UVB lighting myths", href: "/articles/uvb-lighting-myths-guide" },
      { label: "ScalesWiki Academy", href: "/academy" },
      { label: "Free reptile-care resources", href: "/species" }
    ]
  },
  {
    slug: "reptile-body-language",
    title: "Reading Reptile Body Language: Notice, Pause, and Give Choice",
    seoTitle: "Reptile Body Language: Signs of Stress and Safer Handling",
    description: "Reptile behavior is context-dependent. Learn to notice avoidance, defensive displays, and changes from baseline, then make handling safer and less stressful.",
    category: "Behavior & Handling",
    published: revised,
    revised,
    summary: "No single posture translates neatly into an emotion. Read behavior in context, compare it with the animal's normal baseline, and let the reptile retreat.",
    sections: [
      { heading: "Read a pattern, not a single signal", paragraphs: [
        "Reptiles show behavior that can reflect fear, pain, arousal, exploration, thermoregulation, or ordinary species-specific activity. A freeze, tongue flick, gape, darkened color, or retreat does not have one universal meaning across reptiles. Look at the full context: what happened immediately before, what the animal does next, its normal routine, and whether the behavior repeats.",
        "Research reviews describe evidence that reptiles can experience states such as fear, stress and pain, while also pointing to gaps in the evidence. That supports a cautious welfare approach: assume an animal can be affected by handling, minimize unnecessary restraint, and provide a way to withdraw. It does not allow us to read an animal's exact feeling from one cue."
      ]},
      { heading: "Signals to take seriously", paragraphs: [
        "Repeated attempts to flee, defensive striking, hissing, gaping, tail lashing, vocalizing, musking, or persistent hiding during an interaction are reasons to pause. Some geckos can drop their tails when threatened; crested gecko tails do not regenerate after loss. Never pick up a lizard by its tail. These signs can be defensive responses, but may also have other causes, so treat them as a cue to reduce pressure rather than a diagnosis.",
        "A quiet or motionless reptile is not necessarily relaxed. Freezing can occur in prey animals, but it is not by itself proof of fear. Repeated glass surfing or escape attempts may reflect enclosure conditions, reflections, reproductive behavior, or another issue; assess the entire environment and ask a veterinarian when behavior changes suddenly or comes with illness signs."
      ], bullets: ["Pause if the animal repeatedly tries to escape, defends itself, or cannot settle.", "Never restrain a lizard by the tail; some species can autotomize.", "Do not interpret stillness alone as trust or calm.", "Compare behavior with this animal's usual activity, appetite and posture."]},
      { heading: "Make handling safer and more predictable", paragraphs: [
        "Handle only when needed or when the animal can tolerate a short session. Move slowly, approach where the animal can see you, support the body, and keep it low over a secure surface. Avoid grabbing from above, chasing around the enclosure, or blocking every retreat. For a new or fearful animal, begin with calm presence and brief, low-pressure interactions; allow the animal to move away.",
        "Respect species and individual differences. Many geckos are most active around dusk, and snakes may be more responsive to their own routines. Avoid handling a snake immediately after feeding and follow species-specific veterinary guidance around shedding, illness, transport and temperature. Wash hands before and after handling reptiles or their enclosure, especially before food preparation."
      ]},
      { heading: "When a behavior change needs a health check", paragraphs: [
        "A sudden change in activity, appetite, breathing, balance, posture, skin or weight can be a sign of illness or pain. Contact a reptile-experienced veterinarian rather than trying to solve a new symptom through handling practice. Persistent stress-like behavior also merits a review of temperature, lighting, humidity, hides, enclosure size, visual exposure and daily disturbance."
      ]}
    ],
    references: [
      { label: "Lambert, Carder & D'Cruze (2019), Given the Cold Shoulder: A Review of the Scientific Literature for Evidence of Reptile Sentience", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6827095/", note: "Review of literature on reptile sentience; discusses evidence and research gaps rather than a behavioral translation chart." },
      { label: "Merck Veterinary Manual: Clinical Procedures for Reptiles", url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/clinical-procedures-for-reptiles", note: "Veterinary handling guidance, including the risk of tail autotomy in lizards." },
      { label: "Identification of Animal-Based Welfare Indicators in Captive Reptiles (2021)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8300299/", note: "Expert-consensus work identifying candidate indicators; not every indicator is validated for every species." },
      { label: "RSPCA: How do I safely handle my reptile?", url: "https://kb.rspca.org.au/categories/companion-animals/other-pets/reptiles/how-do-i-safely-handle-my-reptile", note: "Practical welfare guidance on low-stress, species-aware handling." }
    ],
    related: [
      { label: "Ball python handling and behavior guide", href: "/guides/ball-python/handling-behavior" },
      { label: "Crested gecko care guide", href: "/species/crested-gecko" },
      { label: "ScalesWiki Academy", href: "/academy" },
      { label: "Free care guides", href: "/species" }
    ]
  },
  {
    slug: "uvb-lighting-myths-guide",
    title: "UVB Lighting Myths: Percentages, Distance, and Replacement",
    seoTitle: "Reptile UVB Lighting: UVI, Distance, Mesh, and Bulb Age",
    description: "Understand reptile UVB lighting by species, measured UV Index, distance, fixture, shade and bulb age instead of relying on a percentage printed on the box.",
    category: "Husbandry & Enclosures",
    published: revised,
    revised,
    summary: "A UVB percentage is not the dose reaching the reptile. Species, fixture, mesh, distance and shade all affect exposure at the basking surface.",
    sections: [
      { heading: "Myth: the percentage tells you the dose", paragraphs: [
        "A lamp label such as 6% or 12% does not tell you the UV Index (UVI) at the animal's basking position. Output varies with lamp type, reflector, distance, mesh, age and the geometry of the enclosure. A useful lighting plan is based on the species' natural microhabitat and a measured or manufacturer-validated UVI at reptile level, with shaded areas available.",
        "Ferguson Zones and the UV-Tool provide a framework for matching likely exposure to natural behavior. Species assignments can be based partly on inference where field measurements are limited. They are a starting point for a species-specific plan, not a substitute for measurements or current expert guidance."
      ]},
      { heading: "Myth: distance charts work for every setup", paragraphs: [
        "There is no universal mounting distance. Distance changes exposure, but linear fluorescent tubes, compact lamps, mercury vapor lamps and reflectors do not produce identical patterns. Mesh can reduce output substantially, and the amount depends on its material and openness. Standard glass and many plastics block most UVB, so a lamp shining through a barrier should not be assumed to provide useful exposure.",
        "Follow the exact lamp maker's distance guidance for the fixture and screen you use. Whenever possible, confirm output with a suitable UV Index meter at the animal's basking height. Arrange a gradient from an appropriate exposure area to shade, so the reptile can move away. Prevent access to hot bulbs and protect the animal from burns or direct contact."
      ]},
      { heading: "Myth: a glowing bulb is still producing the right UVB", paragraphs: [
        "Visible brightness cannot show whether a UVB lamp is delivering its intended output. Fluorescent and other UV sources can lose output over time, but replacement timing varies by product, use and setup. There is no reliable blanket rule that all T5s last 12 months or all compact bulbs 6 months. Use the manufacturer's stated interval and, if available, regular measurements; record the installation date.",
        "Some newer lamp types have less long-term reptile-specific outcome data than established fluorescent technologies. When evidence is limited, avoid treating marketing claims as proof of equivalent spectrum or safety."
      ]},
      { heading: "Myth: nocturnal reptiles never use UVB", paragraphs: [
        "Nocturnal and crepuscular species may encounter low or intermittent UV in natural refuges. Whether and how to provide UVB depends on species, enclosure design, shade and the rest of the nutrition plan. A cautious option may be a low, well-shaded UV gradient, but exact targets should be species-specific. Do not withhold or add UVB solely because a species is described as nocturnal.",
        "UVB can support skin synthesis of vitamin D3, which contributes to calcium metabolism. It does not replace a balanced diet, appropriate heat, veterinary care or careful supplement use. Both deficiency and excessive exposure or supplementation can cause problems."
      ], bullets: ["Select by species and measured UVI, not bulb percentage alone.", "Account for the fixture, reflector, distance, mesh and barriers.", "Provide shade and a retreat from UV exposure.", "Use product-specific replacement guidance and track lamp age.", "Coordinate UVB, diet and supplements with current species guidance or a reptile veterinarian."]}
    ],
    references: [
      { label: "Baines et al. (2016), The UV-Tool", url: "https://jzar.org/jzar/article/view/150", note: "Peer-reviewed framework for UV exposure zones and equipment selection; includes consensus and inferred species assignments." },
      { label: "Baines (2024), UVB Lighting for Reptiles", url: "https://lafeber.com/vet/wp-content/uploads/2024/08/UVB_lighting_for_reptiles-FMBAINES-082024.pdf", note: "Veterinary education presentation on UVI targets and measurement-based setup." },
      { label: "Merck Veterinary Manual: Nutritional, Metabolic, and Endocrine Diseases of Reptiles", url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/nutritional-metabolic-and-endocrine-diseases-of-reptiles", note: "Clinical reference on nutritional disease and calcium/vitamin D pathways." },
      { label: "UVB-emitting LEDs for reptile lighting: Identifying the risks of nonsolar UV spectra", url: "https://doi.org/10.1002/zoo.21806", note: "Research discussion of spectral risks and the need for long-term animal outcome studies." }
    ],
    related: [
      { label: "Ball python lighting guide", href: "/guides/ball-python/lighting-uvb" },
      { label: "Thermal gradient article", href: "/articles/thermal-gradient-for-healthy-reptiles" },
      { label: "Species care guides", href: "/species" },
      { label: "Printable ball python setup guide", href: "/shop/ball-python-supplies" }
    ]
  },
  {
    slug: "corn-snake-escape-proofing",
    title: "A Secure Corn Snake Enclosure: Preventing Escapes Without Sacrificing Space",
    seoTitle: "Secure Corn Snake Enclosures: Lids, Latches, Gaps, and Space",
    description: "Build a secure corn snake enclosure with fitted lids, working latches, gap checks and enough usable space for normal movement and thermoregulation.",
    category: "Research & Studies",
    published: revised,
    revised,
    summary: "Escape prevention is a repeatable enclosure check. A secure lid should work alongside enough room, hides, and a usable thermal gradient.",
    sections: [
      { heading: "Security is an enclosure feature", paragraphs: [
        "Corn snakes are slender, exploratory snakes that can pass through openings that seem surprisingly small. A secure enclosure needs a well-fitting top or doors, intact frame and mesh, and closures that engage every time. Inspect the whole seam rather than assuming that a heavy object on the lid makes it secure.",
        "Avoid tape as a latch or gap fix. Adhesive can stick to the snake and injure skin. Use a properly fitted enclosure with manufacturer-approved locks or rated lid clips appropriate to its size and design. There is no universal number of clips for every tank; follow the enclosure and clip maker's installation guidance and ensure all edges are held down."
      ]},
      { heading: "Give the snake space and choice", paragraphs: [
        "Escape prevention should not mean keeping a corn snake in a cramped container indefinitely. In a study of 12 adult corn snakes, larger enclosures that allowed full-body extension supported more varied behavior and were preferred during active periods. The study is useful evidence, but its sample was small and it does not settle every enclosure-size question for every individual.",
        "Plan usable floor area and height around the snake's adult size, with secure hides at both warmer and cooler ends, cover, climbing opportunities where safe, and a measurable thermal gradient. Hatchlings need openings sized to their body; they can be housed in a carefully secured larger enclosure if it is furnished so they can find shelter and food. Follow current species-specific welfare guidance when selecting minimum dimensions."
      ]},
      { heading: "Do a quick escape audit", paragraphs: [
        "Check that each latch or clip is engaged after every interaction. On a regular schedule, inspect the door alignment, lid fit, mesh, vents, hinges, cable openings and any worn or warped areas. Confirm that decorations cannot push a lid upward or block a door from closing. Recheck security after cleaning or changing equipment.",
        "If a snake does escape, secure exterior doors and windows, keep other pets away, and search calmly along walls, behind furniture and in warm, sheltered spaces near the enclosure. Avoid running appliances or moving heavy items without checking first. Use a safe recovery plan and contact a reptile rescue or veterinarian if you cannot locate the animal."
      ], bullets: ["Use a purpose-built enclosure and its intended latches or rated clips.", "Never use adhesive tape to secure a lid.", "Inspect seams, doors, mesh, vents and cable openings.", "Close and recheck every latch after handling.", "Provide enough space, cover and thermal choice for normal behavior."]},
      { heading: "Household hygiene matters too", paragraphs: [
        "Reptiles can carry Salmonella while appearing healthy. Wash hands with soap and water after touching the snake, enclosure, water bowl or feeder equipment. Keep reptiles and their equipment away from kitchens and food-preparation surfaces. CDC guidance says children younger than five should not handle reptiles or touch their environments; households with young children, older adults or people with weakened immune systems should review the health guidance before bringing a reptile home."
      ]}
    ],
    references: [
      { label: "Hoehfurtner et al. (2021), Does enclosure size influence the behaviour & welfare of captive corn snakes?", url: "https://doi.org/10.1016/j.applanim.2021.105435", note: "Small-sample study of adult corn snakes comparing enclosure sizes and behavioral outcomes." },
      { label: "RSPCA: How to care for a corn snake", url: "https://www.rspca.org.uk/adviceandwelfare/pets/other/cornsnake", note: "Established welfare guidance on housing and care; apply current version and individual needs." },
      { label: "CDC: Reptiles and Amphibians", url: "https://www.cdc.gov/healthy-pets/about/reptiles-and-amphibians.html", note: "Public-health guidance on Salmonella prevention and higher-risk household members." },
      { label: "Merck Veterinary Manual: Management and Husbandry of Reptiles", url: "https://www.merckvetmanual.com/exotic-and-laboratory-animals/reptiles/management-and-husbandry-of-reptiles", note: "Veterinary reference for safe, species-appropriate reptile husbandry." }
    ],
    related: [
      { label: "Species care guides", href: "/species" },
      { label: "Thermal gradient guide", href: "/articles/thermal-gradient-for-healthy-reptiles" },
      { label: "Free species guides", href: "/species" },
      { label: "ScalesWiki Academy", href: "/academy" }
    ]
  }
];

export function getLearningArticle(slug: string) {
  return learningArticles.find((article) => article.slug === slug);
}

