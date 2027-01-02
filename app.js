"use strict";

/* ---------- Data ---------- */

const STYLES = [
  { id: "knotless-braids", name: "Knotless Box Braids", category: "Braids", description: "Tension-free, natural-looking braids that start with your own hair. Lightweight and incredibly versatile for styling.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], hasTutorial: false },
  { id: "fulani-braids", name: "Fulani Braids", category: "Braids", description: "A mix of cornrows braided front-to-back with some braided in the opposite direction, often adorned with beads.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Square"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Festival"], goals: ["protection", "definition"], hasTutorial: false },
  { id: "classic-box-braids", name: "Classic Box Braids", category: "Braids", description: "The timeless protective staple with endless length, size, and colour options.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Square", "Heart"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], hasTutorial: false },
  { id: "cornrows", name: "Feed-In Cornrows", category: "Braids", description: "Sleek braided rows that work solo or as a base for wigs and weaves, with a natural hairline finish.", durationLabel: "2–3 weeks", durationDays: 18, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Square", "Oblong"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["protection"], hasTutorial: true, tutorial: { time: "2–3 hours", difficulty: "Intermediate", tools: ["Rat-tail comb", "Braiding hair", "Edge control", "Hair clips"], steps: ["Wash, deep condition, and blow-dry hair straight for clean parts.", "Part hair into rows with a rat-tail comb, keeping parts even.", "Start each row with a small section of your own hair, then feed in braiding hair gradually for a flat, natural start.", "Braid down to the ends and seal with hot water if using synthetic hair.", "Lay edges and wrap with a silk scarf for 15 minutes to set."] } },
  { id: "boho-braids", name: "Boho Braids", category: "Braids", description: "Knotless braids with loose curly pieces throughout for a soft, romantic, undone finish.", durationLabel: "3–4 weeks", durationDays: 25, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Heart", "Round"], lengths: ["Medium", "Long"], occasions: ["Vacation", "Festival"], goals: ["definition", "protection"], hasTutorial: false },
  { id: "stitch-braids", name: "Stitch Braids", category: "Braids", description: "Crisp, defined cornrows with clean horizontal lines for a polished, modern look.", durationLabel: "2–3 weeks", durationDays: 18, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Diamond"], lengths: ["Short", "Medium", "Long"], occasions: ["Work", "Everyday"], goals: ["protection"], hasTutorial: false },
  { id: "mini-braids", name: "Mini Braids", category: "Braids", description: "Small braids using only your own hair — lightweight, flexible, and great for length retention.", durationLabel: "2–4 weeks", durationDays: 21, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday"], goals: ["growth", "protection"], hasTutorial: true, tutorial: { time: "3–5 hours", difficulty: "Beginner friendly", tools: ["Leave-in conditioner", "Hair clips", "Wide-tooth comb"], steps: ["Start on clean, detangled, stretched hair.", "Section hair into small squares and clip the rest away.", "Apply leave-in to each section and braid three-strand style to the ends.", "Twirl ends with a little water or gel to seal.", "Moisturise braids every few days with a light spray."] } },
  { id: "goddess-braids", name: "Goddess Braids", category: "Braids", description: "Thick, elegant cornrows that frame the face like a crown — bold and regal.", durationLabel: "2–3 weeks", durationDays: 18, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Thick", "Medium"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Medium", "Long"], occasions: ["Wedding", "Festival", "Work"], goals: ["protection", "definition"], hasTutorial: false },

  { id: "twist-out", name: "Defined Twist Out", category: "Natural", description: "A beautiful, bouncy style achieved by two-strand twisting damp hair and unraveling once fully dry.", durationLabel: "3–7 days", durationDays: 5, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Square", "Oblong"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["definition", "moisture"], hasTutorial: true, tutorial: { time: "45–60 minutes + drying", difficulty: "Beginner friendly", tools: ["Leave-in conditioner", "Twisting cream or gel", "Hair clips"], steps: ["Start on freshly washed, damp, detangled hair.", "Apply leave-in, then work in sections of two-strand twists.", "Smooth each twist with cream or gel for definition.", "Let twists dry completely — overnight or under a dryer.", "Unravel gently with a little oil on your fingers and fluff at the roots."] } },
  { id: "wash-and-go", name: "Wash and Go", category: "Natural", description: "Rock your natural curl pattern defined with gel or styling cream for maximum volume and bounce.", durationLabel: "3–5 days", durationDays: 4, maintenance: "High", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Oblong", "Square"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday"], goals: ["definition", "moisture"], hasTutorial: true, tutorial: { time: "30–45 minutes", difficulty: "Beginner friendly", tools: ["Leave-in conditioner", "Curl gel", "Spray bottle"], steps: ["Wash and condition, leaving hair soaking wet.", "Apply leave-in in sections, then rake gel through small sections.", "Scrunch upward to encourage curl clumps.", "Dry with a diffuser or air-dry without touching.", "Scrunch out any gel cast with a drop of oil once dry."] } },
  { id: "silk-press", name: "Silk Press", category: "Natural", description: "Sleek, bouncy, straight hair with a healthy shine — heat styling without chemicals.", durationLabel: "1–2 weeks", durationDays: 10, maintenance: "High", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Oblong", "Square", "Heart"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["definition"], hasTutorial: true, tutorial: { time: "1.5–2.5 hours", difficulty: "Intermediate", tools: ["Clarifying shampoo", "Deep conditioner", "Heat protectant", "Blow dryer", "Flat iron"], steps: ["Clarify, then deep condition for at least 20 minutes.", "Apply heat protectant and blow-dry in sections until fully dry.", "Flat-iron small sections with one slow pass each.", "Wrap hair at night with a silk scarf to keep it sleek.", "Avoid water and heavy products until wash day."] } },
  { id: "bantu-knots", name: "Bantu Knots", category: "Natural", description: "A timeless statement style that doubles as a curl set when released.", durationLabel: "1–2 weeks", durationDays: 10, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Heart", "Round"], lengths: ["Medium", "Long"], occasions: ["Festival", "Everyday"], goals: ["definition", "protection"], hasTutorial: true, tutorial: { time: "45–60 minutes", difficulty: "Beginner friendly", tools: ["Leave-in conditioner", "Styling cream", "Hair clips"], steps: ["Start on damp, detangled hair and section into squares.", "Apply leave-in and cream to each section.", "Twist the section, then coil it around itself into a knot.", "Tuck or pin the end under the knot.", "Wear as knots, or unravel when dry for a defined curl-out."] } },
  { id: "afro-puff", name: "Afro Puff", category: "Natural", description: "A joyful, voluminous puff that celebrates your natural texture with minimal fuss.", durationLabel: "1–3 days", durationDays: 2, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday"], goals: ["definition"], hasTutorial: true, tutorial: { time: "15 minutes", difficulty: "Beginner friendly", tools: ["Spray bottle", "Gel or edge control", "Hair tie or band"], steps: ["Mist hair lightly and smooth the perimeter with gel.", "Brush hair upward toward the crown.", "Secure with a band, adjusting tightness for comfort.", "Fluff the puff with your fingers for volume."] } },
  { id: "flat-twist-out", name: "Flat Twist Out", category: "Natural", description: "Defined waves with extra root stretch, created from flat twists worn overnight.", durationLabel: "3–6 days", durationDays: 5, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Square", "Oblong"], lengths: ["Short", "Medium", "Long"], occasions: ["Work", "Everyday"], goals: ["definition", "moisture"], hasTutorial: true, tutorial: { time: "40 minutes + drying", difficulty: "Intermediate", tools: ["Leave-in conditioner", "Twisting butter", "Rat-tail comb"], steps: ["Part damp hair into rows.", "Flat-twist each row from front to back, adding hair as you go.", "Twist the loose ends into two-strand twists.", "Dry fully, then unravel and separate gently.", "Fluff roots with a pick for volume."] } },
  { id: "rod-set", name: "Flexi Rod Set", category: "Natural", description: "Bouncy, uniform curls with a salon finish — no heat required.", durationLabel: "4–7 days", durationDays: 6, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Fine", "Medium"], faceShapes: ["Oval", "Heart", "Round"], lengths: ["Short", "Medium", "Long"], occasions: ["Wedding", "Work"], goals: ["definition"], hasTutorial: true, tutorial: { time: "1 hour + drying", difficulty: "Intermediate", tools: ["Flexi rods", "Setting foam", "Leave-in conditioner"], steps: ["Apply leave-in and foam to damp, detangled hair.", "Wrap small sections around flexi rods, rolling upward.", "Dry completely under a dryer or overnight.", "Remove rods gently and separate curls with oiled fingers.", "Pin curls at night to keep the set fresh."] } },
  { id: "tapered-cut", name: "Tapered Natural Cut", category: "Natural", description: "A chic shaped cut with shorter sides and length on top for effortless definition.", durationLabel: "Ongoing (trim monthly)", durationDays: 30, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Short"], occasions: ["Everyday", "Work"], goals: ["definition"], hasTutorial: false },

  { id: "styled-loc-bun", name: "Styled Loc Bun", category: "Locs", description: "An elegant updo that gathers locs into a neat high or low bun, perfect for keeping hair off your neck.", durationLabel: "1–2 weeks", durationDays: 10, maintenance: "Low", hairTypes: ["Coily"], textures: ["Thick"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["protection"], hasTutorial: true, tutorial: { time: "20 minutes", difficulty: "Beginner friendly", tools: ["Loc tie or band", "Loc jewellery (optional)"], steps: ["Gather locs at your preferred height.", "Wrap locs around the base to form a bun.", "Tuck ends in and secure with a loc tie.", "Add cuffs or wraps for a finishing touch."] } },
  { id: "starter-locs", name: "Starter Locs", category: "Locs", description: "Begin your loc journey with coils or two-strand twists and watch your crown evolve.", durationLabel: "Permanent journey", durationDays: 90, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Square", "Heart", "Oblong"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday"], goals: ["growth", "protection"], hasTutorial: false },
  { id: "faux-locs", name: "Faux Locs", category: "Locs", description: "All the loc look with none of the commitment — lightweight and striking.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Oblong", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Festival"], goals: ["protection", "growth"], hasTutorial: false },
  { id: "loc-petal-bun", name: "Loc Petal Bun", category: "Locs", description: "Locs looped into soft petals for a romantic, sculptural updo.", durationLabel: "1 week", durationDays: 7, maintenance: "Low", hairTypes: ["Coily"], textures: ["Thick"], faceShapes: ["Oval", "Heart"], lengths: ["Long"], occasions: ["Wedding", "Festival"], goals: ["definition"], hasTutorial: true, tutorial: { time: "30 minutes", difficulty: "Intermediate", tools: ["Hair pins", "Loc tie"], steps: ["Gather locs into a high ponytail.", "Loop small groups of locs outward to form petals.", "Pin each petal at the base.", "Adjust symmetry and secure loose ends."] } },

  { id: "passion-twists", name: "Passion Twists", category: "Protective", description: "A boho look combining the neatness of two-strand twists with wavy, curly extensions.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], hasTutorial: true, tutorial: { time: "3–4 hours", difficulty: "Intermediate", tools: ["Water-wave braiding hair", "Leave-in conditioner", "Hair clips"], steps: ["Section clean, stretched hair into medium squares.", "Attach extension hair with a crochet or rubber-band method.", "Two-strand twist your hair together with the extension.", "Dip ends in hot water to seal and set the wave.", "Separate twists lightly for fullness."] } },
  { id: "crochet-braids", name: "Crochet Braids", category: "Protective", description: "Quick to install, gentle on your hair, and full of volume — a protective favourite.", durationLabel: "3–4 weeks", durationDays: 25, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], hasTutorial: true, tutorial: { time: "2–3 hours", difficulty: "Intermediate", tools: ["Crochet hook", "Pre-looped crochet hair", "Edge control"], steps: ["Cornrow your hair straight back as a base.", "Loop crochet hair under each cornrow with the hook.", "Pull ends through the loop and tighten gently.", "Fill in until coverage looks full and even.", "Trim and shape to your preferred length."] } },
  { id: "senegalese-twists", name: "Senegalese Twists", category: "Protective", description: "Smooth, rope-like twists with a sleek finish that lasts for weeks.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Square"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["protection", "growth"], hasTutorial: false },
  { id: "wig-install", name: "Glueless Wig Install", category: "Protective", description: "Switch your whole look in minutes while your hair rests underneath — no glue needed.", durationLabel: "Daily wear", durationDays: 14, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy", "Straight"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Square", "Heart", "Oblong"], lengths: ["Short", "Medium", "Long"], occasions: ["Work", "Wedding", "Festival"], goals: ["protection", "definition"], hasTutorial: true, tutorial: { time: "20 minutes", difficulty: "Beginner friendly", tools: ["Wig cap", "Glueless wig", "Edge brush"], steps: ["Braid or wrap your hair flat and put on a wig cap.", "Place the wig slightly behind your hairline, then pull forward.", "Adjust straps and combs until snug and comfortable.", "Blend the hairline with a little powder or edge styling.", "Remove nightly and store on a stand."] } },
  { id: "jumbo-knotless-braids", name: "Jumbo Knotless Braids", category: "Braids", description: "Large knotless braids with fewer parts, a bold finish, and faster install time.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Square"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "lemonade-braids", name: "Lemonade Braids", category: "Braids", description: "Side-swept cornrows with a sleek, face-framing finish.", durationLabel: "2–4 weeks", durationDays: 21, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Heart", "Round"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Festival"], goals: ["definition", "protection"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "tribal-braids", name: "Tribal Braids", category: "Braids", description: "A patterned mix of cornrows and braids with a striking, detailed finish.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Diamond"], lengths: ["Medium", "Long"], occasions: ["Festival", "Everyday"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "braided-ponytail", name: "Braided Ponytail", category: "Braids", description: "Sleek braided hair gathered into a polished ponytail.", durationLabel: "1–3 weeks", durationDays: 14, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["definition", "protection"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "bubble-braids", name: "Bubble Braids", category: "Braids", description: "Playful braided sections puffed into soft bubbles with bands.", durationLabel: "1–2 weeks", durationDays: 10, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy", "Straight"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Festival", "Everyday"], goals: ["definition"], porosity: ["Low", "Normal", "High"], hasTutorial: false },
  { id: "braided-bob", name: "Braided Bob", category: "Braids", description: "A chin-to-shoulder braided bob with clean parts and easy movement.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Heart"], lengths: ["Short", "Medium"], occasions: ["Work", "Everyday"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "finger-coils", name: "Finger Coils", category: "Natural", description: "Small defined coils shaped strand by strand for a neat, springy finish.", durationLabel: "1–2 weeks", durationDays: 10, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Oblong"], lengths: ["Short", "Medium"], occasions: ["Everyday", "Work"], goals: ["definition", "moisture"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "two-strand-twists", name: "Two-Strand Twists", category: "Natural", description: "Simple twists that protect hair and can be worn as-is or unravelled later.", durationLabel: "1–3 weeks", durationDays: 14, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Square", "Heart", "Oblong", "Diamond"], lengths: ["Short", "Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["protection", "growth", "moisture"], porosity: ["Low", "Normal", "High"], hasTutorial: false },
  { id: "braid-out", name: "Braid-Out", category: "Natural", description: "Soft waves created by braiding damp hair and releasing it when dry.", durationLabel: "3–6 days", durationDays: 5, maintenance: "Medium", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Square", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "pineapple-updo", name: "Pineapple Updo", category: "Natural", description: "Curls gathered high at the front for volume and a soft, lifted shape.", durationLabel: "1–3 days", durationDays: 2, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Heart", "Round"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Festival"], goals: ["definition", "protection"], porosity: ["Low", "Normal", "High"], hasTutorial: false },
  { id: "curly-bangs", name: "Curly Bangs", category: "Natural", description: "Defined curls with a soft fringe that frames the forehead and eyes.", durationLabel: "3–7 days", durationDays: 5, maintenance: "Medium", hairTypes: ["Curly", "Coily", "Wavy"], textures: ["Fine", "Medium"], faceShapes: ["Oval", "Heart", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "natural-pixie", name: "Natural Pixie Cut", category: "Natural", description: "A short, shaped pixie that shows curl texture with clean edges.", durationLabel: "Ongoing (trim monthly)", durationDays: 30, maintenance: "Medium", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Short"], occasions: ["Everyday", "Work"], goals: ["definition"], porosity: ["Low", "Normal", "High"], hasTutorial: false },
  { id: "sleek-low-bun", name: "Sleek Low Bun", category: "Natural", description: "Smooth hair gathered low at the nape for a clean, polished finish.", durationLabel: "1–5 days", durationDays: 3, maintenance: "Medium", hairTypes: ["Straight", "Wavy", "Curly", "Coily"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Oblong", "Square"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["protection", "definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "beach-waves", name: "Beach Waves", category: "Natural", description: "Loose, tousled waves with soft movement and volume.", durationLabel: "1–4 days", durationDays: 3, maintenance: "Medium", hairTypes: ["Wavy", "Straight", "Curly"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Vacation", "Everyday"], goals: ["definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "curtain-bangs", name: "Curtain Bangs Blowout", category: "Natural", description: "A bouncy blowout with parted curtain bangs framing both sides of the face.", durationLabel: "3–7 days", durationDays: 5, maintenance: "Medium", hairTypes: ["Straight", "Wavy"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Oblong", "Heart"], lengths: ["Medium", "Long"], occasions: ["Work", "Everyday"], goals: ["definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "butterfly-locs", name: "Butterfly Locs", category: "Locs", description: "Soft, distressed locs with looped texture and a boho finish.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Vacation", "Festival"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "soft-locs", name: "Soft Locs", category: "Locs", description: "Lightweight locs with a smooth, flexible finish for everyday wear.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["protection", "growth"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "invisible-locs", name: "Invisible Locs", category: "Locs", description: "Fine, natural-looking locs that mimic a twist-out with a soft finish.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Fine", "Medium"], faceShapes: ["Oval", "Round", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Work"], goals: ["protection", "definition"], porosity: ["Low", "Normal"], hasTutorial: false },
  { id: "loc-bob", name: "Loc Bob", category: "Locs", description: "A shoulder-skimming loc bob with clean shape and easy styling.", durationLabel: "4–6 weeks", durationDays: 35, maintenance: "Low", hairTypes: ["Coily"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Heart"], lengths: ["Short", "Medium"], occasions: ["Work", "Everyday"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "barrel-twists", name: "Barrel Twists", category: "Locs", description: "Locs twisted into barrel shapes for a structured, sculptural style.", durationLabel: "1–3 weeks", durationDays: 14, maintenance: "Low", hairTypes: ["Coily"], textures: ["Thick"], faceShapes: ["Oval", "Heart", "Diamond"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "spring-twists", name: "Spring Twists", category: "Protective", description: "Bouncy, coiled twists with a soft springy texture.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Fine", "Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "marley-twists", name: "Marley Twists", category: "Protective", description: "Full, textured twists with a natural kinky finish.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Square", "Oblong"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "growth"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "crochet-curls", name: "Crochet Curls", category: "Protective", description: "Pre-looped curls crocheted onto cornrows for instant volume.", durationLabel: "3–5 weeks", durationDays: 28, maintenance: "Low", hairTypes: ["Coily", "Curly", "Wavy"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Round", "Heart"], lengths: ["Medium", "Long"], occasions: ["Everyday", "Vacation"], goals: ["protection", "definition"], porosity: ["Normal", "High"], hasTutorial: false },
  { id: "sew-in-weave", name: "Sew-In Weave", category: "Protective", description: "Extensions sewn onto a braided base for length, volume, and styling range.", durationLabel: "4–8 weeks", durationDays: 42, maintenance: "Medium", hairTypes: ["Straight", "Wavy", "Curly", "Coily"], textures: ["Medium", "Thick"], faceShapes: ["Oval", "Oblong", "Heart"], lengths: ["Medium", "Long"], occasions: ["Work", "Wedding"], goals: ["protection", "definition"], porosity: ["Low", "Normal", "High"], hasTutorial: false }

];

const QUESTIONS = [
  { id: "hairType", title: "What is your hair type?", subtitle: "Pick the closest match. If you are unsure, check your hair when it is clean, wet, and has no product.", helpTitle: "How to check your hair type", help: ["Wash your hair and let it dry without styling it.", "Look at one small section: straight hair falls flat, wavy hair bends in loose S shapes, curly hair forms clear curls, and coily hair forms tight coils or zigzags.", "If your hair shrinks a lot when dry, it is usually curly or coily."], guideLabel: "Watch: how to find your hair type", guideUrl: "https://www.youtube.com/results?search_query=how+to+find+your+hair+type+1+2+3+4", options: [
    { value: "Straight", label: "Straight (Type 1)", hint: "No curl pattern; hair falls flat" },
    { value: "Wavy", label: "Wavy (Type 2)", hint: "Loose S-shaped bends" },
    { value: "Curly", label: "Curly (Type 3)", hint: "Clear curls or ringlets" },
    { value: "Coily", label: "Coily (Type 4)", hint: "Tight coils, zigzags, or lots of shrinkage" }
  ]},
  { id: "texture", title: "How thick does one strand feel?", subtitle: "Texture is about one strand, not how much hair you have.", helpTitle: "Quick strand check", help: ["Take one clean strand and roll it between your fingers.", "Fine hair is hard to feel. Medium hair feels like a normal thread. Thick hair feels coarse and easy to feel.", "If you cannot tell, choose Medium."], guideLabel: "Watch: fine vs medium vs thick hair", guideUrl: "https://www.youtube.com/results?search_query=how+to+tell+if+hair+is+fine+medium+thick+strand+test", options: [
    { value: "Fine", label: "Fine", hint: "One strand feels barely there" },
    { value: "Medium", label: "Medium", hint: "One strand feels like a thread" },
    { value: "Thick", label: "Thick", hint: "One strand feels coarse and strong" }
  ]},
  { id: "length", title: "How long is your hair?", subtitle: "Use the longest part of your hair when gently stretched.", helpTitle: "How to choose length", help: ["Short: around ears, chin, or above the shoulders.", "Medium: around shoulders to collarbone.", "Long: below shoulders, mid-back, or longer."], options: [
    { value: "Short", label: "Short", hint: "Ear to chin, or above shoulders" },
    { value: "Medium", label: "Medium", hint: "Around shoulders or collarbone" },
    { value: "Long", label: "Long", hint: "Below shoulders to mid-back or longer" }
  ]},
  { id: "faceShape", title: "What is your face shape?", subtitle: "Pick the closest shape. It only helps Crowna favour flattering styles.", helpTitle: "How to check your face shape", help: ["Pull your hair back and look in a mirror or front photo.", "Compare forehead, cheekbones, jaw, and face length.", "Oval is balanced, round is soft and wide at the cheeks, square has a strong jaw, heart is wider at the forehead, oblong is longer than wide, and diamond is widest at the cheekbones."], guideLabel: "Watch: how to find your face shape", guideUrl: "https://www.youtube.com/results?search_query=how+to+find+your+face+shape+mirror", options: [
    { value: "Oval", label: "Oval", hint: "Balanced forehead, cheeks, and jaw" },
    { value: "Round", label: "Round", hint: "Soft curves; cheeks look widest" },
    { value: "Square", label: "Square", hint: "Strong jaw and forehead" },
    { value: "Heart", label: "Heart", hint: "Forehead wider than chin" },
    { value: "Oblong", label: "Oblong / Long", hint: "Face looks longer than wide" },
    { value: "Diamond", label: "Diamond", hint: "Cheekbones are the widest part" }
  ]},
  { id: "maintenance", title: "How much hair care do you want?", subtitle: "Choose what fits your real routine, not your ideal routine.", helpTitle: "What these mean", help: ["Low: quick styles, little daily fixing.", "Medium: some styling, refreshing, or wrapping at night.", "High: you enjoy detailed styling and more frequent care."], options: [
    { value: "Low", label: "Low", hint: "Quick and simple most days" },
    { value: "Medium", label: "Medium", hint: "Some styling or refreshing" },
    { value: "High", label: "High", hint: "I enjoy detailed styling" }
  ]},
  { id: "goal", title: "What is your main hair goal?", subtitle: "Pick the one you care about most right now.", helpTitle: "Choosing a goal", help: ["Growth: keep length and reduce breakage.", "Moisture: hair feels dry often.", "Definition: you want curls, volume, or shape to show more.", "Protection: you want styles that leave your hair alone."], options: [
    { value: "growth", label: "Growth & Length Retention", hint: "Keep length and reduce breakage" },
    { value: "moisture", label: "Moisture & Hydration", hint: "Hair feels dry often" },
    { value: "definition", label: "Definition & Volume", hint: "Curls and shape should show" },
    { value: "protection", label: "Protection (Low Manipulation)", hint: "Leave hair alone more" }
  ]},
  { id: "porosity", title: "Do you know your hair porosity?", subtitle: "Porosity is how easily your hair takes in water and products. It is okay to choose “I am not sure.”", helpTitle: "Simple porosity clues", help: ["Low: water and products sit on top; hair takes time to get wet.", "Normal: hair gets wet and dries at a normal speed.", "High: hair soaks up water fast, dries fast, and may feel dry again quickly.", "The glass-of-water test is not always reliable, so use how your hair behaves most days."], guideLabel: "Watch: hair porosity explained", guideUrl: "https://www.youtube.com/results?search_query=hair+porosity+test+low+normal+high+porosity", options: [
    { value: "Low", label: "Low", hint: "Products sit on top; slow to get wet" },
    { value: "Normal", label: "Normal", hint: "Easy to manage; normal drying time" },
    { value: "High", label: "High", hint: "Absorbs quickly and dries fast" },
    { value: "Unsure", label: "I am not sure", hint: "Crowna will use balanced suggestions" }
  ]}
];

const SLOT_TYPES = ["CURRENT", "NEXT", "UPCOMING"];
const SLOT_LABELS = { CURRENT: "Current", NEXT: "Next", UPCOMING: "Upcoming" };
const GOAL_LABELS = { growth: "Growth & Length Retention", moisture: "Moisture & Hydration", definition: "Definition & Volume", protection: "Protection (Low Manipulation)" };

/* ---------- Photos ---------- */

const STYLE_IMAGES = {
  "knotless-braids": "assets/styles/knotless-braids.jpg",
  "fulani-braids": "assets/styles/fulani-braids.jpg",
  "classic-box-braids": "assets/styles/classic-box-braids.jpg",
  "cornrows": "assets/styles/cornrows.jpg",
  "boho-braids": "assets/styles/boho-braids.jpg",
  "stitch-braids": "assets/styles/stitch-braids.jpg",
  "mini-braids": "assets/styles/mini-braids.jpg",
  "goddess-braids": "assets/styles/goddess-braids.jpg",
  "twist-out": "assets/styles/twist-out.jpg",
  "wash-and-go": "assets/styles/wash-and-go.jpg",
  "silk-press": "assets/styles/silk-press.jpg",
  "bantu-knots": "assets/styles/bantu-knots.jpg",
  "afro-puff": "assets/styles/afro-puff.jpg",
  "flat-twist-out": "assets/styles/flat-twist-out.jpg",
  "rod-set": "https://i.ytimg.com/vi/NEToC8dEpGY/maxresdefault.jpg",
  "tapered-cut": "https://www.hairstyleforblackwomen.net/wp-content/uploads/2017/12/5-black-curly-tapered-haircut-for-women.jpg",
  "styled-loc-bun": "assets/styles/styled-loc-bun.jpg",
  "starter-locs": "https://i.pinimg.com/originals/86/d7/ac/86d7accfbf64a2c8c93ec4a1cf0cd068.jpg",
  "faux-locs": "assets/styles/faux-locs.jpg",
  "loc-petal-bun": "https://media.lovelyish.com/wp-content/uploads/2026/04/Loc-petal-bun-with-curly-hair.jpg",
  "passion-twists": "assets/styles/passion-twists.jpg",
  "crochet-braids": "https://i.pinimg.com/originals/98/48/8e/98488e8dd25cdfeec1e6d8ac00c9bdb8.png",
  "senegalese-twists": "https://www.astridandluna.com/assets/style-senegalese-Dwmg2DZ6.jpg",
  "wig-install": "assets/styles/wig-install.jpg",
  "jumbo-knotless-braids": "https://firsthairstyle.com/wp-content/uploads/2024/09/Jumbo-Knotless-Braids-with-Curly-Ends.jpg",
  "lemonade-braids": "https://i2.wp.com/un-ruly.com/wp-content/uploads/2020/02/lemonade_braid_pictures_11.jpg",
  "tribal-braids": "https://www.nairaland.com/attachments/4723228_img1732_jpeg6f8c02c824e0a1305e4efd31e521b1fd",
  "braided-ponytail": "https://hairexperthub.com/wp-content/uploads/2025/04/Braided-Base-Woven-Pony-768x1365.webp",
  "bubble-braids": "https://hypnotique.com.br/wp-content/uploads/2022/01/Bubble-Braids-tendencia-penteado-cabelos-femininos-fabiola-kassin-hyponotique-5.jpg",
  "braided-bob": "https://stylescrave.com/wp-content/uploads/2026/06/image-690.png",
  "finger-coils": "assets/styles/finger-coils.jpg",
  "two-strand-twists": "https://i.pinimg.com/736x/16/3b/49/163b49d2508c552766ab5e55c63ad1f9.jpg",
  "braid-out": "https://hairaide.com/wp-content/uploads/2026/03/file13-3-4.jpg",
  "pineapple-updo": "https://instyluxe.com/wp-content/uploads/2025/06/Pineapple-Puff-Updo-Hairstyle-683x1024.webp",
  "curly-bangs": "https://facialtasks.com/wp-content/uploads/2025/12/0_1_640_N-7170612f-8efe-4091-bf94-e0649649aa32.webp",
  "natural-pixie": "https://cdn.relieved.co/wp-content/uploads/2024/06/18161908/best-pixie-cuts-12.jpg",
  "sleek-low-bun": "https://media.hairtical.com/2026/03/bun-sleek-low-glossy-69b3a14eb7f5c.webp",
  "beach-waves": "https://i.pinimg.com/736x/42/9a/37/429a37db8637dc67fc46699d37215481--beach-wave-perm-beach-waves.jpg",
  "curtain-bangs": "https://i.pinimg.com/originals/95/10/a9/9510a9f5f1921c1d51af5e536fa4c08f.jpg",
  "butterfly-locs": "https://i.pinimg.com/originals/4e/3e/cb/4e3ecba3d32bfb61f8079fe256de056a.jpg",
  "soft-locs": "https://jawdropink.com/wp-content/uploads/0_1_640_N-8f47a055-8070-4214-8903-fcc974bfb02d.webp",
  "invisible-locs": "https://i.pinimg.com/736x/97/d4/80/97d48077e3fdd327ab0e7285ce6c1b97.jpg",
  "loc-bob": "https://vivenglow.com/wp-content/uploads/2026/07/one-side-shaved-goddess-loc-bob.webp",
  "barrel-twists": "https://braidhairstyles.com/wp-content/uploads/Image-of-Barrel-Twist-Updo-inspired-by-Barrel-Twist-Hairstyles-scaled.jpeg",
  "spring-twists": "https://content.latest-hairstyles.com/wp-content/uploads/galleries/05/14/beautifully-defined-spring-twists-with-ombre-ends.jpg",
  "marley-twists": "https://i.pinimg.com/originals/43/fd/c0/43fdc0666926825e82d6b2c97a92d6b4.jpg",
  "crochet-curls": "https://hairstyletalk.com/wp-content/uploads/2025/06/Crochet-Kinky-Curly.jpg",
  "sew-in-weave": "assets/styles/sew-in-weave.jpg"
};

const STYLE_IMAGE_SOURCES = {
  "knotless-braids": "https://www.pexels.com/cs-cz/foto/moda-zena-model-mlady-7275418/",
  "fulani-braids": "https://www.pexels.com/photo/elegant-portrait-of-a-woman-with-braids-36742658/",
  "boho-braids": "https://www.pexels.com/photo/close-up-of-textured-braids-on-a-woman-34191088/",
  "classic-box-braids": "https://www.pexels.com/id-id/foto/kemeja-kaus-indah-cantik-6732915/",
  "cornrows": "https://www.pexels.com/es-es/foto/retrato-en-primer-plano-de-una-mujer-con-cabello-trenzado-bajo-la-luz-del-sol-32426302/",
  "stitch-braids": "https://www.pexels.com/photo/beautiful-woman-with-makeup-and-cornrows-5085996/",
  "mini-braids": "https://www.pexels.com/photo/trendy-ethnic-woman-with-afro-braids-under-sky-5382483/",
  "goddess-braids": "https://www.pexels.com/photo/elegant-portrait-with-sunlit-braids-and-shadows-32426322/",
  "twist-out": "https://www.pexels.com/photo/woman-in-white-and-black-polka-dot-dress-5885749/",
  "wash-and-go": "https://images.pexels.com/photos/36868177/pexels-photo-36868177/free-photo-of-portrait-of-a-woman-with-natural-afro-hair.jpeg",
  "silk-press": "https://www.pexels.com/photo/stylish-woman-in-black-top-11757357/",
  "bantu-knots": "https://www.pexels.com/photo/close-up-photo-of-a-happy-woman-15080857/",
  "afro-puff": "https://images.pexels.com/photos/1996007/pexels-photo-1996007.jpeg",
  "flat-twist-out": "https://www.pexels.com/photo/portrait-of-woman-with-natural-hair-against-neutral-background-33277965/",
  "rod-set": "https://collab.whiteboard.fi/when-do-the-nba-playoffs-start-in-2021-key-dates-schedule-updated/",
  "tapered-cut": "https://www.hairstyleforblackwomen.net/40-cute-tapered-natural-hairstyles-for-afro-hair/",
  "styled-loc-bun": "https://www.pexels.com/photo/smiling-brunette-with-dreadlocks-updo-18790491/",
  "faux-locs": "https://www.pexels.com/id-id/foto/wanita-perempuan-kaum-wanita-model-19113337/",
  "loc-petal-bun": "http://hairstyleeditt.blogspot.com/2026/04/20-beautiful-twist-out-bob-hairstyle.html",
  "passion-twists": "https://images.pexels.com/photos/20581972/pexels-photo-20581972/free-photo-of-portrait-of-a-woman-in-a-gray-sweater.jpeg",
  "crochet-braids": "https://leazia.github.io/alvan/post/crochet-braids-weave/",
  "senegalese-twists": "https://www.astridandluna.com/styles",
  "wig-install": "https://images.pexels.com/photos/5619263/pexels-photo-5619263.jpeg",
  "jumbo-knotless-braids": "https://firsthairstyle.com/knotless-braids-hairstyle-ideas/",
  "lemonade-braids": "https://fashionblogblogger.com/2022/01/19/lemonade-braids-with-curly-hair-added/",
  "tribal-braids": "https://www.Nairaland.Com/3565714/british-hair-award-2016-afro",
  "braided-ponytail": "https://hairexperthub.com/glamorous-weave-ponytail-ideas/",
  "bubble-braids": "https://hypnotique.com.br/beleza/como-fazer-o-penteado-bubble-braids/",
  "braided-bob": "https://stylescrave.com/short-hairstyles-for-black-women-4c/",
  "finger-coils": "https://images.pexels.com/photos/14597552/pexels-photo-14597552.jpeg",
  "two-strand-twists": "https://au.pinterest.com/pin/2-strand-flat-twist-styles-natural--2462974791932767/",
  "braid-out": "https://hairaide.com/knotless-braid-ideas-2026/",
  "pineapple-updo": "https://lustsnap.com/look/pineapple-puff-updo",
  "curly-bangs": "https://facialtasks.com/2025/12/25/long-curly-hairstyles-with-bangs/",
  "natural-pixie": "https://relieved.co/stylish-pixie-haircuts/21?cache_buster=54ad6fe0-a6a2-11ef-811b-454f8d564858_21&4f1e054b-09ef-44dd-bb70-6f5325e49f62=1",
  "sleek-low-bun": "https://lustsnap.com/look/sleek-bolla-hairstyles",
  "curtain-bangs": "https://www.artofit.org/image-gallery/497084877640551253/50-different-haircuts-for-women-medium-length-haircut-curtain-bangs/",
  "butterfly-locs": "https://lustsnap.com/look/hairstyles-like-locs",
  "soft-locs": "https://jawdropink.com/loc-styles-short-hair/",
  "invisible-locs": "https://fr.pinterest.com/pin/622552348532272271/",
  "loc-bob": "https://vivenglow.com/one-side-shaved-hairstyles-for-black-women/",
  "barrel-twists": "https://www.braidsconnect.com.ng/posts/2024/25-barrel-twist-styles/",
  "spring-twists": "https://www.latest-hairstyles.com/galleries/spring-twists-hairstyle.html",
  "marley-twists": "https://hairstylesdua.netlify.app/african-braiding-shop-near-me-now/",
  "crochet-curls": "https://hairstyletalk.com/easy-crochet-styles-for-natural-hair-and-8-that-add-instant-volume-at-any-length/",
  "sew-in-weave": "https://www.pexels.com/photo/brunette-woman-posing-with-arms-crossed-17164030/"
};

function styleImage(style) {
  return STYLE_IMAGES[style.id] || STYLE_IMAGES["knotless-braids"];
}

function photoFigure(style, badgeText) {
  const fig = el("figure", "style-photo");
  const img = document.createElement("img");
  img.src = styleImage(style);
  img.alt = style.name + " hairstyle photo";
  img.loading = "lazy";
  img.addEventListener("error", () => img.remove());
  fig.appendChild(img);
  fig.appendChild(el("figcaption", "photo-badge", badgeText || style.category));
  return fig;
}

function heroCollage() {
  const wrap = el("div", "hero-collage");
  ["knotless-braids", "twist-out", "styled-loc-bun"].forEach((id) => {
    const style = styleById(id);
    const img = document.createElement("img");
    img.src = styleImage(style);
    img.alt = style.name + " hairstyle photo";
    img.addEventListener("error", () => img.remove());
    wrap.appendChild(img);
  });
  return wrap;
}

/* ---------- State ---------- */

const STORAGE_KEY = "crowna-v2";
let state = loadState();
let onboardingStep = -1;
let activeTab = "planner";
let calendarCursor = null;
let libraryFilter = "all";
let librarySearch = "";
let editingCreatorId = null;
let creatorFilter = "all";
let creatorSort = "favourites";
let creatorFavouritesOnly = false;
let creatorNeverWornOnly = false;
let creatorLowMaintenanceOnly = false;
let creatorWithPhotoOnly = false;
let tryOnPhotoFile = null;
let tryOnPhotoUrl = "";
let tryOnResultUrl = "";
let tryOnBusy = false;
const DEFAULT_TRYON_WEBHOOK = "";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fall through */ }
  return { account: null, session: false, profile: {}, schedule: [], history: [], preferences: { moreCategories: [], lessCategories: [], hideNotAgain: false }, care: { logs: [], checks: {} }, products: [], salons: [], creatorStyles: [] };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const STYLE_CATEGORIES = ["Braids", "Natural", "Locs", "Protective"];

function ensurePreferences() {
  if (!state.preferences || typeof state.preferences !== "object") {
    state.preferences = { moreCategories: [], lessCategories: [], hideNotAgain: false };
  }
  const prefs = state.preferences;
  prefs.moreCategories = Array.isArray(prefs.moreCategories)
    ? prefs.moreCategories.filter((c) => STYLE_CATEGORIES.includes(c))
    : [];
  prefs.lessCategories = Array.isArray(prefs.lessCategories)
    ? prefs.lessCategories.filter((c) => STYLE_CATEGORIES.includes(c) && !prefs.moreCategories.includes(c))
    : [];
  prefs.hideNotAgain = !!prefs.hideNotAgain;
  return prefs;
}

function todayKey(date) {
  const d = date || new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function ensureCare() {
  if (!state.care || typeof state.care !== "object") state.care = { logs: [], checks: {} };
  if (!Array.isArray(state.care.logs)) state.care.logs = [];
  if (!state.care.checks || typeof state.care.checks !== "object") state.care.checks = {};
  /* Checklist ticks are per day: { date, items }. Older saves stored a plain
     array of ticked ids with no date; keep those ticks for today, then they
     reset like any other day. */
  Object.keys(state.care.checks).forEach((styleId) => {
    const entry = state.care.checks[styleId];
    if (Array.isArray(entry)) {
      state.care.checks[styleId] = { date: todayKey(), items: entry };
    } else if (!entry || typeof entry !== "object" || !Array.isArray(entry.items)) {
      state.care.checks[styleId] = { date: todayKey(), items: [] };
    }
  });
  return state.care;
}

function careChecksToday(styleId) {
  const entry = ensureCare().checks[styleId];
  return entry && entry.date === todayKey() ? entry.items : [];
}

function styleById(id) {
  return STYLES.find((s) => s.id === id);
}

function ensureTryOnState() {
  if (!state.aiTryOn) state.aiTryOn = { webhookUrl: "", selectedStyleId: "knotless-braids", color: "" };
  state.aiTryOn.webhookUrl = "";
  if (!styleById(state.aiTryOn.selectedStyleId)) state.aiTryOn.selectedStyleId = "knotless-braids";
  return state.aiTryOn;
}

/* ---------- Matching ---------- */

function matchFor(style) {
  const p = state.profile;
  let score = 40;
  const reasons = [];
  if (p.hairType && style.hairTypes.includes(p.hairType)) { score += 18; reasons.push("suits your " + p.hairType.toLowerCase() + " hair"); }
  if (p.texture && style.textures.includes(p.texture)) { score += 10; reasons.push("works with " + p.texture.toLowerCase() + " texture"); }
  if (p.faceShape && style.faceShapes.includes(p.faceShape)) { score += 10; reasons.push("frames a " + p.faceShape.toLowerCase() + " face"); }
  if (p.length && style.lengths.includes(p.length)) { score += 8; reasons.push("fits your current length"); }
  if (p.maintenance) {
    if (style.maintenance === p.maintenance) { score += 10; reasons.push("matches your " + p.maintenance.toLowerCase() + " maintenance routine"); }
    else if (p.maintenance === "High" && style.maintenance === "Medium") { score += 5; }
  }
  if (p.goal && style.goals.includes(p.goal)) { score += 8; reasons.push("supports your goal: " + GOAL_LABELS[p.goal].toLowerCase()); }
  if (p.porosity && p.porosity !== "Unsure" && (style.porosity || ["Low", "Normal", "High"]).includes(p.porosity)) { score += 4; reasons.push("fits your porosity"); }
  const past = state.history.filter((h) => h.styleId === style.id);
  let caution = "";
  if (past.some((h) => h.rating === "loved")) { score += 6; reasons.unshift("you loved it before"); }
  else if (past.some((h) => h.rating === "okay")) { score += 2; reasons.push("it worked okay for you before"); }
  if (past.some((h) => h.rating === "not-again")) { score -= 18; caution = " You marked it “not again” before, so it ranks lower."; }
  const categoryHistory = state.history.filter((h) => h.styleId !== style.id && (h.category || (styleById(h.styleId) || {}).category) === style.category);
  const lovedSimilar = categoryHistory.filter((h) => h.rating === "loved").length;
  const passedSimilar = categoryHistory.filter((h) => h.rating === "not-again").length;
  if (lovedSimilar) { score += Math.min(6, lovedSimilar * 3); reasons.unshift("similar to " + style.category.toLowerCase() + " styles you loved"); }
  if (passedSimilar > lovedSimilar) { score -= Math.min(6, passedSimilar * 3); if (!caution) caution = " You passed on similar styles before, so it ranks a little lower."; }
  const prefs = ensurePreferences();
  if (prefs.moreCategories.includes(style.category)) { score += 6; reasons.unshift("you asked for more " + style.category.toLowerCase() + " styles"); }
  if (prefs.lessCategories.includes(style.category)) { score -= 10; caution += " You asked to see fewer " + style.category.toLowerCase() + " styles, so it ranks lower."; }
  score = Math.max(35, Math.min(99, score));
  const why = (reasons.length
    ? "Why it matches: " + reasons.slice(0, 3).join(", ") + "."
    : "A versatile pick that works across hair types and routines.") + caution;
  return { score, why };
}

function rankedStyles() {
  return STYLES
    .map((style) => ({ style, ...matchFor(style) }))
    .sort((a, b) => b.score - a.score);
}

function topOptions(count) {
  const limit = count || 10;
  let ranked = rankedStyles();
  if (ensurePreferences().hideNotAgain) {
    const hiddenIds = new Set(state.history.filter((h) => h.rating === "not-again").map((h) => h.styleId));
    const filtered = ranked.filter((entry) => !hiddenIds.has(entry.style.id));
    if (filtered.length) ranked = filtered;
  }
  // Keep alternatives genuinely varied: cap how many slots one category can
  // take in the first pass, then fill any gaps by score.
  const perCategoryCap = Math.max(2, Math.ceil(limit / 4));
  const selected = [];
  const categoryCounts = {};
  for (const entry of ranked) {
    if (selected.length >= limit) break;
    const category = entry.style.category;
    if ((categoryCounts[category] || 0) >= perCategoryCap) continue;
    selected.push(entry);
    categoryCounts[category] = (categoryCounts[category] || 0) + 1;
  }
  if (selected.length < limit) {
    for (const entry of ranked) {
      if (selected.length >= limit) break;
      if (!selected.includes(entry)) selected.push(entry);
    }
  }
  return selected.sort((a, b) => b.score - a.score);
}

/* ---------- Schedule ---------- */

function fmtDate(d) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function buildSlot(type, style, startDate, status) {
  const end = addDays(startDate, style.durationDays);
  return {
    id: "s" + Date.now() + Math.random().toString(36).slice(2, 7),
    type,
    styleId: style.id,
    startDate: startDate.toISOString(),
    endDate: end.toISOString(),
    status
  };
}

function generateSchedule() {
  const ranked = rankedStyles();
  const picks = [];
  for (const entry of ranked) {
    if (picks.length === 0) { picks.push(entry.style); continue; }
    if (picks.length === 1 && entry.style.category !== picks[0].category) { picks.push(entry.style); continue; }
    if (picks.length === 2 && !picks.includes(entry.style)) { picks.push(entry.style); break; }
  }
  while (picks.length < 3) picks.push(ranked[picks.length].style);
  const today = new Date();
  const current = buildSlot("CURRENT", picks[0], today, "active");
  const next = buildSlot("NEXT", picks[1], addDays(new Date(current.endDate), 1), "planned");
  const upcoming = buildSlot("UPCOMING", picks[2], addDays(new Date(next.endDate), 1), "planned");
  state.schedule = [current, next, upcoming];
}

function recomputeDates(fromIndex) {
  let start = fromIndex === 0 ? new Date(state.schedule[0].startDate) : addDays(new Date(state.schedule[fromIndex - 1].endDate), 1);
  for (let i = fromIndex; i < state.schedule.length; i++) {
    const slot = state.schedule[i];
    const style = styleById(slot.styleId);
    slot.startDate = start.toISOString();
    slot.endDate = addDays(start, style.durationDays).toISOString();
    start = addDays(new Date(slot.endDate), 1);
  }
}

function completeCurrentStyle() {
  if (!state.schedule.length) return;
  const current = state.schedule[0];
  const style = styleById(current.styleId);
  state.history.unshift({
    styleId: style.id,
    styleName: style.name,
    category: style.category,
    startDate: current.startDate,
    endDate: new Date().toISOString(),
    rating: null
  });
  const nextToCurrent = { ...state.schedule[1], type: "CURRENT", status: "active", startDate: new Date().toISOString() };
  const upcomingToNext = { ...state.schedule[2], type: "NEXT" };
  const usedIds = new Set([nextToCurrent.styleId, upcomingToNext.styleId, style.id]);
  const fresh = rankedStyles().find((e) => !usedIds.has(e.style.id)) || rankedStyles()[0];
  const newUpcoming = buildSlot("UPCOMING", fresh.style, new Date(), "planned");
  state.schedule = [nextToCurrent, upcomingToNext, newUpcoming];
  recomputeDates(0);
  saveState();
  renderMain();
}

function setSlotStyle(slotType, styleId) {
  const idx = state.schedule.findIndex((s) => s.type === slotType);
  if (idx === -1) return;
  state.schedule[idx] = { ...state.schedule[idx], styleId };
  recomputeDates(idx);
  saveState();
  renderMain();
}

/* ---------- Auth (local, on-device) ---------- */

async function hashPassword(text) {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch (e) {
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) >>> 0;
    return "h" + h;
  }
}

/* ---------- Rendering helpers ---------- */

const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function matchRow(score) {
  const row = el("div", "match-row");
  const bar = el("div", "match-bar");
  const fill = el("div", "match-fill");
  fill.style.width = score + "%";
  bar.appendChild(fill);
  row.appendChild(bar);
  row.appendChild(el("span", "match-score", score + "% match"));
  return row;
}

function metaRow(style) {
  const row = el("div", "meta-row");
  row.appendChild(el("span", "pill", style.category));
  row.appendChild(el("span", null, style.durationLabel));
  row.appendChild(el("span", null, style.maintenance + " maintenance"));
  if (style.hasTutorial) row.appendChild(el("span", "pill pill-gold", "Tutorial"));
  return row;
}

function openModal(build) {
  const body = $("modal-body");
  body.innerHTML = "";
  build(body);
  $("modal-backdrop").hidden = false;
}

function closeModal() {
  $("modal-backdrop").hidden = true;
}

function openStyleDetail(style, contextSlot) {
  const { score, why } = matchFor(style);
  openModal((body) => {
    const hero = el("div", "modal-photo");
    const heroImg = document.createElement("img");
    heroImg.src = styleImage(style);
    heroImg.alt = style.name + " hairstyle photo";
    heroImg.addEventListener("error", () => heroImg.remove());
    hero.appendChild(heroImg);
    body.appendChild(hero);
    const title = el("h2", null, style.name);
    title.id = "modal-title";
    body.appendChild(title);
    body.appendChild(metaRow(style));
    body.appendChild(matchRow(score));
    body.appendChild(el("p", "why", why));
    body.appendChild(el("p", null, style.description));
    const facts = el("div", "meta-row");
    facts.appendChild(el("span", null, "Hair types: " + style.hairTypes.join(", ")));
    facts.appendChild(el("span", null, "Occasions: " + style.occasions.join(", ")));
    body.appendChild(facts);

    if (style.hasTutorial && style.tutorial) {
      body.appendChild(el("h3", null, "At-home tutorial"));
      body.appendChild(el("p", "tools-line", "Time: " + style.tutorial.time + " · Difficulty: " + style.tutorial.difficulty));
      body.appendChild(el("p", "tools-line", "Tools: " + style.tutorial.tools.join(", ")));
      const steps = el("ol", "tutorial-steps");
      style.tutorial.steps.forEach((s) => steps.appendChild(el("li", null, s)));
      body.appendChild(steps);
    }

    const actions = el("div", "card-actions");
    SLOT_TYPES.forEach((type) => {
      const btn = el("button", "link-btn", "Set as " + SLOT_LABELS[type]);
      btn.type = "button";
      btn.addEventListener("click", () => { setSlotStyle(type, style.id); closeModal(); switchTab("planner"); });
      actions.appendChild(btn);
    });
    if (contextSlot) {
      const pick = el("button", "btn btn-primary btn-small", "Choose for " + SLOT_LABELS[contextSlot]);
      pick.type = "button";
      pick.addEventListener("click", () => { setSlotStyle(contextSlot, style.id); closeModal(); });
      actions.appendChild(pick);
    }
    body.appendChild(actions);
  });
}

function openSlotOptions(slotType) {
  const options = topOptions(10);
  const currentId = (state.schedule.find((s) => s.type === slotType) || {}).styleId;
  openModal((body) => {
    const title = el("h2", null, "10 options for " + SLOT_LABELS[slotType]);
    title.id = "modal-title";
    body.appendChild(title);
    const prefs = ensurePreferences();
    const prefNote = prefs.moreCategories.length || prefs.lessCategories.length || prefs.hideNotAgain
      ? " Your match preferences from Account are applied here too."
      : "";
    body.appendChild(el("p", "section-sub", "Ranked by match score for your profile and balanced across categories, so you see real alternatives." + prefNote + " Pick one to update this slot."));
    const list = el("div", "option-list");
    options.forEach(({ style, score, why }) => {
      const item = el("div", "option-item");
      const thumb = document.createElement("img");
      thumb.className = "option-thumb";
      thumb.src = styleImage(style);
      thumb.alt = style.name + " hairstyle photo";
      thumb.loading = "lazy";
      thumb.addEventListener("error", () => thumb.remove());
      item.appendChild(thumb);
      const main = el("div", "option-main");
      main.appendChild(el("h3", null, style.name + (style.id === currentId ? " (current pick)" : "")));
      main.appendChild(metaRow(style));
      main.appendChild(matchRow(score));
      main.appendChild(el("p", "why", why));
      const actions = el("div", "card-actions");
      const choose = el("button", "btn btn-primary btn-small", "Choose this");
      choose.type = "button";
      choose.addEventListener("click", () => { setSlotStyle(slotType, style.id); closeModal(); });
      const details = el("button", "link-btn", "Details & tutorial");
      details.type = "button";
      details.addEventListener("click", () => openStyleDetail(style, slotType));
      actions.appendChild(choose);
      actions.appendChild(details);
      main.appendChild(actions);
      item.appendChild(main);
      list.appendChild(item);
    });
    body.appendChild(list);
  });
}

/* ---------- Onboarding ---------- */

function renderOnboarding() {
  $("view-onboarding").hidden = false;
  $("view-main").hidden = true;
  $("main-nav").hidden = true;
  $("top-actions").hidden = true;
  const card = $("onboarding-card");
  card.innerHTML = "";

  if (onboardingStep === -1) {
    card.appendChild(heroCollage());
    card.appendChild(el("p", "eyebrow", "Welcome to Crowna"));
    card.appendChild(el("h1", null, "Your hair, your crown."));
    card.appendChild(el("p", "lede", "Never worry about what hairstyle to do next. Answer a few questions and Crowna builds your personalised schedule."));
    const tags = el("div", "hero-tags");
    ["Braids", "Natural", "Locs", "Protective"].forEach((t) => tags.appendChild(el("span", "pill", t)));
    card.appendChild(tags);
    const actions = el("div", "onboarding-actions");
    const start = el("button", "btn btn-primary", "Start my profile");
    start.type = "button";
    start.addEventListener("click", () => { onboardingStep = 0; renderOnboarding(); });
    actions.appendChild(start);
    if (state.account && !state.session) {
      const login = el("button", "btn btn-ghost", "Log in");
      login.type = "button";
      login.addEventListener("click", () => renderLogin(card));
      actions.appendChild(login);
    }
    card.appendChild(actions);
    return;
  }

  if (onboardingStep < QUESTIONS.length) {
    const q = QUESTIONS[onboardingStep];
    const progress = Math.round(((onboardingStep + 1) / QUESTIONS.length) * 100);
    card.appendChild(el("p", "eyebrow", "Hair profile quiz"));
    const track = el("div", "progress-track");
    const fill = el("div", "progress-fill");
    fill.style.width = progress + "%";
    track.appendChild(fill);
    card.appendChild(track);
    card.appendChild(el("p", "step-text", "Step " + (onboardingStep + 1) + " of " + QUESTIONS.length));
    card.appendChild(el("h2", "question", q.title));
    card.appendChild(el("p", "q-subtitle", q.subtitle));
    if (q.help && q.help.length) {
      const help = el("div", "quiz-help");
      help.appendChild(el("h3", null, q.helpTitle || "Not sure?"));
      const steps = el("ul", "quiz-help-list");
      q.help.forEach((item) => steps.appendChild(el("li", null, item)));
      help.appendChild(steps);
      if (q.guideUrl) {
        const guide = el("a", "guide-link", q.guideLabel || "Watch a quick guide");
        guide.href = q.guideUrl;
        guide.target = "_blank";
        guide.rel = "noopener";
        help.appendChild(guide);
      }
      card.appendChild(help);
    }
    const list = el("div", "options-list");
    q.options.forEach((opt) => {
      const btn = el("button", "option-btn" + (state.profile[q.id] === opt.value ? " is-selected" : ""));
      btn.type = "button";
      btn.appendChild(el("span", "option-label", opt.label));
      if (opt.hint) btn.appendChild(el("span", "option-hint", opt.hint));
      btn.addEventListener("click", () => {
        state.profile[q.id] = opt.value;
        saveState();
        onboardingStep += 1;
        renderOnboarding();
      });
      list.appendChild(btn);
    });
    card.appendChild(list);
    const actions = el("div", "onboarding-actions");
    const back = el("button", "btn btn-ghost btn-small", "Back");
    back.type = "button";
    back.addEventListener("click", () => { onboardingStep -= 1; renderOnboarding(); });
    actions.appendChild(back);
    card.appendChild(actions);
    return;
  }

  if (onboardingStep === QUESTIONS.length) {
    renderSignup(card);
    return;
  }

  // Success
  card.appendChild(el("p", "eyebrow", "All set"));
  card.appendChild(el("h1", null, "Your Crowna profile is ready."));
  card.appendChild(el("p", "lede", "We built your Current → Next → Upcoming schedule from your answers. You can swap any slot from its 10 matched options."));
  const go = el("button", "btn btn-primary btn-block", "See my plan");
  go.type = "button";
  go.addEventListener("click", () => { generateSchedule(); saveState(); renderMain(); });
  card.appendChild(go);
}

function renderSignup(card) {
  card.innerHTML = "";
  card.appendChild(el("p", "eyebrow", "Profile complete"));
  card.appendChild(el("h1", null, "Unlock your personalised recommendations."));
  card.appendChild(el("p", "lede", "Create a free account to save your profile and plan on this device."));
  const form = el("form", "form-grid");
  const nameLabel = el("label", null, "Name");
  const nameInput = document.createElement("input");
  nameInput.required = true; nameInput.autocomplete = "name"; nameInput.placeholder = "Your name";
  nameLabel.appendChild(nameInput);
  const emailLabel = el("label", null, "Email");
  const emailInput = document.createElement("input");
  emailInput.type = "email"; emailInput.required = true; emailInput.autocomplete = "email"; emailInput.placeholder = "you@example.com";
  emailLabel.appendChild(emailInput);
  const passLabel = el("label", null, "Password");
  const passInput = document.createElement("input");
  passInput.type = "password"; passInput.required = true; passInput.minLength = 6; passInput.autocomplete = "new-password"; passInput.placeholder = "At least 6 characters";
  passLabel.appendChild(passInput);
  const error = el("p", "form-error");
  const submit = el("button", "btn btn-primary btn-block", "Create account");
  submit.type = "submit";
  form.appendChild(nameLabel); form.appendChild(emailLabel); form.appendChild(passLabel); form.appendChild(error); form.appendChild(submit);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    state.account = { name: nameInput.value.trim(), email: emailInput.value.trim().toLowerCase(), passHash: await hashPassword(passInput.value) };
    state.session = true;
    saveState();
    onboardingStep = QUESTIONS.length + 1;
    renderOnboarding();
  });
  card.appendChild(form);

  const skip = el("button", "btn btn-ghost btn-block", "Continue without an account");
  skip.type = "button";
  skip.style.marginTop = "12px";
  skip.addEventListener("click", () => { onboardingStep = QUESTIONS.length + 1; renderOnboarding(); });
  card.appendChild(skip);
  card.appendChild(el("p", "form-note", "Accounts are stored only in this browser for now. A cloud backend can be connected later for syncing across devices."));
}

function renderLogin(card) {
  card.innerHTML = "";
  card.appendChild(el("p", "eyebrow", "Welcome back"));
  card.appendChild(el("h1", null, "Log in to Crowna"));
  const form = el("form", "form-grid");
  const emailLabel = el("label", null, "Email");
  const emailInput = document.createElement("input");
  emailInput.type = "email"; emailInput.required = true; emailInput.autocomplete = "email";
  emailLabel.appendChild(emailInput);
  const passLabel = el("label", null, "Password");
  const passInput = document.createElement("input");
  passInput.type = "password"; passInput.required = true; passInput.autocomplete = "current-password";
  passLabel.appendChild(passInput);
  const error = el("p", "form-error");
  const submit = el("button", "btn btn-primary btn-block", "Log in");
  submit.type = "submit";
  form.appendChild(emailLabel); form.appendChild(passLabel); form.appendChild(error); form.appendChild(submit);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ok = state.account && state.account.email === emailInput.value.trim().toLowerCase() && state.account.passHash === await hashPassword(passInput.value);
    if (!ok) { error.textContent = "That email and password do not match the account on this device."; return; }
    state.session = true;
    saveState();
    if (state.schedule.length) renderMain(); else { onboardingStep = 0; renderOnboarding(); }
  });
  card.appendChild(form);
  const back = el("button", "btn btn-ghost btn-block", "Back");
  back.type = "button";
  back.style.marginTop = "12px";
  back.addEventListener("click", () => { onboardingStep = -1; renderOnboarding(); });
  card.appendChild(back);
}

/* ---------- Main views ---------- */

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll(".nav-btn, .top-action").forEach((b) => {
    const on = b.dataset.view === tab;
    b.classList.toggle("is-active", on);
    if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  ["planner", "calendar", "library", "tryon", "tutorials", "history", "account"].forEach((t) => {
    $("tab-" + t).hidden = t !== tab;
  });
}

function profileLine() {
  const p = state.profile;
  const bits = [];
  if (p.hairType) bits.push(p.hairType + " hair");
  if (p.texture) bits.push(p.texture.toLowerCase() + " texture");
  if (p.length) bits.push(p.length.toLowerCase() + " length");
  if (p.faceShape) bits.push(p.faceShape.toLowerCase() + " face");
  if (p.maintenance) bits.push(p.maintenance.toLowerCase() + " maintenance");
  if (p.goal) bits.push("goal: " + GOAL_LABELS[p.goal].toLowerCase());
  return bits.join(" · ");
}

function renderPlanner() {
  const timeline = $("timeline");
  timeline.innerHTML = "";
  const grid = $("schedule-grid");
  grid.innerHTML = "";
  state.schedule.forEach((slot) => {
    const style = styleById(slot.styleId);
    const { score, why } = matchFor(style);
    const seg = el("div", "timeline-seg seg-" + slot.type.toLowerCase());
    seg.appendChild(document.createTextNode(SLOT_LABELS[slot.type] + ": " + style.name));
    seg.appendChild(el("small", null, fmtDate(new Date(slot.startDate)) + " – " + fmtDate(new Date(slot.endDate))));
    timeline.appendChild(seg);

    const card = el("article", "slot-card");
    card.appendChild(photoFigure(style, SLOT_LABELS[slot.type]));
    card.appendChild(el("p", "slot-type", SLOT_LABELS[slot.type] + (slot.status === "active" ? " · Active" : " · Planned")));
    card.appendChild(el("h3", null, style.name));
    card.appendChild(el("p", "slot-dates", fmtDate(new Date(slot.startDate)) + " – " + fmtDate(new Date(slot.endDate)) + " · " + style.durationLabel));
    card.appendChild(metaRow(style));
    card.appendChild(matchRow(score));
    card.appendChild(el("p", "why", why));
    card.appendChild(el("p", "desc", style.description));
    const actions = el("div", "slot-actions");
    const options = el("button", "btn btn-primary btn-small", "See 10 options");
    options.type = "button";
    options.addEventListener("click", () => openSlotOptions(slot.type));
    const details = el("button", "link-btn", "Details & tutorial");
    details.type = "button";
    details.addEventListener("click", () => openStyleDetail(style, slot.type));
    actions.appendChild(options);
    actions.appendChild(details);
    card.appendChild(actions);
    grid.appendChild(card);
  });
  renderCare();
  renderProducts();
  renderSalons();
}

/* ---------- Hair care tracking (V3) ---------- */

const CARE_CHECKLISTS = {
  Braids: [
    { id: "scalp", label: "Moisturise scalp and braids lightly" },
    { id: "edges", label: "Check edges and hairline for tension" },
    { id: "wrap", label: "Wrap with a satin scarf or bonnet tonight" }
  ],
  Natural: [
    { id: "refresh", label: "Refresh curls with water and leave-in" },
    { id: "night", label: "Protect hair tonight (pineapple, bonnet, or scarf)" },
    { id: "ends", label: "Check ends and seal if they feel dry" }
  ],
  Locs: [
    { id: "roots", label: "Separate roots gently so locs do not join" },
    { id: "moisture", label: "Mist locs lightly and oil scalp if dry" },
    { id: "cover", label: "Cover locs tonight to reduce lint and friction" }
  ],
  Protective: [
    { id: "scalp", label: "Moisturise scalp and the hair underneath" },
    { id: "edges", label: "Check edges and hairline for tension" },
    { id: "wrap", label: "Wrap with a satin scarf or bonnet tonight" }
  ]
};

function careChecklistFor(style) {
  return CARE_CHECKLISTS[style.category] || CARE_CHECKLISTS.Natural;
}

function currentSlot() {
  return state.schedule.find((s) => s.type === "CURRENT") || state.schedule[0] || null;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function lastCareLog(type) {
  return ensureCare().logs.find((log) => log.type === type) || null;
}

function careLogLabel(type) {
  return type === "wash" ? "Wash day" : "Deep condition";
}

/* Suggested days between care sessions, by style category. */
const CARE_INTERVALS = {
  Braids: { wash: 14, deep: 28 },
  Natural: { wash: 7, deep: 14 },
  Locs: { wash: 14, deep: 28 },
  Protective: { wash: 14, deep: 28 }
};

function careIntervalFor(style, type) {
  const row = CARE_INTERVALS[style.category] || CARE_INTERVALS.Natural;
  return row[type];
}

function careDueText(style, type, log) {
  if (!log) return null;
  const due = new Date(log.date);
  due.setDate(due.getDate() + careIntervalFor(style, type));
  const diff = Math.round((dateOnly(due) - dateOnly(new Date())) / 86400000);
  const when = diff > 0
    ? "in " + diff + (diff === 1 ? " day" : " days")
    : diff === 0
      ? "due today"
      : Math.abs(diff) + (Math.abs(diff) === 1 ? " day" : " days") + " overdue";
  return { text: fmtDate(due) + " (" + when + ")", urgent: diff <= 0 };
}

function renderCare() {
  const body = $("care-body");
  if (!body) return;
  body.innerHTML = "";
  const slot = currentSlot();
  if (!slot) return;
  const style = styleById(slot.styleId);
  if (!style) return;
  const care = ensureCare();
  const card = el("div", "care-card");
  card.appendChild(el("p", "slot-type", "Hair care"));
  card.appendChild(el("h3", null, "Care for your " + style.name));
  card.appendChild(el("p", "care-sub", "Tick off today's care for this style — the checklist resets each day. Log wash days below. Saved in this browser."));
  const lastWash = lastCareLog("wash");
  const lastDeep = lastCareLog("deep");
  const summary = el("div", "care-summary");
  summary.appendChild(el("p", null, "Last wash: " + (lastWash ? fmtDate(new Date(lastWash.date)) : "Not logged yet")));
  const washDue = careDueText(style, "wash", lastWash);
  if (washDue) summary.appendChild(el("p", washDue.urgent ? "care-due" : null, "Next wash suggested: " + washDue.text));
  summary.appendChild(el("p", null, "Last deep condition: " + (lastDeep ? fmtDate(new Date(lastDeep.date)) : "Not logged yet")));
  const deepDue = careDueText(style, "deep", lastDeep);
  if (deepDue) summary.appendChild(el("p", deepDue.urgent ? "care-due" : null, "Next deep condition suggested: " + deepDue.text));
  card.appendChild(summary);

  const checklist = careChecklistFor(style);
  const checked = careChecksToday(style.id);
  const doneCount = checklist.filter((item) => checked.includes(item.id)).length;
  card.appendChild(el("p", "care-progress", doneCount === checklist.length
    ? "All of today's care is done ✓"
    : "Today's care: " + doneCount + " of " + checklist.length + " done"));
  const list = el("div", "care-checklist");
  checklist.forEach((item) => {
    const label = el("label", checked.includes(item.id) ? "care-check is-done" : "care-check");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = checked.includes(item.id);
    box.addEventListener("change", () => {
      const current = ensureCare();
      const set = new Set(careChecksToday(style.id));
      if (box.checked) set.add(item.id); else set.delete(item.id);
      current.checks[style.id] = { date: todayKey(), items: Array.from(set) };
      saveState();
      renderCare();
    });
    label.appendChild(box);
    label.appendChild(el("span", null, item.label));
    list.appendChild(label);
  });
  card.appendChild(list);

  const today = new Date();
  const actions = el("div", "care-actions");
  [["wash", "Log wash day"], ["deep", "Log deep condition"]].forEach(([type, label]) => {
    const doneToday = care.logs.some((log) => log.type === type && sameDay(new Date(log.date), today));
    const btn = el("button", "btn btn-primary btn-small", doneToday ? "✓ " + label.replace("Log ", "") + " logged today" : label);
    btn.type = "button";
    btn.disabled = doneToday;
    btn.addEventListener("click", () => {
      ensureCare().logs.unshift({
        id: "c" + Date.now() + Math.random().toString(36).slice(2, 7),
        type,
        date: new Date().toISOString(),
        styleId: style.id,
        styleName: style.name
      });
      saveState();
      renderCare();
    });
    actions.appendChild(btn);
  });
  card.appendChild(actions);

  if (care.logs.length) {
    card.appendChild(el("h4", "care-log-title", "Recent care"));
    const logs = el("div", "care-logs");
    care.logs.slice(0, 5).forEach((log) => {
      const row = el("div", "care-log-row");
      row.appendChild(el("span", null, careLogLabel(log.type) + " · " + fmtDate(new Date(log.date)) + " · " + log.styleName));
      const del = el("button", "link-btn", "Delete");
      del.type = "button";
      del.addEventListener("click", () => {
        const current = ensureCare();
        current.logs = current.logs.filter((entry) => entry.id !== log.id);
        saveState();
        renderCare();
      });
      row.appendChild(del);
      logs.appendChild(row);
    });
    card.appendChild(logs);
  } else {
    card.appendChild(el("p", "empty-note", "No care logged yet. Log your next wash day to start your care history."));
  }
  body.appendChild(card);
}

/* ---------- Hair product tracking (V4) ---------- */

const PRODUCT_TYPES = ["Shampoo", "Conditioner", "Deep conditioner", "Leave-in", "Oil", "Styler", "Other"];

function ensureProducts() {
  if (!Array.isArray(state.products)) state.products = [];
  state.products = state.products.filter((p) => p && typeof p.name === "string" && p.name.trim());
  state.products.forEach((p) => {
    if (!PRODUCT_TYPES.includes(p.type)) p.type = "Other";
    if (p.status !== "wishlist") p.status = "shelf";
    if (typeof p.note !== "string") p.note = "";
    if (p.low !== true) p.low = false;
    if (!p.id) p.id = "p" + Math.random().toString(36).slice(2, 9);
  });
  return state.products;
}

/* Product ideas to discover, by current style category (V4).
   Generic product types only — no brands or shop listings. */
const PRODUCT_IDEAS = {
  Braids: [
    { name: "Scalp oil", type: "Oil", note: "For a dry or itchy scalp between washes" },
    { name: "Leave-in spray", type: "Leave-in", note: "Light moisture for your own hair inside the braids" },
    { name: "Foam mousse", type: "Styler", note: "Tames frizz and refreshes braids" }
  ],
  Natural: [
    { name: "Leave-in conditioner", type: "Leave-in", note: "Daily moisture before styling" },
    { name: "Deep conditioner", type: "Deep conditioner", note: "For wash-day recovery" },
    { name: "Curl gel or cream", type: "Styler", note: "Definition for twist-outs and wash-and-gos" }
  ],
  Locs: [
    { name: "Residue-free shampoo", type: "Shampoo", note: "Cleans locs without build-up" },
    { name: "Light scalp oil", type: "Oil", note: "A little goes a long way on locs" },
    { name: "Rosewater spray", type: "Leave-in", note: "Light daily moisture for locs" }
  ],
  Protective: [
    { name: "Leave-in spray", type: "Leave-in", note: "Moisture for the hair underneath" },
    { name: "Scalp oil", type: "Oil", note: "For a dry or itchy scalp between washes" },
    { name: "Edge control", type: "Styler", note: "Neat edges around the install" }
  ]
};

function productIdeasForCurrentStyle() {
  const slot = currentSlot();
  const style = slot ? styleById(slot.styleId) : null;
  if (!style) return null;
  const ownedTypes = new Set(ensureProducts().filter((p) => p.status === "shelf").map((p) => p.type));
  const listedNames = new Set(ensureProducts().map((p) => p.name.toLowerCase()));
  const ideas = (PRODUCT_IDEAS[style.category] || []).filter(
    (idea) => !ownedTypes.has(idea.type) && !listedNames.has(idea.name.toLowerCase())
  );
  return { style, ideas };
}

function renderProducts() {
  const body = $("products-body");
  if (!body) return;
  body.innerHTML = "";
  const products = ensureProducts();
  const card = el("div", "products-card");
  card.appendChild(el("p", "slot-type", "Hair products"));
  card.appendChild(el("h3", null, "My product shelf"));
  card.appendChild(el("p", "products-sub", "Keep track of products you own and ones you want to try. Saved in this browser."));

  const form = el("form", "product-form");
  const nameLabel = el("label", null, "Product name");
  const nameInput = document.createElement("input");
  nameInput.required = true;
  nameInput.placeholder = "e.g. Shea leave-in conditioner";
  nameInput.maxLength = 80;
  nameLabel.appendChild(nameInput);
  const typeLabel = el("label", null, "Type");
  const typeSelect = document.createElement("select");
  PRODUCT_TYPES.forEach((type) => {
    const opt = document.createElement("option");
    opt.value = type;
    opt.textContent = type;
    typeSelect.appendChild(opt);
  });
  typeLabel.appendChild(typeSelect);
  const statusLabel = el("label", null, "List");
  const statusSelect = document.createElement("select");
  [["shelf", "On my shelf"], ["wishlist", "Wishlist"]].forEach(([value, text]) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = text;
    statusSelect.appendChild(opt);
  });
  statusLabel.appendChild(statusSelect);
  const noteLabel = el("label", null, "Note (optional)");
  const noteInput = document.createElement("input");
  noteInput.placeholder = "e.g. Use after wash day";
  noteInput.maxLength = 120;
  noteLabel.appendChild(noteInput);
  const error = el("p", "form-error");
  const submit = el("button", "btn btn-primary btn-small", "Add product");
  submit.type = "submit";
  form.appendChild(nameLabel);
  form.appendChild(typeLabel);
  form.appendChild(statusLabel);
  form.appendChild(noteLabel);
  form.appendChild(error);
  form.appendChild(submit);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const dupe = ensureProducts().some((p) => p.name.toLowerCase() === name.toLowerCase() && p.type === typeSelect.value);
    if (dupe) { error.textContent = "That product is already on your list."; return; }
    ensureProducts().unshift({
      id: "p" + Date.now() + Math.random().toString(36).slice(2, 7),
      name,
      type: typeSelect.value,
      status: statusSelect.value,
      note: noteInput.value.trim(),
      low: false,
      addedAt: new Date().toISOString()
    });
    saveState();
    renderProducts();
  });
  card.appendChild(form);

  const discovery = productIdeasForCurrentStyle();
  if (discovery) {
    card.appendChild(el("h4", "product-group-title", "Suggested for your " + discovery.style.name));
    if (!discovery.ideas.length) {
      card.appendChild(el("p", "product-note", "Your shelf already covers the basics for this style."));
    } else {
      const ideaList = el("div", "product-list");
      discovery.ideas.forEach((idea) => {
        const row = el("div", "product-row product-idea-row");
        const main = el("div", "product-main");
        const nameRow = el("div", "product-name-row");
        nameRow.appendChild(el("strong", null, idea.name));
        nameRow.appendChild(el("span", "pill", idea.type));
        main.appendChild(nameRow);
        main.appendChild(el("p", "product-note", idea.note));
        row.appendChild(main);
        const add = el("button", "link-btn", "Add to wishlist");
        add.type = "button";
        add.addEventListener("click", () => {
          ensureProducts().unshift({
            id: "p" + Date.now() + Math.random().toString(36).slice(2, 7),
            name: idea.name,
            type: idea.type,
            status: "wishlist",
            note: idea.note,
            low: false,
            addedAt: new Date().toISOString()
          });
          saveState();
          renderProducts();
        });
        row.appendChild(add);
        ideaList.appendChild(row);
      });
      card.appendChild(ideaList);
    }
  }

  if (!products.length) {
    card.appendChild(el("p", "empty-note", "No products yet. Add the products you already use, or ones you want to try."));
  } else {
    [["shelf", "On my shelf"], ["wishlist", "Wishlist"]].forEach(([status, title]) => {
      const group = products.filter((p) => p.status === status);
      if (!group.length) return;
      let groupTitle = title + " (" + group.length + ")";
      if (status === "shelf") {
        const lowCount = group.filter((p) => p.low).length;
        if (lowCount) groupTitle += " — " + lowCount + " running low";
      }
      card.appendChild(el("h4", "product-group-title", groupTitle));
      const list = el("div", "product-list");
      group.forEach((product) => {
        const row = el("div", "product-row");
        const main = el("div", "product-main");
        const nameRow = el("div", "product-name-row");
        nameRow.appendChild(el("strong", null, product.name));
        nameRow.appendChild(el("span", "pill", product.type));
        if (product.status === "shelf" && product.low) nameRow.appendChild(el("span", "pill pill-gold", "Running low"));
        main.appendChild(nameRow);
        if (product.note) main.appendChild(el("p", "product-note", product.note));
        row.appendChild(main);
        const actions = el("div", "product-actions");
        if (status === "shelf") {
          const lowBtn = el("button", "link-btn", product.low ? "Not low" : "Running low");
          lowBtn.type = "button";
          lowBtn.addEventListener("click", () => {
            const current = ensureProducts().find((p) => p.id === product.id);
            if (current) current.low = !current.low;
            saveState();
            renderProducts();
          });
          actions.appendChild(lowBtn);
        }
        const move = el("button", "link-btn", status === "shelf" ? "Move to wishlist" : "Move to shelf");
        move.type = "button";
        move.addEventListener("click", () => {
          const current = ensureProducts().find((p) => p.id === product.id);
          if (current) current.status = status === "shelf" ? "wishlist" : "shelf";
          saveState();
          renderProducts();
        });
        const del = el("button", "link-btn", "Delete");
        del.type = "button";
        del.addEventListener("click", () => {
          state.products = ensureProducts().filter((p) => p.id !== product.id);
          saveState();
          renderProducts();
        });
        actions.appendChild(move);
        actions.appendChild(del);
        row.appendChild(actions);
        list.appendChild(row);
      });
      card.appendChild(list);
    });
  }
  body.appendChild(card);
}

/* ---------- Saved salons & stylists (V5) ---------- */
/* Only places the user adds themselves — Crowna does not invent listings. */

const SALON_SPECIALTIES = ["All styles", "Braids", "Natural", "Locs", "Protective"];

function ensureSalons() {
  if (!Array.isArray(state.salons)) state.salons = [];
  state.salons = state.salons.filter((s) => s && typeof s.name === "string" && s.name.trim());
  state.salons.forEach((s) => {
    if (!SALON_SPECIALTIES.includes(s.specialty)) s.specialty = "All styles";
    if (typeof s.area !== "string") s.area = "";
    if (typeof s.note !== "string") s.note = "";
    if (typeof s.appointmentDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s.appointmentDate)) s.appointmentDate = "";
    if (typeof s.appointmentNote !== "string") s.appointmentNote = "";
    if (s.favourite !== true) s.favourite = false;
    if (!s.id) s.id = "s" + Math.random().toString(36).slice(2, 9);
  });
  return state.salons;
}

function appointmentLabel(salon) {
  if (!salon.appointmentDate) return "";
  const parts = salon.appointmentDate.split("-").map(Number);
  const when = new Date(parts[0], parts[1] - 1, parts[2]);
  if (Number.isNaN(when.getTime())) return "";
  const today = new Date();
  const days = Math.round((when - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  const dateText = when.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  const relative = days === 0 ? "today" : days === 1 ? "tomorrow" : days > 1 ? "in " + days + " days" : Math.abs(days) + (Math.abs(days) === 1 ? " day ago" : " days ago");
  return "Appointment " + dateText + " (" + relative + ")";
}

function renderSalons() {
  const body = $("salons-body");
  if (!body) return;
  body.innerHTML = "";
  const salons = ensureSalons().slice().sort((a, b) =>
    Number(b.favourite) - Number(a.favourite) ||
    (a.appointmentDate || "9999-12-31").localeCompare(b.appointmentDate || "9999-12-31"));
  const card = el("div", "products-card");
  card.appendChild(el("p", "slot-type", "Salons & stylists"));
  card.appendChild(el("h3", null, "My saved salons"));
  card.appendChild(el("p", "products-sub", "Save salons and stylists you trust, with where they are, what they do best, and your next appointment. Saved in this browser."));

  const form = el("form", "product-form");
  const nameLabel = el("label", null, "Salon or stylist name");
  const nameInput = document.createElement("input");
  nameInput.required = true;
  nameInput.placeholder = "e.g. Salon name or stylist you go to";
  nameInput.maxLength = 80;
  nameLabel.appendChild(nameInput);
  const areaLabel = el("label", null, "Area (optional)");
  const areaInput = document.createElement("input");
  areaInput.placeholder = "e.g. Neighbourhood or street";
  areaInput.maxLength = 80;
  areaLabel.appendChild(areaInput);
  const specLabel = el("label", null, "Best for");
  const specSelect = document.createElement("select");
  SALON_SPECIALTIES.forEach((spec) => {
    const opt = document.createElement("option");
    opt.value = spec;
    opt.textContent = spec;
    specSelect.appendChild(opt);
  });
  specLabel.appendChild(specSelect);
  const noteLabel = el("label", null, "Note (optional)");
  const noteInput = document.createElement("input");
  noteInput.placeholder = "e.g. Book a few days ahead; gentle on edges";
  noteInput.maxLength = 120;
  noteLabel.appendChild(noteInput);
  const apptLabel = el("label", null, "Next appointment (optional)");
  const apptInput = document.createElement("input");
  apptInput.type = "date";
  apptLabel.appendChild(apptInput);
  const apptNoteLabel = el("label", null, "Appointment note (optional)");
  const apptNoteInput = document.createElement("input");
  apptNoteInput.placeholder = "e.g. Knotless braids, medium length";
  apptNoteInput.maxLength = 120;
  apptNoteLabel.appendChild(apptNoteInput);
  const error = el("p", "form-error");
  const submit = el("button", "btn btn-primary btn-small", "Save salon");
  submit.type = "submit";
  form.appendChild(nameLabel);
  form.appendChild(areaLabel);
  form.appendChild(specLabel);
  form.appendChild(noteLabel);
  form.appendChild(apptLabel);
  form.appendChild(apptNoteLabel);
  form.appendChild(error);
  form.appendChild(submit);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const area = areaInput.value.trim();
    const dupe = ensureSalons().some((s) => s.name.toLowerCase() === name.toLowerCase() && s.area.toLowerCase() === area.toLowerCase());
    if (dupe) { error.textContent = "That salon is already saved."; return; }
    ensureSalons().unshift({
      id: "s" + Date.now() + Math.random().toString(36).slice(2, 7),
      name,
      area,
      specialty: specSelect.value,
      note: noteInput.value.trim(),
      appointmentDate: apptInput.value,
      appointmentNote: apptNoteInput.value.trim(),
      favourite: false,
      addedAt: new Date().toISOString()
    });
    saveState();
    renderSalons();
  });
  card.appendChild(form);

  if (!salons.length) {
    card.appendChild(el("p", "empty-note", "No saved salons yet. Add a salon or stylist you already trust so they are easy to find when your next style is due."));
  } else {
    card.appendChild(el("h4", "product-group-title", "Saved (" + salons.length + ")"));
    const list = el("div", "product-list");
    salons.forEach((salon) => {
      const row = el("div", "product-row");
      const main = el("div", "product-main");
      const nameRow = el("div", "product-name-row");
      nameRow.appendChild(el("strong", null, salon.name));
      nameRow.appendChild(el("span", "pill", salon.specialty));
      if (salon.favourite) nameRow.appendChild(el("span", "pill pill-gold", "Favourite"));
      main.appendChild(nameRow);
      if (salon.area) main.appendChild(el("p", "product-note", salon.area));
      if (salon.note) main.appendChild(el("p", "product-note", salon.note));
      const apptText = appointmentLabel(salon);
      if (apptText) main.appendChild(el("p", "product-note", apptText + (salon.appointmentNote ? " — " + salon.appointmentNote : "")));
      else if (salon.appointmentNote) main.appendChild(el("p", "product-note", "Appointment note: " + salon.appointmentNote));
      row.appendChild(main);
      const actions = el("div", "product-actions");
      const fav = el("button", "link-btn", salon.favourite ? "Unfavourite" : "Favourite");
      fav.type = "button";
      fav.addEventListener("click", () => {
        const current = ensureSalons().find((s) => s.id === salon.id);
        if (current) current.favourite = !current.favourite;
        saveState();
        renderSalons();
      });
      const del = el("button", "link-btn", "Delete");
      del.type = "button";
      del.addEventListener("click", () => {
        state.salons = ensureSalons().filter((s) => s.id !== salon.id);
        saveState();
        renderSalons();
      });
      actions.appendChild(fav);
      if (salon.appointmentDate || salon.appointmentNote) {
        const clearAppt = el("button", "link-btn", "Clear appointment");
        clearAppt.type = "button";
        clearAppt.addEventListener("click", () => {
          const current = ensureSalons().find((s) => s.id === salon.id);
          if (current) { current.appointmentDate = ""; current.appointmentNote = ""; }
          saveState();
          renderSalons();
        });
        actions.appendChild(clearAppt);
      }
      actions.appendChild(del);
      row.appendChild(actions);
      list.appendChild(row);
    });
    card.appendChild(list);
  }
  body.appendChild(card);
}

function dateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function renderCalendar() {
  const body = $("calendar-body");
  if (!body) return;
  body.innerHTML = "";
  if (!state.schedule.length) {
    body.appendChild(el("p", "empty-note", "Finish your profile first, then your selected styles will appear here by date."));
    return;
  }
  const firstSlot = state.schedule[0];
  const cursor = calendarCursor ? new Date(calendarCursor) : dateOnly(new Date(firstSlot.startDate));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthStart = new Date(year, month, 1);
  const monthEnd = new Date(year, month + 1, 0);
  const controls = el("div", "calendar-controls");
  const prev = el("button", "btn btn-ghost btn-small", "Previous");
  prev.type = "button";
  prev.addEventListener("click", () => { calendarCursor = new Date(year, month - 1, 1).toISOString(); renderCalendar(); });
  const title = el("h3", "calendar-title", monthStart.toLocaleDateString(undefined, { month: "long", year: "numeric" }));
  const next = el("button", "btn btn-ghost btn-small", "Next");
  next.type = "button";
  next.addEventListener("click", () => { calendarCursor = new Date(year, month + 1, 1).toISOString(); renderCalendar(); });
  controls.appendChild(prev);
  controls.appendChild(title);
  controls.appendChild(next);
  body.appendChild(controls);

  const grid = el("div", "calendar-grid");
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => grid.appendChild(el("div", "calendar-weekday", day)));
  for (let i = 0; i < monthStart.getDay(); i++) grid.appendChild(el("div", "calendar-day is-empty"));
  const today = dateOnly(new Date());
  for (let day = 1; day <= monthEnd.getDate(); day++) {
    const date = new Date(year, month, day);
    const cell = el("div", "calendar-day" + (date.getTime() === today.getTime() ? " is-today" : ""));
    cell.appendChild(el("span", "calendar-date", String(day)));
    state.schedule.forEach((slot) => {
      const start = dateOnly(new Date(slot.startDate));
      const end = dateOnly(new Date(slot.endDate));
      if (date >= start && date <= end) {
        const style = styleById(slot.styleId);
        const label = el("span", "calendar-style cal-" + slot.type.toLowerCase(), SLOT_LABELS[slot.type] + ": " + style.name);
        label.title = style.name + " · " + fmtDate(new Date(slot.startDate)) + " – " + fmtDate(new Date(slot.endDate));
        cell.appendChild(label);
      }
    });
    grid.appendChild(cell);
  }
  body.appendChild(grid);

  const agenda = el("div", "calendar-agenda");
  agenda.appendChild(el("h3", null, "Selected styles"));
  state.schedule.forEach((slot) => {
    const style = styleById(slot.styleId);
    const item = el("article", "calendar-agenda-item");
    item.appendChild(photoFigure(style, SLOT_LABELS[slot.type]));
    const main = el("div", "calendar-agenda-main");
    main.appendChild(el("p", "slot-type", SLOT_LABELS[slot.type] + (slot.status === "active" ? " · Active" : " · Planned")));
    main.appendChild(el("h4", null, style.name));
    main.appendChild(el("p", "slot-dates", fmtDate(new Date(slot.startDate)) + " – " + fmtDate(new Date(slot.endDate)) + " · " + style.durationLabel));
    const details = el("button", "link-btn", "Details & tutorial");
    details.type = "button";
    details.addEventListener("click", () => openStyleDetail(style, slot.type));
    main.appendChild(details);
    item.appendChild(main);
    agenda.appendChild(item);
  });
  body.appendChild(agenda);
}

function styleCard(style) {
  const { score, why } = matchFor(style);
  const card = el("article", "style-card");
  card.appendChild(photoFigure(style));
  card.appendChild(el("h3", null, style.name));
  card.appendChild(metaRow(style));
  card.appendChild(matchRow(score));
  card.appendChild(el("p", null, style.description));
  card.appendChild(el("p", "why", why));
  const actions = el("div", "card-actions");
  const details = el("button", "link-btn", style.hasTutorial ? "Details & tutorial" : "Details");
  details.type = "button";
  details.addEventListener("click", () => openStyleDetail(style));
  actions.appendChild(details);
  const toNext = el("button", "link-btn", "Set as Next");
  toNext.type = "button";
  toNext.addEventListener("click", () => { setSlotStyle("NEXT", style.id); switchTab("planner"); });
  actions.appendChild(toNext);
  card.appendChild(actions);
  return card;
}

/* ---------- Creator styles (V6 prototype) ---------- */
/* Local only for now: styles a user adds live in this browser until Crowna
   has a backend for real multi-user posting. */

function ensureCreatorStyles() {
  if (!Array.isArray(state.creatorStyles)) state.creatorStyles = [];
  state.creatorStyles = state.creatorStyles.filter((s) => s && typeof s.name === "string" && s.name.trim());
  state.creatorStyles.forEach((s) => {
    if (!STYLE_CATEGORIES.includes(s.category)) s.category = "Natural";
    if (typeof s.lasts !== "string") s.lasts = "";
    if (!["Low", "Medium", "High"].includes(s.maintenance)) s.maintenance = "Medium";
    if (typeof s.tips !== "string") s.tips = "";
    if (typeof s.photoUrl !== "string" || !/^https?:\/\/\S+$/i.test(s.photoUrl)) s.photoUrl = "";
    if (s.favourite !== true) s.favourite = false;
    if (!s.id) s.id = "c" + Math.random().toString(36).slice(2, 9);
  });
  return state.creatorStyles;
}

function renderCreatorStyles() {
  const body = $("creator-body");
  if (!body) return;
  body.innerHTML = "";
  const mine = ensureCreatorStyles();
  const editing = mine.find((s) => s.id === editingCreatorId) || null;
  if (editingCreatorId && !editing) editingCreatorId = null;
  const card = el("div", "products-card");
  card.appendChild(el("p", "slot-type", "Creator styles"));
  card.appendChild(el("h3", null, editing ? "Edit your style" : "Share your own style"));
  card.appendChild(el("p", "products-sub", editing
    ? "Update the details below and save. Your style stays saved only in this browser for now."
    : "Add a style you created or love wearing. For now it is saved only in this browser — public posting comes when Crowna has accounts in the cloud."));

  const form = el("form", "product-form");
  const nameLabel = el("label", null, "Style name");
  const nameInput = document.createElement("input");
  nameInput.required = true;
  nameInput.placeholder = "e.g. My signature twist updo";
  nameInput.maxLength = 80;
  nameLabel.appendChild(nameInput);
  const catLabel = el("label", null, "Category");
  const catSelect = document.createElement("select");
  STYLE_CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    catSelect.appendChild(opt);
  });
  catLabel.appendChild(catSelect);
  const lastsLabel = el("label", null, "How long it lasts (optional)");
  const lastsInput = document.createElement("input");
  lastsInput.placeholder = "e.g. 2–3 weeks";
  lastsInput.maxLength = 40;
  lastsLabel.appendChild(lastsInput);
  const maintLabel = el("label", null, "Maintenance");
  const maintSelect = document.createElement("select");
  ["Low", "Medium", "High"].forEach((level) => {
    const opt = document.createElement("option");
    opt.value = level;
    opt.textContent = level;
    maintSelect.appendChild(opt);
  });
  maintSelect.value = "Medium";
  maintLabel.appendChild(maintSelect);
  const tipsLabel = el("label", null, "Your tips (optional)");
  const tipsInput = document.createElement("input");
  tipsInput.placeholder = "e.g. Refresh edges every morning; wrap at night";
  tipsInput.maxLength = 160;
  tipsLabel.appendChild(tipsInput);
  const photoLabel = el("label", null, "Photo link (optional)");
  const photoInput = document.createElement("input");
  photoInput.type = "url";
  photoInput.placeholder = "https://… link to a photo of the style";
  photoInput.maxLength = 500;
  photoLabel.appendChild(photoInput);
  if (editing) {
    nameInput.value = editing.name;
    catSelect.value = editing.category;
    lastsInput.value = editing.lasts;
    maintSelect.value = editing.maintenance;
    tipsInput.value = editing.tips;
    photoInput.value = editing.photoUrl || "";
  }
  const error = el("p", "form-error");
  const submit = el("button", "btn btn-primary btn-small", editing ? "Save changes" : "Add my style");
  submit.type = "submit";
  form.appendChild(nameLabel);
  form.appendChild(catLabel);
  form.appendChild(lastsLabel);
  form.appendChild(maintLabel);
  form.appendChild(tipsLabel);
  form.appendChild(photoLabel);
  form.appendChild(error);
  form.appendChild(submit);
  if (editing) {
    const cancel = el("button", "btn btn-ghost btn-small", "Cancel editing");
    cancel.type = "button";
    cancel.addEventListener("click", () => {
      editingCreatorId = null;
      renderCreatorStyles();
    });
    form.appendChild(cancel);
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const dupe = ensureCreatorStyles().some((s) => s.id !== editingCreatorId && s.name.toLowerCase() === name.toLowerCase());
    if (dupe) { error.textContent = "You already added a style with that name."; return; }
    const photoUrl = photoInput.value.trim();
    if (photoUrl && !/^https?:\/\/\S+$/i.test(photoUrl)) { error.textContent = "Photo link must start with http:// or https://"; return; }
    if (editing) {
      editing.name = name;
      editing.category = catSelect.value;
      editing.lasts = lastsInput.value.trim();
      editing.maintenance = maintSelect.value;
      editing.tips = tipsInput.value.trim();
      editing.photoUrl = photoUrl;
      editing.updatedAt = new Date().toISOString();
      editingCreatorId = null;
    } else {
      ensureCreatorStyles().unshift({
        id: "c" + Date.now() + Math.random().toString(36).slice(2, 7),
        name,
        category: catSelect.value,
        lasts: lastsInput.value.trim(),
        maintenance: maintSelect.value,
        tips: tipsInput.value.trim(),
        photoUrl,
        favourite: false,
        addedAt: new Date().toISOString()
      });
    }
    saveState();
    renderCreatorStyles();
  });
  card.appendChild(form);

  if (!mine.length) {
    card.appendChild(el("p", "empty-note", "No styles of your own yet. Add your first one above."));
  } else {
    const listTitle = el("h4", "product-group-title", "Your styles (" + mine.length + ")");
    card.appendChild(listTitle);
    const search = document.createElement("input");
    search.type = "search";
    search.className = "creator-search";
    search.placeholder = "Search your styles…";
    search.setAttribute("aria-label", "Search your creator styles");
    card.appendChild(search);
    // Category chips for the categories you actually have styles in.
    const presentCategories = STYLE_CATEGORIES.filter((cat) => mine.some((s) => s.category === cat));
    if (creatorFilter !== "all" && !presentCategories.includes(creatorFilter)) creatorFilter = "all";
    const filterRow = el("div", "creator-filters");
    filterRow.setAttribute("role", "group");
    filterRow.setAttribute("aria-label", "Filter your styles by category");
    ["all"].concat(presentCategories).forEach((cat) => {
      const count = cat === "all" ? mine.length : mine.filter((s) => s.category === cat).length;
      const chip = el("button", "creator-chip" + (creatorFilter === cat ? " is-active" : ""), (cat === "all" ? "All" : cat) + " (" + count + ")");
      chip.type = "button";
      chip.dataset.category = cat;
      chip.setAttribute("aria-pressed", creatorFilter === cat ? "true" : "false");
      filterRow.appendChild(chip);
    });
    card.appendChild(filterRow);
    const favToggle = el("button", "creator-chip creator-fav-toggle" + (creatorFavouritesOnly ? " is-active" : ""), "Favourites only");
    favToggle.type = "button";
    favToggle.setAttribute("aria-pressed", creatorFavouritesOnly ? "true" : "false");
    card.appendChild(favToggle);
    const neverWornToggle = el("button", "creator-chip creator-never-worn-toggle" + (creatorNeverWornOnly ? " is-active" : ""), "Never worn");
    neverWornToggle.type = "button";
    neverWornToggle.setAttribute("aria-pressed", creatorNeverWornOnly ? "true" : "false");
    card.appendChild(neverWornToggle);
    const lowMaintenanceToggle = el("button", "creator-chip creator-low-maintenance-toggle" + (creatorLowMaintenanceOnly ? " is-active" : ""), "Low maintenance only");
    lowMaintenanceToggle.type = "button";
    lowMaintenanceToggle.setAttribute("aria-pressed", creatorLowMaintenanceOnly ? "true" : "false");
    card.appendChild(lowMaintenanceToggle);
    const withPhotoToggle = el("button", "creator-chip creator-with-photo-toggle" + (creatorWithPhotoOnly ? " is-active" : ""), "With photo only");
    withPhotoToggle.type = "button";
    withPhotoToggle.setAttribute("aria-pressed", creatorWithPhotoOnly ? "true" : "false");
    card.appendChild(withPhotoToggle);
    const clearFilters = el("button", "creator-chip creator-clear", "Clear filters");
    clearFilters.type = "button";
    clearFilters.hidden = true;
    card.appendChild(clearFilters);
    const sortLabel = el("label", "creator-sort-row", "Sort your styles");
    const sortSelect = document.createElement("select");
    sortSelect.className = "creator-sort";
    sortSelect.setAttribute("aria-label", "Sort your creator styles");
    [["favourites", "Favourites first"], ["newest", "Newest first"], ["name", "Name A–Z"], ["maintenance", "Easiest upkeep first"], ["worn", "Most worn first"], ["least", "Least worn first"], ["recent", "Recently worn first"], ["stale", "Not worn for longest"], ["lasting", "Longest-lasting first"], ["shortest", "Shortest-lasting first"]].forEach(([value, label]) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      sortSelect.appendChild(opt);
    });
    if (!["favourites", "newest", "name", "maintenance", "worn", "least", "recent", "stale", "lasting", "shortest"].includes(creatorSort)) creatorSort = "favourites";
    sortSelect.value = creatorSort;
    sortSelect.addEventListener("change", () => {
      creatorSort = sortSelect.value;
      renderCreatorStyles();
    });
    sortLabel.appendChild(sortSelect);
    card.appendChild(sortLabel);
    const noMatch = el("p", "empty-note", "No styles of yours match that search yet.");
    noMatch.hidden = true;
    const list = el("div", "product-list");
    // Favourites stay on top by default; other sorts are one tap away above.
    const maintenanceRank = { Low: 0, Medium: 1, High: 2 };
    const addedTime = (s) => {
      const t = Date.parse(s.addedAt || "");
      return Number.isNaN(t) ? 0 : t;
    };
    const wornCount = (s) => (Array.isArray(state.history) ? state.history : []).filter((h) => h.styleId === s.id).length;
    // Most recent History entry for a style; never-worn styles get 0 and sort last.
    const lastWornTime = (s) => (Array.isArray(state.history) ? state.history : [])
      .filter((h) => h.styleId === s.id)
      .reduce((latest, h) => {
        const t = Date.parse(h.endDate || h.startDate || "");
        return Number.isNaN(t) ? latest : Math.max(latest, t);
      }, 0);
    // Estimate wear time in days from free text like "2-3 weeks" (uses the
    // upper end); styles with no duration sort last under "lasting".
    const lastsDays = (s) => {
      const text = (s.lasts || "").toLowerCase();
      const nums = text.match(/\d+(?:\.\d+)?/g);
      if (!nums) return -1;
      const value = Math.max(...nums.map(Number));
      if (/month/.test(text)) return value * 30;
      if (/week/.test(text)) return value * 7;
      return value;
    };
    mine.slice().sort((a, b) => {
      if (creatorSort === "lasting") return (lastsDays(b) - lastsDays(a)) || a.name.localeCompare(b.name);
      // Quick-change helper: shortest wear first; no-duration styles (-1) stay last.
      if (creatorSort === "shortest") {
        const da = lastsDays(a), db = lastsDays(b);
        if (da < 0 || db < 0) return (da < 0) - (db < 0) || a.name.localeCompare(b.name);
        return (da - db) || a.name.localeCompare(b.name);
      }
      if (creatorSort === "recent") return (lastWornTime(b) - lastWornTime(a)) || a.name.localeCompare(b.name);
      // Rotation helper: never-worn styles (0) first, then longest since last worn.
      if (creatorSort === "stale") return (lastWornTime(a) - lastWornTime(b)) || a.name.localeCompare(b.name);
      if (creatorSort === "worn") return (wornCount(b) - wornCount(a)) || a.name.localeCompare(b.name);
      // Rotation helper: styles worn fewest times first, to surface neglected ones.
      if (creatorSort === "least") return (wornCount(a) - wornCount(b)) || a.name.localeCompare(b.name);
      if (creatorSort === "name") return a.name.localeCompare(b.name);
      if (creatorSort === "newest") return addedTime(b) - addedTime(a);
      if (creatorSort === "maintenance") {
        return (maintenanceRank[a.maintenance] - maintenanceRank[b.maintenance])
          || (Number(b.favourite) - Number(a.favourite));
      }
      return Number(b.favourite) - Number(a.favourite);
    }).forEach((style) => {
      const row = el("div", "product-row");
      row.dataset.search = [style.name, style.category, style.maintenance, style.tips].join(" ").toLowerCase();
      row.dataset.category = style.category;
      row.dataset.favourite = style.favourite ? "true" : "false";
      row.dataset.maintenance = style.maintenance;
      row.dataset.photo = style.photoUrl ? "true" : "false";
      row.dataset.worn = (Array.isArray(state.history) ? state.history : []).some((h) => h.styleId === style.id) ? "true" : "false";
      if (style.photoUrl) {
        const thumb = document.createElement("img");
        thumb.className = "creator-thumb";
        thumb.src = style.photoUrl;
        thumb.alt = style.name;
        thumb.loading = "lazy";
        thumb.addEventListener("error", () => thumb.remove());
        row.appendChild(thumb);
      }
      const main = el("div", "product-main");
      const nameRow = el("div", "product-name-row");
      nameRow.appendChild(el("strong", null, style.name));
      nameRow.appendChild(el("span", "pill", style.category));
      nameRow.appendChild(el("span", "pill pill-gold", "Yours"));
      if (style.favourite) nameRow.appendChild(el("span", "pill pill-gold", "Favourite"));
      main.appendChild(nameRow);
      const wornEntries = (Array.isArray(state.history) ? state.history : []).filter((h) => h.styleId === style.id);
      const wornToday = wornEntries.some((h) => {
        const d = new Date(h.endDate || h.startDate || "");
        const now = new Date();
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
      });
      const lastWorn = lastWornTime(style);
      const meta = [style.lasts ? "Lasts " + style.lasts : "", style.maintenance + " maintenance",
        wornEntries.length ? "Worn " + wornEntries.length + (wornEntries.length === 1 ? " time" : " times") : "Not worn yet",
        lastWorn ? "Last worn " + fmtDate(new Date(lastWorn)) : ""].filter(Boolean).join(" · ");
      main.appendChild(el("p", "product-note", meta));
      if (style.tips) main.appendChild(el("p", "product-note", style.tips));
      row.appendChild(main);
      const actions = el("div", "product-actions");
      const fav = el("button", "link-btn", style.favourite ? "Unfavourite" : "Favourite");
      fav.type = "button";
      fav.setAttribute("aria-pressed", style.favourite ? "true" : "false");
      fav.addEventListener("click", () => {
        const current = ensureCreatorStyles().find((s) => s.id === style.id);
        if (current) current.favourite = !current.favourite;
        saveState();
        renderCreatorStyles();
      });
      actions.appendChild(fav);
      const wore = el("button", "link-btn", wornToday ? "Wore it today ✓" : "Wore it");
      wore.type = "button";
      wore.disabled = wornToday;
      wore.setAttribute("aria-label", wornToday ? style.name + " already logged in your history today" : "Log " + style.name + " in your style history");
      wore.addEventListener("click", () => {
        if (!Array.isArray(state.history)) state.history = [];
        const now = new Date().toISOString();
        state.history.unshift({
          styleId: style.id,
          styleName: style.name,
          category: style.category,
          startDate: now,
          endDate: now,
          rating: null,
          photoUrl: style.photoUrl || ""
        });
        saveState();
        renderCreatorStyles();
        renderHistory();
      });
      actions.appendChild(wore);
      const share = el("button", "link-btn", "Share");
      share.type = "button";
      share.setAttribute("aria-label", "Copy details for " + style.name + " to share");
      share.addEventListener("click", async () => {
        const lines = [
          "👑 " + style.name + " (" + style.category + ")",
          [style.lasts ? "Lasts " + style.lasts : "", style.maintenance + " maintenance"].filter(Boolean).join(" · "),
          style.tips ? "Tips: " + style.tips : "",
          style.photoUrl ? "Photo: " + style.photoUrl : "",
          "— shared from Crowna"
        ].filter(Boolean);
        const text = lines.join("\n");
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            copied = true;
          }
        } catch (err) { copied = false; }
        if (!copied) {
          // Fallback for browsers without the async clipboard API.
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          try { copied = document.execCommand("copy"); } catch (err) { copied = false; }
          area.remove();
        }
        share.textContent = copied ? "Copied!" : "Copy failed";
        window.setTimeout(() => { share.textContent = "Share"; }, 2000);
      });
      actions.appendChild(share);
      const duplicate = el("button", "link-btn", "Duplicate");
      duplicate.type = "button";
      duplicate.setAttribute("aria-label", "Duplicate " + style.name);
      duplicate.addEventListener("click", () => {
        const existing = new Set(ensureCreatorStyles().map((s) => s.name.toLowerCase()));
        let copyName = "";
        for (let n = 1; !copyName; n += 1) {
          const suffix = n === 1 ? " copy" : " copy " + n;
          const candidate = style.name.slice(0, 80 - suffix.length) + suffix;
          if (!existing.has(candidate.toLowerCase())) copyName = candidate;
        }
        ensureCreatorStyles().unshift({
          id: "c" + Date.now() + Math.random().toString(36).slice(2, 7),
          name: copyName,
          category: style.category,
          lasts: style.lasts,
          maintenance: style.maintenance,
          tips: style.tips,
          photoUrl: style.photoUrl || "",
          favourite: false,
          addedAt: new Date().toISOString()
        });
        saveState();
        renderCreatorStyles();
      });
      actions.appendChild(duplicate);
      const edit = el("button", "link-btn", editingCreatorId === style.id ? "Editing…" : "Edit");
      edit.type = "button";
      edit.disabled = editingCreatorId === style.id;
      edit.addEventListener("click", () => {
        editingCreatorId = style.id;
        renderCreatorStyles();
        const freshBody = $("creator-body");
        if (freshBody) freshBody.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      actions.appendChild(edit);
      const del = el("button", "link-btn", "Delete");
      del.type = "button";
      del.setAttribute("aria-label", "Delete " + style.name);
      // Two taps to delete, so one accidental tap on a phone can't lose a style.
      let confirmDelete = false;
      let confirmTimer = null;
      del.addEventListener("click", () => {
        if (!confirmDelete) {
          confirmDelete = true;
          del.textContent = "Tap again to delete";
          del.setAttribute("aria-label", "Confirm deleting " + style.name);
          confirmTimer = window.setTimeout(() => {
            confirmDelete = false;
            del.textContent = "Delete";
            del.setAttribute("aria-label", "Delete " + style.name);
          }, 3000);
          return;
        }
        window.clearTimeout(confirmTimer);
        if (editingCreatorId === style.id) editingCreatorId = null;
        state.creatorStyles = ensureCreatorStyles().filter((s) => s.id !== style.id);
        saveState();
        renderCreatorStyles();
      });
      actions.appendChild(del);
      row.appendChild(actions);
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(noMatch);
    // Filter in place so the search box keeps focus while typing.
    // Search text and the category chip combine.
    const applyCreatorFilter = () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      list.querySelectorAll(".product-row").forEach((row) => {
        const match = (!q || row.dataset.search.includes(q))
          && (creatorFilter === "all" || row.dataset.category === creatorFilter)
          && (!creatorFavouritesOnly || row.dataset.favourite === "true")
          && (!creatorNeverWornOnly || row.dataset.worn !== "true")
          && (!creatorLowMaintenanceOnly || row.dataset.maintenance === "Low")
          && (!creatorWithPhotoOnly || row.dataset.photo === "true");
        row.hidden = !match;
        if (match) shown += 1;
      });
      noMatch.hidden = shown > 0;
      noMatch.textContent = creatorNeverWornOnly && mine.every((s) => (Array.isArray(state.history) ? state.history : []).some((h) => h.styleId === s.id))
        ? "You have worn all your styles at least once. Nice rotation!"
        : creatorWithPhotoOnly && !mine.some((s) => s.photoUrl)
        ? "No styles with a photo yet. Edit a style and add a photo link to see it here."
        : creatorLowMaintenanceOnly && !mine.some((s) => s.maintenance === "Low")
        ? "No low-maintenance styles of yours yet. Edit a style and set its maintenance to Low to see it here."
        : creatorFavouritesOnly && !mine.some((s) => s.favourite)
        ? "No favourite styles yet. Tap Favourite on a style to pin it here."
        : creatorFilter === "all"
          ? "No styles of yours match that search yet."
          : "No " + creatorFilter + " styles of yours match yet.";
      listTitle.textContent = (q || creatorFilter !== "all" || creatorFavouritesOnly || creatorNeverWornOnly || creatorLowMaintenanceOnly || creatorWithPhotoOnly)
        ? "Your styles (" + shown + " of " + mine.length + ")"
        : "Your styles (" + mine.length + ")";
      clearFilters.hidden = !(q || creatorFilter !== "all" || creatorFavouritesOnly || creatorNeverWornOnly || creatorLowMaintenanceOnly || creatorWithPhotoOnly);
    };
    clearFilters.addEventListener("click", () => {
      search.value = "";
      creatorFilter = "all";
      creatorFavouritesOnly = false;
      creatorNeverWornOnly = false;
      creatorLowMaintenanceOnly = false;
      creatorWithPhotoOnly = false;
      withPhotoToggle.classList.remove("is-active");
      withPhotoToggle.setAttribute("aria-pressed", "false");
      lowMaintenanceToggle.classList.remove("is-active");
      lowMaintenanceToggle.setAttribute("aria-pressed", "false");
      favToggle.classList.remove("is-active");
      favToggle.setAttribute("aria-pressed", "false");
      neverWornToggle.classList.remove("is-active");
      neverWornToggle.setAttribute("aria-pressed", "false");
      filterRow.querySelectorAll(".creator-chip").forEach((c) => {
        const active = c.dataset.category === "all";
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyCreatorFilter();
      search.focus();
    });
    favToggle.addEventListener("click", () => {
      creatorFavouritesOnly = !creatorFavouritesOnly;
      favToggle.classList.toggle("is-active", creatorFavouritesOnly);
      favToggle.setAttribute("aria-pressed", creatorFavouritesOnly ? "true" : "false");
      applyCreatorFilter();
    });
    neverWornToggle.addEventListener("click", () => {
      creatorNeverWornOnly = !creatorNeverWornOnly;
      neverWornToggle.classList.toggle("is-active", creatorNeverWornOnly);
      neverWornToggle.setAttribute("aria-pressed", creatorNeverWornOnly ? "true" : "false");
      applyCreatorFilter();
    });
    lowMaintenanceToggle.addEventListener("click", () => {
      creatorLowMaintenanceOnly = !creatorLowMaintenanceOnly;
      lowMaintenanceToggle.classList.toggle("is-active", creatorLowMaintenanceOnly);
      lowMaintenanceToggle.setAttribute("aria-pressed", creatorLowMaintenanceOnly ? "true" : "false");
      applyCreatorFilter();
    });
    withPhotoToggle.addEventListener("click", () => {
      creatorWithPhotoOnly = !creatorWithPhotoOnly;
      withPhotoToggle.classList.toggle("is-active", creatorWithPhotoOnly);
      withPhotoToggle.setAttribute("aria-pressed", creatorWithPhotoOnly ? "true" : "false");
      applyCreatorFilter();
    });
    search.addEventListener("input", applyCreatorFilter);
    filterRow.querySelectorAll(".creator-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        creatorFilter = chip.dataset.category;
        filterRow.querySelectorAll(".creator-chip").forEach((c) => {
          const active = c === chip;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyCreatorFilter();
      });
    });
    applyCreatorFilter();
  }
  body.appendChild(card);
}

function renderLibrary() {
  const grid = $("library-grid");
  grid.innerHTML = "";
  const q = librarySearch.trim().toLowerCase();
  rankedStyles()
    .filter(({ style }) => libraryFilter === "all" || style.category === libraryFilter)
    .filter(({ style }) => !q || style.name.toLowerCase().includes(q) || style.description.toLowerCase().includes(q))
    .forEach(({ style }) => grid.appendChild(styleCard(style)));
  if (!grid.children.length) grid.appendChild(el("p", "empty-note", "No styles match that search yet."));
}

function selectedTryOnStyle() {
  return styleById(ensureTryOnState().selectedStyleId) || STYLES[0];
}

const STYLE_PROMPTS = {
  "knotless-braids": "long knotless box braids with clean square parts and a natural hairline",
  "fulani-braids": "Fulani braids with cornrows at the front, long braids at the back, and small beads",
  "classic-box-braids": "long classic box braids with neat square parts",
  "cornrows": "sleek feed-in cornrows braided straight back with a natural hairline",
  "boho-braids": "long boho knotless braids with loose curly strands throughout",
  "stitch-braids": "stitch cornrows with crisp horizontal lines braided straight back",
  "mini-braids": "small mini braids made with natural hair, soft and lightweight",
  "goddess-braids": "thick goddess cornrows framing the face like a crown",
  "twist-out": "defined twist-out curls with soft volume and separated curl clumps",
  "wash-and-go": "a wash-and-go with defined natural curls, volume, and bounce",
  "silk-press": "a sleek silk press with straight, shiny, bouncy hair",
  "bantu-knots": "neat Bantu knots coiled across the head",
  "afro-puff": "a high afro puff with natural curly volume at the crown",
  "flat-twist-out": "a flat twist-out with defined waves and stretched roots",
  "rod-set": "a flexi rod set with bouncy uniform curls and a salon finish",
  "tapered-cut": "a tapered natural cut with shorter sides and curly length on top",
  "styled-loc-bun": "locs gathered into a neat elegant bun",
  "starter-locs": "short starter locs with visible coils and twists",
  "faux-locs": "long faux locs with a soft textured loc look",
  "loc-petal-bun": "locs looped into a soft petal bun updo",
  "passion-twists": "long passion twists with wavy curly texture",
  "crochet-braids": "full crochet braids with soft volume and natural movement",
  "senegalese-twists": "long Senegalese twists with smooth rope-like strands",
  "wig-install": "a natural glueless wig install with a realistic hairline and soft waves"
};

function tryOnPrompt(style) {
  const settings = ensureTryOnState();
  const visual = STYLE_PROMPTS[style.id] || style.name.toLowerCase();
  const color = settings.color ? " Make the hair " + settings.color.toLowerCase() + "." : " Keep the original hair color.";
  return "Change only the hairstyle in this photo to " + visual + "." + color + " Keep the same person, face, skin tone, facial features, expression, pose, clothes, background, and lighting. Do not change anything else. Photorealistic, with a natural hairline and edges.";
}

function setTryOnStatus(message, isError) {
  const status = $("tryon-status");
  if (!status) return;
  status.textContent = message || "";
  status.classList.toggle("is-error", !!isError);
}

async function parseTryOnResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  if (!response.ok) {
    let detail = "";
    try { detail = await response.text(); } catch (e) { /* ignore */ }
    throw new Error("n8n returned " + response.status + (detail ? ": " + detail.slice(0, 180) : "."));
  }
  if (contentType.includes("application/json")) {
    const data = await response.json();
    const nested = data.data || {};
    const url = data.imageUrl || data.image_url || data.url || nested.imageUrl || nested.image_url || nested.url;
    if (url) return url;
    const base64 = data.imageBase64 || data.base64 || nested.imageBase64 || nested.base64;
    if (base64) return base64.startsWith("data:") ? base64 : "data:" + (data.mimeType || nested.mimeType || "image/png") + ";base64," + base64;
    throw new Error(data.message || nested.message || "n8n returned JSON without an image. Return imageUrl, imageBase64, or an image file.");
  }
  const blob = await response.blob();
  if (!blob.type.startsWith("image/")) throw new Error("n8n did not return an image file or image JSON.");
  return URL.createObjectURL(blob);
}

async function generateTryOn() {
  const settings = ensureTryOnState();
  const style = selectedTryOnStyle();
  const consent = $("tryon-consent");
  if (!(state.account && state.session)) { setTryOnStatus("Create an account or log in before using AI Try-On.", true); return; }
  if (!tryOnPhotoFile) { setTryOnStatus("Upload a clear photo of your face first.", true); return; }
  if (!consent || !consent.checked) { setTryOnStatus("Please confirm this is your photo and you agree to send it to your n8n workflow.", true); return; }
  let webhook;
  try { webhook = new URL((settings.webhookUrl || DEFAULT_TRYON_WEBHOOK).trim()); } catch (e) { setTryOnStatus("AI Try-On is not connected yet. Please try again later.", true); return; }
  if (webhook.protocol !== "https:") { setTryOnStatus("Use an HTTPS n8n webhook URL so the browser can send the photo safely.", true); return; }

  tryOnBusy = true;
  renderTryOn();
  setTryOnStatus("Sending your photo to n8n… this can take a little while.");
  try {
    const form = new FormData();
    form.append("photo", tryOnPhotoFile);
    form.append("styleId", style.id);
    form.append("styleName", style.name);
    form.append("category", style.category);
    form.append("referenceImageUrl", styleImage(style));
    form.append("color", settings.color || "");
    form.append("prompt", tryOnPrompt(style));
    form.append("profile", JSON.stringify({ hairType: state.profile.hairType || "", texture: state.profile.texture || "", length: state.profile.length || "", faceShape: state.profile.faceShape || "" }));
    form.append("source", "crowna-web");
    const response = await fetch(webhook.toString(), { method: "POST", body: form });
    const resultUrl = await parseTryOnResponse(response);
    if (tryOnResultUrl && tryOnResultUrl.startsWith("blob:")) URL.revokeObjectURL(tryOnResultUrl);
    tryOnResultUrl = resultUrl;
    tryOnBusy = false;
    renderTryOn();
    setTryOnStatus("Done. This is an AI preview, so check the hairline and volume before booking the style.");
  } catch (error) {
    tryOnBusy = false;
    renderTryOn();
    setTryOnStatus(error.message || "The n8n workflow could not create the preview. Check that it is active and returns an image.", true);
  }
}

function downloadN8nWorkflow() {
  const workflow = {
    name: "Crowna AI Hairstyle Try-On",
    nodes: [
      {
        parameters: { httpMethod: "POST", path: "crowna-ai-tryon", responseMode: "responseNode", options: {} },
        id: "crowna-webhook",
        name: "Crowna Webhook",
        type: "n8n-nodes-base.webhook",
        typeVersion: 2,
        position: [240, 300],
        webhookId: "crowna-ai-tryon"
      },
      {
        parameters: { content: "Free route: self-host n8n Community. Replace the HTTP Request URL with your free HairFastGAN/Hugging Face Space endpoint or your own GPU service. Keep tokens in n8n credentials, never in Crowna. Return JSON with imageUrl or imageBase64, or return the image file directly.", height: 220, width: 420 },
        id: "crowna-note",
        name: "Setup note",
        type: "n8n-nodes-base.stickyNote",
        typeVersion: 1,
        position: [240, 80]
      },
      {
        parameters: {
          method: "POST",
          url: "https://YOUR-FREE-HAIR-MODEL-ENDPOINT.example/generate",
          sendBody: true,
          contentType: "multipart-form-data",
          bodyParameters: { parameters: [
            { name: "photo", value: "={{ $binary.photo }}" },
            { name: "styleName", value: "={{ $json.body.styleName }}" },
            { name: "referenceImageUrl", value: "={{ $json.body.referenceImageUrl }}" },
            { name: "prompt", value: "={{ $json.body.prompt }}" }
          ] },
          options: { response: { response: { responseFormat: "json" } } }
        },
        id: "hair-model",
        name: "Call free hair model",
        type: "n8n-nodes-base.httpRequest",
        typeVersion: 4.2,
        position: [520, 300]
      },
      {
        parameters: {
          respondWith: "json",
          responseBody: "={{ { imageUrl: $json.imageUrl || $json.image_url || $json.url || '', imageBase64: $json.imageBase64 || $json.base64 || '', message: $json.message || 'Configure the hair model endpoint to return imageUrl or imageBase64.' } }}",
          options: { responseHeaders: { entries: [{ name: "Access-Control-Allow-Origin", value: "https://mahedere.github.io" }] } }
        },
        id: "crowna-respond",
        name: "Respond to Crowna",
        type: "n8n-nodes-base.respondToWebhook",
        typeVersion: 1.4,
        position: [800, 300]
      }
    ],
    connections: {
      "Crowna Webhook": { main: [[{ node: "Call free hair model", type: "main", index: 0 }]] },
      "Call free hair model": { main: [[{ node: "Respond to Crowna", type: "main", index: 0 }]] }
    },
    settings: { executionOrder: "v1" },
    staticData: null,
    pinData: {}
  };
  const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "crowna-ai-tryon-n8n-workflow.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function renderTryOn() {
  const body = $("tryon-body");
  if (!body) return;
  body.innerHTML = "";
  const card = el("div", "account-card tryon-card");
  card.appendChild(el("h3", null, "Under construction"));
  card.appendChild(el("p", null, "AI Try-On is paused for now. We will make it available after it is ready."));
  body.appendChild(card);
}

function renderTutorials() {
  const grid = $("tutorial-grid");
  grid.innerHTML = "";
  STYLES.filter((s) => s.hasTutorial).forEach((style) => {
    const card = el("article", "style-card");
    card.appendChild(photoFigure(style, "Tutorial"));
    card.appendChild(el("h3", null, style.name));
    card.appendChild(metaRow(style));
    card.appendChild(el("p", null, "Time: " + style.tutorial.time + " · Difficulty: " + style.tutorial.difficulty));
    card.appendChild(el("p", null, style.description));
    const actions = el("div", "card-actions");
    const view = el("button", "btn btn-primary btn-small", "View steps");
    view.type = "button";
    view.addEventListener("click", () => openStyleDetail(style));
    actions.appendChild(view);
    card.appendChild(actions);
    grid.appendChild(card);
  });
}

function renderHistory() {
  const list = $("history-list");
  list.innerHTML = "";
  $("history-empty").hidden = state.history.length > 0;
  state.history.forEach((entry, index) => {
    const item = el("div", "history-item");
    const pastStyle = styleById(entry.styleId);
    const historyPhoto = pastStyle ? styleImage(pastStyle)
      : (typeof entry.photoUrl === "string" && /^https?:\/\/\S+$/i.test(entry.photoUrl) ? entry.photoUrl : "");
    if (historyPhoto) {
      const thumb = document.createElement("img");
      thumb.className = "history-thumb";
      thumb.src = historyPhoto;
      thumb.alt = entry.styleName + " hairstyle photo";
      thumb.loading = "lazy";
      thumb.addEventListener("error", () => thumb.remove());
      item.appendChild(thumb);
    }
    item.appendChild(el("h3", null, entry.styleName));
    item.appendChild(el("time", null, entry.category + " · " + fmtDate(new Date(entry.startDate)) + " – " + fmtDate(new Date(entry.endDate))));
    const row = el("div", "rating-row");
    [["loved", "Loved it"], ["okay", "It was okay"], ["not-again", "Not again"]].forEach(([value, label]) => {
      const btn = el("button", "link-btn", (entry.rating === value ? "✓ " : "") + label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.history[index].rating = value;
        saveState();
        renderHistory();
        renderPlanner();
        renderLibrary();
      });
      row.appendChild(btn);
    });
    item.appendChild(row);
    list.appendChild(item);
  });
}

function renderAccount() {
  const body = $("account-body");
  body.innerHTML = "";
  const accountCard = el("div", "account-card");
  accountCard.appendChild(el("h3", null, "Account"));
  if (state.account && state.session) {
    const dl = document.createElement("dl");
    [["Name", state.account.name], ["Email", state.account.email], ["Storage", "This browser (local account)"]].forEach(([k, v]) => {
      dl.appendChild(el("dt", null, k));
      dl.appendChild(el("dd", null, v));
    });
    accountCard.appendChild(dl);
    const logout = el("button", "btn btn-ghost btn-small", "Log out");
    logout.type = "button";
    logout.style.marginTop = "14px";
    logout.addEventListener("click", () => { state.session = false; saveState(); onboardingStep = -1; renderOnboarding(); });
    accountCard.appendChild(logout);
  } else {
    accountCard.appendChild(el("p", null, "You are using Crowna without an account. Your plan is still saved in this browser."));
    const signup = el("button", "btn btn-primary btn-small", "Create account");
    signup.type = "button";
    signup.addEventListener("click", () => { onboardingStep = QUESTIONS.length; renderOnboarding(); });
    accountCard.appendChild(signup);
  }
  body.appendChild(accountCard);

  const profileCard = el("div", "account-card");
  profileCard.appendChild(el("h3", null, "Hair profile"));
  const dl = document.createElement("dl");
  QUESTIONS.forEach((q) => {
    const opt = q.options.find((o) => o.value === state.profile[q.id]);
    dl.appendChild(el("dt", null, q.title.replace("What is your ", "").replace("How long is your hair?", "Hair length").replace("Do you know your hair porosity?", "Porosity")));
    dl.appendChild(el("dd", null, opt ? opt.label : "Not answered"));
  });
  profileCard.appendChild(dl);
  const retake = el("button", "btn btn-ghost btn-small", "Retake quiz");
  retake.type = "button";
  retake.style.marginTop = "14px";
  retake.addEventListener("click", startRetake);
  profileCard.appendChild(retake);
  body.appendChild(profileCard);

  const prefs = ensurePreferences();
  const prefCard = el("div", "account-card");
  prefCard.appendChild(el("h3", null, "Match preferences"));
  prefCard.appendChild(el("p", null, "Tell Crowna what to show more or less of. Scores update right away; your current picks stay until you swap them."));
  const addPrefGroup = (title, key, otherKey) => {
    prefCard.appendChild(el("h4", "pref-title", title));
    const row = el("div", "pref-row");
    STYLE_CATEGORIES.forEach((category) => {
      const active = prefs[key].includes(category);
      const btn = el("button", "chip" + (active ? " is-active" : ""), (active ? "✓ " : "") + category);
      btn.type = "button";
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.addEventListener("click", () => {
        const current = ensurePreferences();
        if (current[key].includes(category)) {
          current[key] = current[key].filter((c) => c !== category);
        } else {
          current[key].push(category);
          current[otherKey] = current[otherKey].filter((c) => c !== category);
        }
        saveState();
        renderAccount();
        renderPlanner();
        renderLibrary();
      });
      row.appendChild(btn);
    });
    prefCard.appendChild(row);
  };
  addPrefGroup("Show me more", "moreCategories", "lessCategories");
  addPrefGroup("Show me less", "lessCategories", "moreCategories");
  const hideBtn = el("button", "btn btn-ghost btn-small", (prefs.hideNotAgain ? "✓ " : "") + "Hide “not again” styles from my 10 options");
  hideBtn.type = "button";
  hideBtn.setAttribute("aria-pressed", prefs.hideNotAgain ? "true" : "false");
  hideBtn.addEventListener("click", () => {
    const current = ensurePreferences();
    current.hideNotAgain = !current.hideNotAgain;
    saveState();
    renderAccount();
    renderPlanner();
    renderLibrary();
  });
  prefCard.appendChild(hideBtn);
  prefCard.appendChild(el("p", "pref-note", "Hidden styles still appear in the Library, so you can change their rating in History if you change your mind."));
  if (prefs.moreCategories.length || prefs.lessCategories.length || prefs.hideNotAgain) {
    const clear = el("button", "link-btn", "Clear preferences");
    clear.type = "button";
    clear.addEventListener("click", () => {
      state.preferences = { moreCategories: [], lessCategories: [], hideNotAgain: false };
      saveState();
      renderAccount();
      renderPlanner();
      renderLibrary();
    });
    const clearRow = el("div", "pref-row");
    clearRow.appendChild(clear);
    prefCard.appendChild(clearRow);
  }
  body.appendChild(prefCard);

  const danger = el("div", "account-card");
  danger.appendChild(el("h3", null, "Reset Crowna"));
  danger.appendChild(el("p", null, "Clear your account, profile, plan, history, care logs, product shelf, saved salons, and your own styles from this browser and start over."));
  const reset = el("button", "btn btn-ghost btn-small", "Clear all local data");
  reset.type = "button";
  reset.addEventListener("click", () => {
    state = { account: null, session: false, profile: {}, schedule: [], history: [], preferences: { moreCategories: [], lessCategories: [], hideNotAgain: false }, care: { logs: [], checks: {} }, products: [], salons: [], creatorStyles: [] };
    editingCreatorId = null;
    saveState();
    onboardingStep = -1;
    renderOnboarding();
  });
  danger.appendChild(reset);
  body.appendChild(danger);
}

function startRetake() {
  onboardingStep = 0;
  renderOnboarding();
}

function renderMain() {
  $("view-onboarding").hidden = true;
  $("view-main").hidden = false;
  $("main-nav").hidden = false;
  $("top-actions").hidden = false;
  const name = state.account && state.session ? state.account.name.split(" ")[0] : null;
  $("greeting").textContent = name ? name + ", your hairstyle plan" : "Your hairstyle plan";
  $("profile-line").textContent = profileLine();
  renderPlanner();
  renderCalendar();
  renderLibrary();
  renderCreatorStyles();
  renderTryOn();
  renderTutorials();
  renderHistory();
  renderAccount();
  switchTab(activeTab);
}

/* ---------- Wiring ---------- */

document.querySelectorAll(".nav-btn, .top-action").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.view));
});
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    libraryFilter = chip.dataset.filter;
    renderLibrary();
  });
});
$("library-search").addEventListener("input", (e) => { librarySearch = e.target.value; renderLibrary(); });
function syncThemeToggle() {
  $("theme-toggle").textContent = document.documentElement.dataset.theme === "dark" ? "Light" : "Dark";
}
$("theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("crowna-theme", next); } catch (e) { /* ignore */ }
  syncThemeToggle();
});
syncThemeToggle();
$("complete-current").addEventListener("click", completeCurrentStyle);
$("retake-quiz").addEventListener("click", startRetake);
$("brand-link").addEventListener("click", (e) => { e.preventDefault(); if (state.schedule.length) { renderMain(); switchTab("planner"); } });
$("modal-close").addEventListener("click", closeModal);
$("modal-backdrop").addEventListener("click", (e) => { if (e.target === $("modal-backdrop")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

if (state.schedule.length && state.profile.hairType) {
  renderMain();
} else if (state.profile.hairType && QUESTIONS.every((q) => state.profile[q.id])) {
  generateSchedule();
  saveState();
  renderMain();
} else {
  renderOnboarding();
}
