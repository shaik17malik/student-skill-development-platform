"""
Curated curriculum data for Quantitative Aptitude, Logical Reasoning, and Verbal Ability.
Each topic stores its `video_url` (plus optional start/end timestamps) so YouTube links
can be swapped for animated videos at any time without code changes.
"""

CATEGORIES = [
    {
        "name": "Quantitative Aptitude",
        "slug": "quantitative-aptitude",
        "description": "Percentages, profit & loss, ratio & proportion, time & work, and probability.",
        "icon": "Calculator",
    },
    {
        "name": "Logical Reasoning",
        "slug": "logical-reasoning",
        "description": "Blood relations, coding & decoding, direction sense, seating arrangement, and syllogisms.",
        "icon": "Brain",
    },
    {
        "name": "Verbal Ability",
        "slug": "verbal-ability",
        "description": "Reading comprehension, synonyms & antonyms, para jumbles, subject-verb agreement, and paragraph completion.",
        "icon": "BookOpen",
    },
]

# ---------------------------------------------------------------------------
# 15 Topics (5 per module) with verified embeddable YouTube video links
# ---------------------------------------------------------------------------
MODULE_SPECS = [
    {
        "category_slug": "quantitative-aptitude",
        "title": "Quantitative Aptitude",
        "slug": "quantitative-aptitude-module",
        "description": "Video-guided Quantitative Aptitude topics covering Percentages, Profit & Loss, Ratio & Proportion, Time & Work, and Probability.",
        "difficulty": "Intermediate",
        "estimated_minutes": 276,
        "points_reward": 100,
        "learning_objectives": [
            "Apply fraction-to-percentage shortcuts and successive change formulas.",
            "Solve Profit & Loss, Ratio & Proportion, and Time & Work problems using ratio/LCM methods.",
            "Compute event probabilities accurately for coins, dice, cards, and combinations.",
        ],
        "lessons": [
            {
                "id": "qa-percentages",
                "title": "Percentages",
                "estimated_minutes": 52,
                "video_url": "https://www.youtube.com/watch?v=RWdNhJWwzSs",
                "video_verified": True,
                "content": (
                    "### Percentages — Concepts & Shortcuts\n\n"
                    "- **Fraction Equivalents:** Memorize key conversions such as `1/2 = 50%`, `1/3 = 33.33%`, `1/4 = 25%`, `1/5 = 20%`, `1/6 = 16.67%`, `1/8 = 12.5%`, and `1/12 = 8.33%`.\n"
                    "- **Percentage Change:** `((New - Original) / Original) × 100`.\n"
                    "- **Successive Change Formula:** Two successive changes of `a%` and `b%` yield a net change of `a + b + (a × b) / 100`%.\n"
                    "- **Price–Consumption Tradeoff:** If price rises by `x%`, consumption must drop by `(x / (100 + x)) × 100%` to keep expenditure constant."
                ),
                "examples": [
                    "If price increases by 25%, reduce consumption by (25 / 125) × 100 = 20% to keep expenditure unchanged.",
                    "A salary increases by 20% and then decreases by 10%: Net = +20 - 10 + (20 × -10)/100 = +8%.",
                ],
                "practical_exercises": [
                    "Compute 12.5% of 480 and 16.67% of 360 using fraction equivalents.",
                    "Find the net percentage change after a 10% increase followed by a 10% decrease.",
                ],
                "knowledge_checks": [
                    {
                        "question": "If the price of sugar increases by 25%, by what percent must a household reduce consumption to keep expenditure the same?",
                        "options": ["25%", "20%", "15%", "30%"],
                        "correct_index": 1,
                        "explanation": "Reduction % = (25 / (100 + 25)) × 100 = 25/125 × 100 = 20%.",
                    }
                ],
            },
            {
                "id": "qa-profit-loss",
                "title": "Profit and Loss",
                "estimated_minutes": 54,
                "video_url": "https://www.youtube.com/watch?v=T2odvmxqi1I",
                "video_verified": True,
                "content": (
                    "### Profit and Loss — Concepts & Shortcuts\n\n"
                    "- **Profit / Loss Base:** Profit and loss percentages are always computed on Cost Price (`CP`), whereas discount is computed on Marked Price (`MP`).\n"
                    "- **Core Relations:** `SP = CP × (100 + Profit%) / 100` and `SP = MP × (100 - Discount%) / 100`.\n"
                    "- **Same SP Trap:** Selling two items at the same `SP`, one at `x%` profit and the other at `x%` loss, always results in an overall loss of `(x / 10)^2 %`.\n"
                    "- **False Weight:** `Profit % = (Error / (True Weight - Error)) × 100`."
                ),
                "examples": [
                    "Two bikes sold at ₹50,000 each, one at 10% profit and one at 10% loss: Overall loss = (10/10)^2 = 1%.",
                    "Marked Price ₹1,200 with 15% discount: SP = 1200 × 0.85 = ₹1,020.",
                ],
                "practical_exercises": [
                    "Find CP if selling an article at ₹660 yields a 10% profit.",
                    "Compute the single equivalent discount for successive discounts of 20% and 10%.",
                ],
                "knowledge_checks": [
                    {
                        "question": "A shopkeeper sells two articles at ₹990 each, gaining 10% on one and losing 10% on the other. What is the overall result?",
                        "options": ["No profit, no loss", "1% profit", "1% loss", "2% loss"],
                        "correct_index": 2,
                        "explanation": "When two articles have the same SP with equal gain% and loss% (x=10), there is always a net loss of (x/10)^2 = 1%.",
                    }
                ],
            },
            {
                "id": "qa-ratio-proportion",
                "title": "Ratio and Proportion",
                "estimated_minutes": 59,
                "video_url": "https://www.youtube.com/watch?v=jfoJBivWlnQ",
                "video_verified": True,
                "content": (
                    "### Ratio and Proportion — Concepts & Shortcuts\n\n"
                    "- **Combining Ratios:** Given `A:B` and `B:C`, equalize the middle term `B` (or use the inverted-N multiplier) to obtain `A:B:C`.\n"
                    "- **Proportion:** If `a:b :: c:d`, then product of extremes equals product of means (`a × d = b × c`).\n"
                    "- **Mean & Third Proportional:** Mean proportional of `a` and `b` is `sqrt(a × b)`. Third proportional of `a` and `b` is `b^2 / a`.\n"
                    "- **Partnerships:** Profit share ratio equals `(Capital × Duration)` for each partner."
                ),
                "examples": [
                    "If A:B = 2:3 and B:C = 4:5, then A:B:C = (2×4) : (3×4) : (3×5) = 8:12:15.",
                    "Mean proportional between 4 and 16 is sqrt(4 × 16) = 8.",
                ],
                "practical_exercises": [
                    "Combine ratios X:Y = 3:4 and Y:Z = 6:7 into X:Y:Z.",
                    "Divide ₹4,500 in the ratio 2:3:4.",
                ],
                "knowledge_checks": [
                    {
                        "question": "What is the mean proportional between 9 and 25?",
                        "options": ["15", "17", "12", "18"],
                        "correct_index": 0,
                        "explanation": "Mean proportional = sqrt(9 × 25) = sqrt(225) = 15.",
                    }
                ],
            },
            {
                "id": "qa-time-work",
                "title": "Time and Work",
                "estimated_minutes": 43,
                "video_url": "https://www.youtube.com/watch?v=KE7tQf9spPg",
                "video_verified": True,
                "content": (
                    "### Time and Work — LCM & Efficiency Methods\n\n"
                    "- **LCM Method:** Set Total Work = LCM of given days. Daily efficiency = `Total Work / Days`.\n"
                    "- **Combined Time:** `Days = Total Work / Sum of Efficiencies`.\n"
                    "- **Man-Days Formula:** `M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2`.\n"
                    "- **Pipes & Cisterns:** Inlet pipes have positive efficiency; outlet/leak pipes have negative efficiency."
                ),
                "examples": [
                    "A takes 12 days and B takes 15 days. LCM = 60 units. A's rate = 5, B's rate = 4. Together = 60 / 9 = 6.67 days.",
                ],
                "practical_exercises": [
                    "Find how many days 12 workers take to finish a job that 8 workers complete in 15 days.",
                ],
                "knowledge_checks": [
                    {
                        "question": "A can complete a job in 12 days and B in 24 days. Working together, how many days will they take?",
                        "options": ["6 days", "8 days", "9 days", "10 days"],
                        "correct_index": 1,
                        "explanation": "Total work = LCM(12, 24) = 24 units. Rates: A=2, B=1. Combined = 24 / (2+1) = 8 days.",
                    }
                ],
            },
            {
                "id": "qa-probability",
                "title": "Probability",
                "estimated_minutes": 68,
                "video_url": "https://www.youtube.com/watch?v=ximxxERGSUc",
                "video_verified": True,
                "content": (
                    "### Probability — Coins, Dice, Cards & Combinations\n\n"
                    "- **Basic Probability:** `P(E) = n(E) / n(S)`, always between `0` and `1`.\n"
                    "- **Complementary Event:** `P(not E) = 1 - P(E)` (ideal for 'at least one' problems).\n"
                    "- **Sample Spaces:** `n` fair coins -> `2^n` outcomes; 2 dice -> `36` outcomes; standard deck -> `52` cards (4 suits × 13 cards).\n"
                    "- **Using Combinations:** `nCr` selects favorable items over total `NCr` selections."
                ),
                "examples": [
                    "Probability of drawing a King from 52 cards = 4 / 52 = 1 / 13.",
                    "Probability of at least one head in 3 coin tosses = 1 - P(all tails) = 1 - 1/8 = 7/8.",
                ],
                "practical_exercises": [
                    "Find the probability of rolling a sum of 9 with two fair dice.",
                ],
                "knowledge_checks": [
                    {
                        "question": "A single card is drawn from a well-shuffled deck of 52 cards. What is the probability of drawing a red Ace?",
                        "options": ["1/13", "1/26", "1/52", "2/13"],
                        "correct_index": 1,
                        "explanation": "There are 2 red Aces (Hearts and Diamonds) out of 52 cards: 2/52 = 1/26.",
                    }
                ],
            },
        ],
    },
    {
        "category_slug": "logical-reasoning",
        "title": "Logical Reasoning",
        "slug": "logical-reasoning-module",
        "description": "Video-guided Logical Reasoning topics covering Blood Relations, Coding & Decoding, Direction Sense, Seating Arrangement, and Syllogisms.",
        "difficulty": "Intermediate",
        "estimated_minutes": 301,
        "points_reward": 100,
        "learning_objectives": [
            "Construct generational family trees to solve coded and pointing blood relation puzzles.",
            "Decode letter-shift, opposite-pair, and pattern-based coding schemes quickly.",
            "Solve direction sense, circular/linear seating arrangements, and Venn-diagram syllogisms.",
        ],
        "lessons": [
            {
                "id": "lr-blood-relations",
                "title": "Blood Relations",
                "estimated_minutes": 48,
                "video_url": "https://www.youtube.com/watch?v=naePIowstMU",
                "video_start_seconds": 3196,
                "video_end_seconds": 6050,
                "video_verified": True,
                "content": (
                    "### Blood Relations (53:16 to 1:40:50)\n\n"
                    "- **Family Tree Notation:** Use `+` for male, `-` for female, double lines (`=`) for spouse, horizontal single lines for siblings, and vertical lines for parent-child generations.\n"
                    "- **Pointing Questions:** Start decoding from the speaker (`my`) and move step-by-step outward.\n"
                    "- **Coded Relations:** Replace symbols (`A + B`, `A × B`) with exact gender and generation arrows before checking the target relation."
                ),
                "examples": [
                    "My father's only brother's wife = My paternal aunt.",
                ],
                "practical_exercises": [
                    "Draw a family tree for: P is Q's brother, R is Q's mother, S is R's father. Determine how P relates to S.",
                ],
                "knowledge_checks": [
                    {
                        "question": "Pointing to a man, Riya says, 'He is the only son of my mother's father.' How is the man related to Riya?",
                        "options": ["Father", "Maternal Uncle", "Brother", "Grandfather"],
                        "correct_index": 1,
                        "explanation": "Riya's mother's father is her maternal grandfather; his only son is Riya's maternal uncle.",
                    }
                ],
            },
            {
                "id": "lr-coding-decoding",
                "title": "Coding and Decoding",
                "estimated_minutes": 59,
                "video_url": "https://www.youtube.com/watch?v=wwN3mJ-b4FY",
                "video_verified": True,
                "content": (
                    "### Coding and Decoding — Tricks & Patterns\n\n"
                    "- **Alphabet Positions:** Use `EJOTY` (5, 10, 15, 20, 25) to recall A=1 through Z=26 instantly.\n"
                    "- **Opposite Letter Pairs:** Pairs whose positions sum to 27 (`A↔Z`, `B↔Y`, `C↔X`, `M↔N`).\n"
                    "- **Common Patterns:** Constant forward/backward shifts, alternating `+1/-1`, reverse word order, cross-pairing in halves, and direct number/symbol substitution."
                ),
                "examples": [
                    "If CAT = 24 (3 + 1 + 20), then DOG = 4 + 15 + 7 = 26.",
                ],
                "practical_exercises": [
                    "Encode 'SKILL' using a +2 shift for each letter.",
                ],
                "knowledge_checks": [
                    {
                        "question": "If 'BOOK' is coded as 'CPPL', how is 'NOTE' coded?",
                        "options": ["OPUF", "OPUE", "MPUF", "OPTF"],
                        "correct_index": 0,
                        "explanation": "Each letter shifts forward by +1: N->O, O->P, T->U, E->F => OPUF.",
                    }
                ],
            },
            {
                "id": "lr-direction-sense",
                "title": "Direction Sense",
                "estimated_minutes": 51,
                "video_url": "https://www.youtube.com/watch?v=x0WkptLF6oE",
                "video_verified": True,
                "content": (
                    "### Direction Sense Test — Grid & Shadow Rules\n\n"
                    "- **Compass Directions:** North (up), South (down), East (right), West (left), plus 45° intercardinals (NE, NW, SE, SW).\n"
                    "- **Right vs. Left Turns:** A right turn is 90° clockwise; a left turn is 90° counter-clockwise.\n"
                    "- **Shortest Distance:** Apply Pythagoras theorem `sqrt(NS^2 + EW^2)` on net vertical and horizontal displacements.\n"
                    "- **Shadows:** Morning sun is in the East (shadows fall West); evening sun is in the West (shadows fall East)."
                ),
                "examples": [
                    "Walking 8 m North and 6 m East gives shortest distance = sqrt(64 + 36) = 10 m North-East.",
                ],
                "practical_exercises": [
                    "Trace a path: 5 km North, turn right 12 km. Calculate shortest distance from start.",
                ],
                "knowledge_checks": [
                    {
                        "question": "A person walks 5 km East, then turns right and walks 12 km. What is the shortest distance from the starting point?",
                        "options": ["17 km", "13 km", "15 km", "11 km"],
                        "correct_index": 1,
                        "explanation": "Turning right from East goes South. Shortest distance = sqrt(5^2 + 12^2) = 13 km.",
                    }
                ],
            },
            {
                "id": "lr-seating-arrangement",
                "title": "Seating Arrangement",
                "estimated_minutes": 58,
                "video_url": "https://www.youtube.com/watch?v=GYe98jwCn7g",
                "video_verified": True,
                "content": (
                    "### Linear & Circular Seating Arrangements\n\n"
                    "- **Anchor With Definite Clues:** Fix positions with absolute constraints before handling relative 'or' clues.\n"
                    "- **Facing Center vs. Outside:** Facing the center makes clockwise = LEFT and counter-clockwise = RIGHT; facing outside reverses this.\n"
                    "- **Linear Rows:** Standard facing North has your own left = row left and your own right = row right; facing South reverses left and right."
                ),
                "examples": [
                    "In an 8-person circle, opposite seats are 4 places apart.",
                ],
                "practical_exercises": [
                    "Place 5 friends in a row facing North when C is in the middle and A sits at the extreme left.",
                ],
                "knowledge_checks": [
                    {
                        "question": "In a circular table facing the center, which direction represents moving to a person's immediate right?",
                        "options": ["Clockwise", "Counter-clockwise", "Diagonally opposite", "Cannot be determined"],
                        "correct_index": 1,
                        "explanation": "When facing the center of a circle, a person's right hand points counter-clockwise.",
                    }
                ],
            },
            {
                "id": "lr-syllogisms",
                "title": "Syllogisms",
                "estimated_minutes": 85,
                "video_url": "https://www.youtube.com/watch?v=knFLfSr35wU",
                "video_verified": True,
                "content": (
                    "### Syllogisms — Venn Diagrams & Rules\n\n"
                    "- **Basic Statements:** Represent `All A are B`, `Some A are B`, `No A is B`, and `Some A are not B` with minimal-overlap Venn diagrams.\n"
                    "- **Definite Conclusions:** A conclusion definitely follows ONLY if it holds true across every valid diagram.\n"
                    "- **Either-Or Complementary Pairs:** Applies when both conclusions individually fail, share the same subject/predicate, and form `Some + No` or `All + Some not`."
                ),
                "examples": [
                    "All pens are books; All books are papers -> Definitely All pens are papers and Some papers are pens.",
                ],
                "practical_exercises": [
                    "Test whether 'Some A are C' follows from 'All A are B' and 'Some B are C'.",
                ],
                "knowledge_checks": [
                    {
                        "question": "Statements: All apples are fruits. No fruit is sour. Which conclusion definitely follows?",
                        "options": ["Some apples are sour", "No apple is sour", "All fruits are apples", "Some sour things are apples"],
                        "correct_index": 1,
                        "explanation": "Since all apples lie inside fruits and no fruit is sour, no apple can be sour.",
                    }
                ],
            },
        ],
    },
    {
        "category_slug": "verbal-ability",
        "title": "Verbal Ability",
        "slug": "verbal-ability-module",
        "description": "Video-guided Verbal Ability topics covering Reading Comprehension, Synonyms & Antonyms, Para Jumbles, Subject-Verb Agreement, and Paragraph Completion.",
        "difficulty": "Intermediate",
        "estimated_minutes": 249,
        "points_reward": 100,
        "learning_objectives": [
            "Extract main ideas, tone, and valid inferences from Reading Comprehension passages.",
            "Use root words, context clues, and grammar rules for Synonyms/Antonyms and Subject-Verb Agreement.",
            "Sequence Para Jumbles using mandatory pairs and complete paragraphs logically.",
        ],
        "lessons": [
            {
                "id": "va-reading-comprehension",
                "title": "Reading Comprehension",
                "estimated_minutes": 11,
                "video_url": "https://www.youtube.com/watch?v=xrEq-1UujOo",
                "video_verified": True,
                "content": (
                    "### Reading Comprehension — Strategies & Active Reading\n\n"
                    "- **Skimming & Structure:** Read the opening/closing sentences and track each paragraph's purpose (claim, evidence, contrast, conclusion).\n"
                    "- **Main Idea vs. Detail:** Main idea summarizes the whole passage; reject options that are too narrow, too broad, or extreme (`always`, `never`).\n"
                    "- **Inference Discipline:** Base every answer strictly on textual evidence, never outside assumptions."
                ),
                "examples": [
                    "Contrast words like 'however', 'yet', and 'nonetheless' often signal the author's main argument.",
                ],
                "practical_exercises": [
                    "Read a short passage and write its central thesis and author tone in one sentence.",
                ],
                "knowledge_checks": [
                    {
                        "question": "Which type of option should usually be eliminated in Reading Comprehension inference questions?",
                        "options": [
                            "Options directly supported by passage evidence",
                            "Options using extreme qualifiers like 'always' or 'never' unsupported by the text",
                            "Options paraphrasing the author's central claim",
                            "Options reflecting the author's balanced tone",
                        ],
                        "correct_index": 1,
                        "explanation": "Extreme or absolute claims rarely hold unless explicitly stated in the passage.",
                    }
                ],
            },
            {
                "id": "va-synonyms-antonyms",
                "title": "Synonyms and Antonyms",
                "estimated_minutes": 81,
                "video_url": "https://www.youtube.com/watch?v=V9cHwkFQw-M",
                "video_verified": True,
                "content": (
                    "### Synonyms, Antonyms & Vocabulary Building\n\n"
                    "- **Root-Prefix-Suffix Method:** Break unfamiliar words using roots (`bene` = good, `mal` = bad, `luc` = light, `omni` = all).\n"
                    "- **Polarity & Part of Speech:** Match the exact part of speech (noun/verb/adjective) and positive/negative tone before selecting.\n"
                    "- **Contextual Usage:** Test the target word inside a short sentence to verify idiomatic fit."
                ),
                "examples": [
                    "Lucid = clear/intelligible (synonym: coherent; antonym: obscure).",
                ],
                "practical_exercises": [
                    "Identify one synonym and one antonym for 'Pragmatic' and 'Benevolent'.",
                ],
                "knowledge_checks": [
                    {
                        "question": "Choose the closest synonym for 'UBIQUITOUS':",
                        "options": ["Rare", "Omnipresent", "Hidden", "Temporary"],
                        "correct_index": 1,
                        "explanation": "Ubiquitous means present everywhere at the same time (omnipresent).",
                    }
                ],
            },
            {
                "id": "va-para-jumbles",
                "title": "Para Jumbles",
                "estimated_minutes": 51,
                "video_url": "https://www.youtube.com/watch?v=jq9Dpnd1cmc",
                "video_verified": True,
                "content": (
                    "### Para Jumbles — Coherent Sequencing\n\n"
                    "- **Find the Opener:** Independent topic sentences introduce a subject without starting with backward connectors (`However`, `Therefore`, `They`).\n"
                    "- **Mandatory Pairs:** Link noun-to-pronoun references (`Dr. Sen ... She`), full-form to acronym (`Machine Learning ... ML`), and chronological/cause-effect markers.\n"
                    "- **Verify Flow:** Read your ordered sequence start-to-finish to confirm smooth idea progression."
                ),
                "examples": [
                    "A sentence stating 'This phenomenon...' must come after the sentence that names the phenomenon.",
                ],
                "practical_exercises": [
                    "Identify the mandatory pair among 4 jumbled sentences using pronoun antecedents.",
                ],
                "knowledge_checks": [
                    {
                        "question": "Which clue is strongest for forming a mandatory pair in Para Jumbles?",
                        "options": [
                            "Sentences with the same word count",
                            "A noun introduced in sentence X referenced by a pronoun ('this', 'they') in sentence Y",
                            "Sentences ending with punctuation",
                            "Alphabetical order of first letters",
                        ],
                        "correct_index": 1,
                        "explanation": "Pronoun antecedents and demonstrative references ('this', 'such', 'they') lock two sentences into a direct pair.",
                    }
                ],
            },
            {
                "id": "va-subject-verb-agreement",
                "title": "Subject-Verb Agreement",
                "estimated_minutes": 33,
                "video_url": "https://www.youtube.com/watch?v=UTLNESXuKig",
                "video_verified": True,
                "content": (
                    "### Subject-Verb Agreement Rules\n\n"
                    "- **Core Rule:** Singular subjects take singular verbs; plural subjects take plural verbs.\n"
                    "- **Prepositional Phrases:** Ignore modifiers between subject and verb (`The quality of the apples IS good`).\n"
                    "- **Either/Or & Neither/Nor:** The verb agrees with the subject closest to it.\n"
                    "- **Indefinite Pronouns:** `Each`, `everyone`, `nobody`, and `neither` take singular verbs."
                ),
                "examples": [
                    "'Neither the teacher nor the students WERE present' (agrees with 'students').",
                    "'Each of the candidates HAS a badge' ('Each' is singular).",
                ],
                "practical_exercises": [
                    "Fix the verb in: 'A list of required documents are on the desk.'",
                ],
                "knowledge_checks": [
                    {
                        "question": "Select the correct verb: 'Neither the captain nor the players ___ ready for the match.'",
                        "options": ["is", "was", "were", "has been"],
                        "correct_index": 2,
                        "explanation": "With 'neither...nor', the verb agrees with the nearer noun ('players', plural -> 'were').",
                    }
                ],
            },
            {
                "id": "va-paragraph-completion",
                "title": "Paragraph Completion",
                "estimated_minutes": 73,
                "video_url": "https://www.youtube.com/watch?v=KnXgb3KE4G0",
                "video_verified": True,
                "content": (
                    "### Paragraph Completion & Summary Strategy\n\n"
                    "- **Match Scope & Tone:** The closing sentence must continue the paragraph's exact logical thread and tone without introducing a brand-new topic.\n"
                    "- **Identify Logical Direction:** Look at the penultimate sentence for continuation (`moreover`, `thus`) or contrast (`however`, `yet`).\n"
                    "- **Avoid Traps:** Eliminate options that repeat an earlier line verbatim, jump off-topic, or contradict the main point."
                ),
                "examples": [
                    "If a paragraph explains why remote teams need clear documentation, the closing line should synthesize that benefit rather than introduce unrelated hardware costs.",
                ],
                "practical_exercises": [
                    "Read a 3-sentence paragraph and write a concluding sentence that maintains the author's tone.",
                ],
                "knowledge_checks": [
                    {
                        "question": "What makes a concluding sentence ideal for Paragraph Completion?",
                        "options": [
                            "Introducing an unrelated new topic",
                            "Logically extending or synthesizing the paragraph's core idea in the same tone",
                            "Contradicting the opening sentence without transition",
                            "Repeating the first sentence word-for-word",
                        ],
                        "correct_index": 1,
                        "explanation": "A strong closing line preserves thematic unity, logical flow, and consistent tone.",
                    }
                ],
            },
        ],
    },
]

# ---------------------------------------------------------------------------
# 10 Verified MCQ Questions per Topic (150 MCQs total)
# ---------------------------------------------------------------------------
def _q(question, options, correct_index, explanation, category_slug, topic_id):
    return {
        "category_slug": category_slug,
        "topic_id": topic_id,
        "question_type": "mcq",
        "question": question,
        "options": options,
        "correct_index": correct_index,
        "score_weight": 5,
        "explanation": explanation,
    }




# Student-friendly teaching material: plain-language introductions, worked steps, and practice.
# These examples are refreshed into existing module documents on backend startup.
STUDENT_FRIENDLY_LESSONS = {
    "qa-percentages": {
        "student_intro": "A percentage means “out of 100”. You use it when comparing marks, discounts, attendance, salary changes, and exam results.",
        "examples": [
            "Example 1 — Find 25% of ₹800.\nStep 1: Change 25% into a fraction: 25/100.\nStep 2: Multiply 800 × 25/100.\nStep 3: 800 ÷ 4 = 200.\nAnswer: 25% of ₹800 is ₹200.",
            "Example 2 — A bag costs ₹500. Its price increases by 20% and then gets a 10% discount.\nStep 1: 20% of ₹500 = ₹100, so the new price is ₹600.\nStep 2: 10% of ₹600 = ₹60.\nStep 3: ₹600 − ₹60 = ₹540.\nAnswer: Final price is ₹540. The overall change is an 8% increase, not 10%.",
            "Example 3 — A student scores 36 marks out of 45.\nStep 1: Percentage = (marks scored ÷ total marks) × 100.\nStep 2: (36 ÷ 45) × 100 = 0.8 × 100.\nAnswer: The student scored 80%."
        ],
        "practical_exercises": [
            "Find 15% of ₹600. Show the fraction or multiplication you use.",
            "A laptop price changes from ₹40,000 to ₹44,000. Find the percentage increase.",
            "A student gets 42 out of 60 marks. Calculate the percentage."
        ]
    },
    "qa-profit-loss": {
        "student_intro": "Profit and loss questions compare the price you paid with the price you received. First identify the Cost Price (CP) and Selling Price (SP).",
        "examples": [
            "Example 1 — A shopkeeper buys a bag for ₹800 and sells it for ₹920.\nStep 1: CP = ₹800 and SP = ₹920.\nStep 2: Profit = SP − CP = 920 − 800 = ₹120.\nStep 3: Profit % = (Profit ÷ CP) × 100 = (120 ÷ 800) × 100.\nAnswer: Profit is ₹120, which is 15%.",
            "Example 2 — A shirt has a marked price of ₹1,500 and a discount of 20%.\nStep 1: Discount = 20% of 1,500 = ₹300.\nStep 2: Selling price = 1,500 − 300.\nAnswer: The customer pays ₹1,200.",
            "Example 3 — A bicycle bought for ₹600 is sold for ₹540.\nStep 1: Loss = CP − SP = 600 − 540 = ₹60.\nStep 2: Loss % = (60 ÷ 600) × 100.\nAnswer: Loss is ₹60, or 10%."
        ],
        "practical_exercises": [
            "An item costs ₹750 and is sold for ₹900. Find the profit and profit percentage.",
            "A book marked at ₹400 is sold at a 15% discount. Find its selling price.",
            "A phone cover bought for ₹250 is sold for ₹225. Find the loss percentage."
        ]
    },
    "qa-ratio-proportion": {
        "student_intro": "A ratio compares quantities. The order matters: a ratio of 2:3 means two parts of the first quantity for every three parts of the second.",
        "examples": [
            "Example 1 — Divide ₹1,200 between A and B in the ratio 2:3.\nStep 1: Total parts = 2 + 3 = 5.\nStep 2: One part = 1,200 ÷ 5 = ₹240.\nStep 3: A gets 2 × 240 = ₹480; B gets 3 × 240 = ₹720.\nAnswer: A gets ₹480 and B gets ₹720.",
            "Example 2 — A:B = 3:4 and B:C = 8:5. Find A:B:C.\nStep 1: Make the B values equal. Multiply 3:4 by 2 to get 6:8.\nStep 2: The second ratio is already 8:5.\nAnswer: A:B:C = 6:8:5.",
            "Example 3 — Five notebooks cost ₹150. What is the cost of eight notebooks at the same rate?\nStep 1: Cost of one notebook = 150 ÷ 5 = ₹30.\nStep 2: Cost of eight = 8 × 30.\nAnswer: Eight notebooks cost ₹240."
        ],
        "practical_exercises": [
            "Divide ₹2,000 in the ratio 3:2.",
            "If P:Q = 2:5 and Q:R = 10:7, find P:Q:R.",
            "Six pens cost ₹90. Find the cost of ten pens at the same rate."
        ]
    },
    "qa-time-work": {
        "student_intro": "Time and Work is easier when you think in “work completed per day”. A person who finishes a job sooner has a higher daily work rate.",
        "examples": [
            "Example 1 — A can finish a job in 10 days and B in 15 days. How long together?\nStep 1: Take total work as LCM(10,15) = 30 units.\nStep 2: A completes 30 ÷ 10 = 3 units per day.\nStep 3: B completes 30 ÷ 15 = 2 units per day.\nStep 4: Together they complete 3 + 2 = 5 units per day.\nAnswer: 30 ÷ 5 = 6 days.",
            "Example 2 — A finishes a job in 12 days and B in 18 days.\nStep 1: Total work = LCM(12,18) = 36 units.\nStep 2: A's rate = 36 ÷ 12 = 3 units/day; B's rate = 36 ÷ 18 = 2 units/day.\nStep 3: Combined time = 36 ÷ (3 + 2).\nAnswer: They finish in 7.2 days.",
            "Example 3 — Six workers complete a task in 12 days. How many days will nine workers need at the same rate?\nStep 1: Total work = workers × days = 6 × 12 = 72 worker-days.\nStep 2: Days for 9 workers = 72 ÷ 9.\nAnswer: Nine workers need 8 days."
        ],
        "practical_exercises": [
            "A completes a task in 8 days and B in 12 days. Find their combined time.",
            "Ten workers finish a job in 18 days. How long would 15 workers take at the same rate?",
            "A pipe fills a tank in 6 hours and a leak empties it in 12 hours. Find the time to fill the tank when both are open."
        ]
    },
    "qa-probability": {
        "student_intro": "Probability tells us how likely an event is. It is the number of outcomes we want divided by the number of equally likely outcomes possible.",
        "examples": [
            "Example 1 — What is the probability of rolling an even number on a fair die?\nStep 1: Possible results are 1, 2, 3, 4, 5, 6: six outcomes.\nStep 2: Even results are 2, 4, 6: three favourable outcomes.\nStep 3: Probability = 3/6.\nAnswer: 1/2.",
            "Example 2 — Two fair coins are tossed. What is the probability of getting exactly one head?\nStep 1: Outcomes are HH, HT, TH, TT: four equally likely outcomes.\nStep 2: Exactly one head occurs in HT and TH: two outcomes.\nStep 3: Probability = 2/4.\nAnswer: 1/2.",
            "Example 3 — A bag has 3 red, 2 blue and 1 green ball. Find the probability of selecting blue.\nStep 1: Total balls = 3 + 2 + 1 = 6.\nStep 2: Blue balls = 2.\nStep 3: Probability = 2/6.\nAnswer: 1/3."
        ],
        "practical_exercises": [
            "Find the probability of getting a number greater than 4 on a fair six-sided die.",
            "A box contains 5 red and 3 yellow cards. Find the probability of selecting a yellow card.",
            "Two coins are tossed. Find the probability of getting two tails."
        ]
    },
    "lr-blood-relations": {
        "student_intro": "Blood relation questions describe a family connection in words. Draw a small family tree and solve one relationship at a time instead of guessing.",
        "examples": [
            "Example 1 — Ravi says, “She is the daughter of my mother's only son.” Who is she to Ravi?\nStep 1: Ravi's mother's only son is Ravi (assuming Ravi is male and there is no other son).\nStep 2: The daughter of Ravi is his daughter.\nAnswer: She is Ravi's daughter.",
            "Example 2 — Meena says, “Arun is the son of my father's sister.” How is Arun related to Meena?\nStep 1: Meena's father's sister is her paternal aunt.\nStep 2: The aunt's son is Meena's cousin.\nAnswer: Arun is Meena's cousin.",
            "Example 3 — “My mother's brother” is whose relation?\nStep 1: Your mother's brother is your maternal uncle.\nStep 2: Maternal refers to your mother's side of the family.\nAnswer: Maternal uncle."
        ],
        "practical_exercises": [
            "Draw a family tree for: “A is B's mother's father.” State A's relation to B.",
            "A woman says, “The boy is the son of my only daughter.” What is the boy's relation to her?",
            "If P is Q's brother and Q is R's mother, how is P related to R?"
        ]
    },
    "lr-coding-decoding": {
        "student_intro": "Coding and decoding questions hide a word or number using a rule. Find the rule from the example first, then apply exactly the same rule.",
        "examples": [
            "Example 1 — If each letter is moved one step forward, CAT becomes DBU. Encode DOG.\nStep 1: D moves to E.\nStep 2: O moves to P.\nStep 3: G moves to H.\nAnswer: DOG becomes EPH.",
            "Example 2 — If a word's code is the sum of its letter positions (A=1, B=2, ...), find the code for SUN.\nStep 1: S = 19 and U = 21.\nStep 2: N = 14.\nStep 3: Add 19 + 21 + 14.\nAnswer: SUN = 54.",
            "Example 3 — If each letter is replaced by its opposite alphabet letter (A↔Z, B↔Y), code BAD.\nStep 1: B becomes Y.\nStep 2: A becomes Z.\nStep 3: D becomes W.\nAnswer: BAD becomes YZW."
        ],
        "practical_exercises": [
            "Using the +1 letter rule, encode PEN.",
            "Using A=1 to Z=26, calculate the code for CAB.",
            "Using opposite alphabet letters, decode the code XZG."
        ]
    },
    "lr-direction-sense": {
        "student_intro": "Direction questions track where a person is facing and moving. Use North at the top, East on the right, South at the bottom and West on the left.",
        "examples": [
            "Example 1 — A student walks 4 m east and then 3 m north. Find the shortest distance from the starting point.\nStep 1: The horizontal movement is 4 m and the vertical movement is 3 m.\nStep 2: These form a right-angled triangle.\nStep 3: Distance = √(4² + 3²) = √25.\nAnswer: 5 m, towards the north-east.",
            "Example 2 — A person walks 5 m north, 2 m south and 4 m west.\nStep 1: Net north-south movement = 5 − 2 = 3 m north.\nStep 2: Net east-west movement = 4 m west.\nStep 3: Shortest distance = √(3² + 4²) = 5 m.\nAnswer: 5 m towards the north-west.",
            "Example 3 — You face north, turn right, then turn right again. Which direction are you facing?\nStep 1: Facing north, a right turn points east.\nStep 2: A second right turn points south.\nAnswer: South."
        ],
        "practical_exercises": [
            "Walk 6 m east and 8 m north. Find the shortest distance and direction.",
            "A person faces west and turns left. Which direction are they facing now?",
            "A student walks 7 m south and then 7 m north. How far are they from the starting point?"
        ]
    },
    "lr-seating-arrangement": {
        "student_intro": "Seating arrangement questions are small logic puzzles. Write each person's name in a box or circle and place only the people whose positions are certain first.",
        "examples": [
            "Example 1 — Four students A, B, C and D sit in a row facing north. A is left of B, C is right of B, and D is left of A.\nStep 1: D must be before A.\nStep 2: A must be before B.\nStep 3: C must be after B.\nAnswer: The order is D – A – B – C.",
            "Example 2 — Six people sit around a circular table. How many seats apart is the person directly opposite you?\nStep 1: There are 6 equal positions around the circle.\nStep 2: Half of 6 is 3.\nAnswer: The opposite person is 3 seats away. Fix one person's position first to avoid rotating the whole diagram.",
            "Example 3 — P sits immediately to the left of Q, and R sits immediately to the right of Q in a row facing north.\nStep 1: Place P and Q together as P – Q.\nStep 2: R must be next to Q on the right.\nAnswer: The consecutive order is P – Q – R."
        ],
        "practical_exercises": [
            "Five students sit in a row facing north. M is in the middle, N is immediately left of M and P is immediately right of M. Draw the arrangement.",
            "Eight people sit in a circle. How many positions separate two people sitting opposite each other?",
            "A is to the right of B; C is to the right of A. Write their order when all face north."
        ]
    },
    "lr-syllogisms": {
        "student_intro": "A syllogism checks whether a conclusion must be true based only on the statements. Do not add outside knowledge or assume something that was not given.",
        "examples": [
            "Example 1 — Statements: All engineers are graduates. Ravi is an engineer. Conclusion: Ravi is a graduate.\nStep 1: Every engineer belongs to the group of graduates.\nStep 2: Ravi is inside the engineer group.\nStep 3: Therefore Ravi must also be inside the graduate group.\nAnswer: The conclusion definitely follows.",
            "Example 2 — Statements: All roses are flowers. Some flowers are red. Conclusion: Some roses are red.\nStep 1: All roses are inside the flower group.\nStep 2: The red flowers may be roses or may be other flowers.\nStep 3: The statements do not connect the red group specifically to roses.\nAnswer: The conclusion does not definitely follow.",
            "Example 3 — Statements: No cats are birds. All tigers are cats. Conclusion: No tigers are birds.\nStep 1: Tigers are inside the cat group.\nStep 2: The cat group has no overlap with birds.\nAnswer: No tigers are birds; the conclusion follows."
        ],
        "practical_exercises": [
            "Statements: All doctors are graduates. Anil is a doctor. Decide whether “Anil is a graduate” follows.",
            "Statements: Some books are new. All new things are useful. Decide whether “Some books are useful” follows.",
            "Statements: No buses are bicycles. All school buses are buses. Decide whether any school bus can be a bicycle."
        ]
    },
    "va-reading-comprehension": {
        "student_intro": "Reading comprehension tests whether you understand the passage, not whether you know the topic already. Read the question carefully and support your answer with a line or idea from the passage.",
        "examples": [
            "Example 1 — Passage: “The college library extended its hours during exams. More students used the quiet study rooms, and the number of late-evening study sessions increased.” Question: Why were the library hours extended?\nStep 1: Find the sentence that gives the reason or context.\nStep 2: The passage connects the extended hours with students needing more study time during exams.\nAnswer: To give students more time and space to study during exams.",
            "Example 2 — Passage: “Online classes save travel time. However, students need a quiet place and a reliable internet connection.” Question: What does “However” signal?\nStep 1: Notice that the first sentence gives a benefit.\nStep 2: “However” introduces a limitation or contrast.\nAnswer: It signals that online classes also have challenges.",
            "Example 3 — Passage: “Water harvesting stores rainwater for later use. It can reduce pressure on groundwater during dry months.” Question: What is the main idea?\nStep 1: Identify the repeated central topic: storing rainwater.\nStep 2: The second sentence explains its benefit.\nAnswer: Rainwater harvesting helps conserve water and reduces groundwater use."
        ],
        "practical_exercises": [
            "Read a short news report and write its main idea in one sentence.",
            "Find a contrast word in a passage and explain which two ideas it connects.",
            "Answer an inference question using evidence from the passage rather than personal opinion."
        ]
    },
    "va-synonyms-antonyms": {
        "student_intro": "A synonym has a similar meaning. An antonym has an opposite meaning. Learn each word in a sentence because the correct choice can depend on the context.",
        "examples": [
            "Example 1 — “The instructions were lucid.” Find a synonym for lucid.\nStep 1: Use the sentence: the instructions were easy to understand.\nStep 2: Lucid means clear or easy to understand.\nAnswer: Clear is a synonym; obscure is an antonym.",
            "Example 2 — “The team made a rapid recovery.” Find an antonym for rapid.\nStep 1: Rapid means fast or quick.\nStep 2: The opposite of fast is slow.\nAnswer: Slow is an antonym of rapid.",
            "Example 3 — “Meera was reluctant to speak on stage.” Choose a synonym for reluctant.\nStep 1: Reluctant means unwilling or hesitant.\nStep 2: Look for a word with the same sense.\nAnswer: Hesitant is a synonym; eager is an antonym."
        ],
        "practical_exercises": [
            "Write one synonym and one antonym for “generous”.",
            "Choose the best synonym for “accurate” and use it in a sentence.",
            "Explain the difference between “affect” and “effect” with one example sentence each."
        ]
    },
    "va-para-jumbles": {
        "student_intro": "Para jumbles ask you to arrange mixed-up sentences into a clear paragraph. Find the opening idea, pronoun references, time order and linking words.",
        "examples": [
            "Example 1 — Arrange: A) Finally, submit the form. B) First, open the application page. C) Then, enter your details. D) Check the information carefully.\nStep 1: “First” clearly starts the process: B.\nStep 2: “Then” follows: C.\nStep 3: Checking must happen before submitting: D then A.\nAnswer: B – C – D – A.",
            "Example 2 — Arrange: A) This habit improves concentration. B) Many students make a daily study plan. C) It also helps them use time wisely.\nStep 1: B introduces the habit.\nStep 2: A explains the result; “This habit” refers to the plan.\nStep 3: C adds another benefit; “It” refers to the plan/habit.\nAnswer: B – A – C.",
            "Example 3 — Arrange: A) As a result, the streets became safer. B) The town installed better streetlights. C) Visibility improved for drivers and pedestrians.\nStep 1: B introduces the action.\nStep 2: C explains the immediate effect.\nStep 3: “As a result” introduces the final outcome: A.\nAnswer: B – C – A."
        ],
        "practical_exercises": [
            "Arrange these ideas: “The plants grew.” “The student watered the seeds.” “She planted seeds in a pot.”",
            "Find the sentence that should open a paragraph when the remaining sentences begin with “This”, “Therefore” and “As a result”.",
            "Create a three-sentence paragraph using First, Next and Finally."
        ]
    },
    "va-subject-verb-agreement": {
        "student_intro": "The verb must agree with the subject. A singular subject usually takes a singular verb, and a plural subject usually takes a plural verb. Find the real subject before choosing the verb.",
        "examples": [
            "Example 1 — Choose: “Each of the students (has/have) a notebook.”\nStep 1: The subject is “Each”, not “students”.\nStep 2: “Each” is singular.\nAnswer: “Each of the students has a notebook.”",
            "Example 2 — Choose: “Neither the teacher nor the students (was/were) present.”\nStep 1: With neither…nor, the verb agrees with the nearer subject.\nStep 2: The nearer subject is “students”, which is plural.\nAnswer: “Neither the teacher nor the students were present.”",
            "Example 3 — Choose: “The list of selected candidates (is/are) ready.”\nStep 1: The subject is “list”, not “candidates”.\nStep 2: “List” is singular.\nAnswer: “The list of selected candidates is ready.”"
        ],
        "practical_exercises": [
            "Choose the correct verb: “Everyone in the class (is/are) ready.” Explain why.",
            "Choose the correct verb: “The captain, along with the players, (was/were) invited.” Identify the subject.",
            "Correct the sentence: “The quality of these answers are good.”"
        ]
    },
    "va-paragraph-completion": {
        "student_intro": "A good final sentence completes the idea already being discussed. It should match the topic, tone and logic. Do not choose an option that suddenly changes the subject.",
        "examples": [
            "Example 1 — Paragraph: “Regular exercise improves heart health. It also helps people manage stress. ___”\nOption A: “Therefore, making exercise a regular habit supports overall well-being.”\nOption B: “Many people prefer blue cars.”\nStep 1: The paragraph discusses benefits of exercise.\nStep 2: Option A summarizes those benefits; Option B is unrelated.\nAnswer: Option A.",
            "Example 2 — Paragraph: “Public transport can reduce the number of private cars on the road. Fewer cars can also lower traffic congestion. ___”\nStep 1: Identify the cause-and-effect chain: public transport → fewer cars → less congestion.\nStep 2: Choose a sentence that concludes this benefit.\nAnswer: “Investing in reliable public transport can make city travel smoother.”",
            "Example 3 — Paragraph: “Digital notes are easy to search and share. However, students must organize files carefully. ___”\nStep 1: “However” introduces a caution.\nStep 2: The final line should give a useful action related to organizing files.\nAnswer: “Using clear folder names helps students find their notes quickly.”"
        ],
        "practical_exercises": [
            "Complete: “A balanced diet provides energy and nutrients. ___” Write a sentence that logically follows.",
            "Choose a closing sentence for a paragraph about the benefits of reading. Reject any option about an unrelated topic.",
            "Write a three-sentence paragraph with a final sentence that summarizes the main point."
        ]
    }
}

TOPIC_ASSESSMENTS = [
    # ===================== QUANTITATIVE APTITUDE =====================
    {
        "topic_id": "qa-percentages",
        "topic_title": "Percentages",
        "category_slug": "quantitative-aptitude",
        "title": "Percentages — Video Topic Assessment",
        "slug": "topic-assessment-qa-percentages",
        "description": "10 MCQs covering fraction equivalents, percentage change, successive changes, and price-consumption shortcuts.",
        "video_url": "https://www.youtube.com/watch?v=RWdNhJWwzSs",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("What is 12.5% of 640?", ["64", "80", "96", "72"], 1, "12.5% equals 1/8, and 640 / 8 = 80.", "quantitative-aptitude", "qa-percentages"),
            _q("Which fraction is equivalent to 16.67% (16 2/3%)?", ["1/5", "1/6", "1/7", "1/8"], 1, "1/6 = 16.67%.", "quantitative-aptitude", "qa-percentages"),
            _q("A number is increased by 20% and then decreased by 20%. What is the net percentage change?", ["0%", "4% increase", "4% decrease", "2% decrease"], 2, "Net % = +20 - 20 + (20 × -20)/100 = -4% (4% decrease).", "quantitative-aptitude", "qa-percentages"),
            _q("If A is 25% more than B, by what percentage is B less than A?", ["25%", "20%", "15%", "30%"], 1, "Less % = (25 / (100 + 25)) × 100 = 20%.", "quantitative-aptitude", "qa-percentages"),
            _q("If the price of petrol rises by 20%, by how much must consumption decrease to keep spending constant?", ["16.67%", "20%", "25%", "15%"], 0, "Reduction % = (20 / 120) × 100 = 16.67%.", "quantitative-aptitude", "qa-percentages"),
            _q("Two successive increases of 10% and 20% equal a single increase of:", ["30%", "32%", "31%", "28%"], 1, "Net % = 10 + 20 + (10 × 20)/100 = 32%.", "quantitative-aptitude", "qa-percentages"),
            _q("If 30% of a number is 135, what is the number?", ["405", "450", "420", "480"], 1, "Number = 135 / 0.30 = 450.", "quantitative-aptitude", "qa-percentages"),
            _q("A student needs 40% to pass and scores 180 marks, failing by 20 marks. What are the maximum marks?", ["450", "500", "550", "400"], 1, "Passing marks = 180 + 20 = 200. 40% of Max = 200 -> Max = 500.", "quantitative-aptitude", "qa-percentages"),
            _q("What percentage of 500 is 125?", ["20%", "25%", "30%", "15%"], 1, "(125 / 500) × 100 = 25%.", "quantitative-aptitude", "qa-percentages"),
            _q("A town's population of 10,000 grows by 10% annually for 2 years. What is the population after 2 years?", ["12,000", "12,100", "11,100", "12,200"], 1, "10,000 × 1.1 × 1.1 = 12,100.", "quantitative-aptitude", "qa-percentages"),
        ],
    },
    {
        "topic_id": "qa-profit-loss",
        "topic_title": "Profit and Loss",
        "category_slug": "quantitative-aptitude",
        "title": "Profit and Loss — Video Topic Assessment",
        "slug": "topic-assessment-qa-profit-loss",
        "description": "10 MCQs covering CP, SP, Marked Price discounts, successive discounts, and same-SP profit/loss rules.",
        "video_url": "https://www.youtube.com/watch?v=T2odvmxqi1I",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("An article bought for ₹400 is sold for ₹460. What is the profit percentage?", ["12%", "15%", "18%", "20%"], 1, "Profit % = (60 / 400) × 100 = 15%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("By selling an item for ₹540, a trader loses 10%. What was the Cost Price?", ["₹594", "₹600", "₹580", "₹610"], 1, "CP = 540 / 0.90 = ₹600.", "quantitative-aptitude", "qa-profit-loss"),
            _q("Profit and loss percentages are always calculated on:", ["Selling Price", "Marked Price", "Cost Price", "Discount"], 2, "Standard profit/loss percentages use Cost Price (CP) as the denominator.", "quantitative-aptitude", "qa-profit-loss"),
            _q("Discount is always calculated on:", ["Cost Price", "Selling Price", "Marked Price", "Net Profit"], 2, "Discounts are applied to the Marked Price (MP).", "quantitative-aptitude", "qa-profit-loss"),
            _q("Two items are sold at ₹1,200 each: one at 20% gain and one at 20% loss. What is the net result?", ["No profit/loss", "4% profit", "4% loss", "2% loss"], 2, "Equal SP with x% gain and x% loss always gives a loss of (x/10)^2 = (20/10)^2 = 4%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("What single discount is equivalent to two successive discounts of 20% and 10%?", ["30%", "28%", "25%", "32%"], 1, "Net discount = 20 + 10 - (20 × 10)/100 = 28%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("If CP of 10 pens equals SP of 8 pens, what is the profit percentage?", ["20%", "25%", "15%", "30%"], 1, "Profit % = ((10 - 8) / 8) × 100 = 25%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("A trader marks goods 25% above CP and gives a 10% discount. What is the net profit %?", ["15%", "12.5%", "10%", "17.5%"], 1, "MP = 125; SP = 125 × 0.9 = 112.5 -> Profit = 12.5%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("An item with Marked Price ₹800 is sold for ₹680. What is the discount percentage?", ["12%", "15%", "18%", "20%"], 1, "Discount = 120; Discount % = (120 / 800) × 100 = 15%.", "quantitative-aptitude", "qa-profit-loss"),
            _q("A dishonest dealer uses a 900g weight instead of 1 kg while selling at CP. What is his profit %?", ["10%", "11.11%", "9%", "12.5%"], 1, "Profit % = (100 / 900) × 100 = 11.11%.", "quantitative-aptitude", "qa-profit-loss"),
        ],
    },
    {
        "topic_id": "qa-ratio-proportion",
        "topic_title": "Ratio and Proportion",
        "category_slug": "quantitative-aptitude",
        "title": "Ratio and Proportion — Video Topic Assessment",
        "slug": "topic-assessment-qa-ratio-proportion",
        "description": "10 MCQs covering combining ratios, mean/third proportion, mixtures, and partnership sharing.",
        "video_url": "https://www.youtube.com/watch?v=jfoJBivWlnQ",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("If A:B = 2:3 and B:C = 4:5, what is A:B:C?", ["8:12:15", "2:3:5", "6:12:15", "8:10:15"], 0, "Multiply A:B by 4 and B:C by 3 to equalize B=12: 8:12:15.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("Find the mean proportional between 4 and 9.", ["5", "6", "6.5", "7"], 1, "Mean proportional = sqrt(4 × 9) = 6.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("Find the fourth proportional to 3, 6, and 9.", ["12", "15", "18", "21"], 2, "3:6 :: 9:x -> 3x = 54 -> x = 18.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("Divide ₹1,500 among A and B in the ratio 2:3. What is B's share?", ["₹600", "₹900", "₹750", "₹1,000"], 1, "B's share = (3 / 5) × 1500 = ₹900.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("What is the third proportional to 4 and 12?", ["24", "36", "16", "48"], 1, "Third proportional = 12^2 / 4 = 144 / 4 = 36.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("Two numbers are in the ratio 5:7 and their sum is 96. Find the larger number.", ["40", "56", "48", "64"], 1, "12 parts = 96 -> 1 part = 8 -> larger = 7 × 8 = 56.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("A invests ₹10,000 for 6 months and B invests ₹5,000 for 12 months. What is their profit ratio?", ["2:1", "1:1", "1:2", "3:2"], 1, "A:B = (10000×6) : (5000×12) = 60000:60000 = 1:1.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("In a 40-liter milk-water mixture in ratio 3:1, how many liters of water are there?", ["10 L", "15 L", "20 L", "8 L"], 0, "Water = (1 / 4) × 40 = 10 liters.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("If 2A = 3B = 4C, what is A:B:C?", ["2:3:4", "6:4:3", "4:3:2", "3:4:6"], 1, "Divide by LCM(2,3,4)=12 -> A:B:C = 6:4:3.", "quantitative-aptitude", "qa-ratio-proportion"),
            _q("The ages of Ravi and Sam are in ratio 3:4. After 5 years, their sum of ages is 45. What is Ravi's present age?", ["15", "20", "18", "12"], 0, "Present sum = 45 - 10 = 35 -> 7 parts = 35 -> 1 part = 5 -> Ravi = 3 × 5 = 15.", "quantitative-aptitude", "qa-ratio-proportion"),
        ],
    },
    {
        "topic_id": "qa-time-work",
        "topic_title": "Time and Work",
        "category_slug": "quantitative-aptitude",
        "title": "Time and Work — Video Topic Assessment",
        "slug": "topic-assessment-qa-time-work",
        "description": "10 MCQs covering LCM efficiency methods, combined work, man-days, wages, and pipes & cisterns.",
        "video_url": "https://www.youtube.com/watch?v=KE7tQf9spPg",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("A can do a job in 10 days and B in 15 days. Working together, they finish in:", ["5 days", "6 days", "7 days", "8 days"], 1, "LCM(10,15)=30 units; rates 3+2=5/day -> 30/5 = 6 days.", "quantitative-aptitude", "qa-time-work"),
            _q("A and B together finish a work in 6 days. A alone takes 10 days. How long does B alone take?", ["12 days", "15 days", "16 days", "18 days"], 1, "LCM(6,10)=30; A+B=5, A=3 -> B=2 units/day -> 30/2 = 15 days.", "quantitative-aptitude", "qa-time-work"),
            _q("If 12 men complete a task in 8 days, how many days will 16 men take?", ["5 days", "6 days", "7 days", "10 days"], 1, "12 × 8 = 16 × D -> D = 96 / 16 = 6 days.", "quantitative-aptitude", "qa-time-work"),
            _q("Pipe A fills a tank in 10 hrs and Pipe B empties it in 15 hrs. When both are open, the tank fills in:", ["25 hrs", "30 hrs", "20 hrs", "12 hrs"], 1, "LCM(10,15)=30; net rate = +3 - 2 = +1 unit/hr -> 30 hrs.", "quantitative-aptitude", "qa-time-work"),
            _q("A is twice as fast as B. Together they finish a job in 12 days. How long does A alone take?", ["18 days", "24 days", "36 days", "16 days"], 0, "Rates A=2, B=1 -> Total=3×12=36 -> A alone = 36/2 = 18 days.", "quantitative-aptitude", "qa-time-work"),
            _q("Wages for a completed job are shared among workers in proportion to:", ["Days absent", "Work done / Efficiency", "Age", "Alphabetical order"], 1, "Total wages are divided in the ratio of actual work done by each worker.", "quantitative-aptitude", "qa-time-work"),
            _q("A, B, and C can do a task in 10, 12, and 15 days respectively. Together they complete it in:", ["3 days", "4 days", "5 days", "6 days"], 1, "LCM=60; rates 6+5+4=15 units/day -> 60/15 = 4 days.", "quantitative-aptitude", "qa-time-work"),
            _q("If 5 workers working 6 hours/day finish a job in 10 days, how many days will 10 workers working 3 hours/day take?", ["8 days", "10 days", "12 days", "15 days"], 1, "5 × 6 × 10 = 10 × 3 × D -> 300 = 30D -> D = 10 days.", "quantitative-aptitude", "qa-time-work"),
            _q("A can do 1/4 of a work in 5 days. How many days will A take to finish the entire work?", ["15 days", "20 days", "25 days", "12 days"], 1, "5 × 4 = 20 days.", "quantitative-aptitude", "qa-time-work"),
            _q("Two pipes fill a cistern in 20 min and 30 min. Opened together, the cistern fills in:", ["10 min", "12 min", "15 min", "25 min"], 1, "LCM(20,30)=60; rates 3+2=5 -> 60/5 = 12 minutes.", "quantitative-aptitude", "qa-time-work"),
        ],
    },
    {
        "topic_id": "qa-probability",
        "topic_title": "Probability",
        "category_slug": "quantitative-aptitude",
        "title": "Probability — Video Topic Assessment",
        "slug": "topic-assessment-qa-probability",
        "description": "10 MCQs covering sample spaces for coins, dice, cards, balls, and complementary probability.",
        "video_url": "https://www.youtube.com/watch?v=ximxxERGSUc",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("What is the probability of getting a head when tossing a single fair coin?", ["1/4", "1/2", "1/3", "1"], 1, "1 favorable outcome out of 2 total outcomes = 1/2.", "quantitative-aptitude", "qa-probability"),
            _q("Two fair coins are tossed. Find the probability of getting at least one head.", ["1/4", "1/2", "3/4", "2/3"], 2, "1 - P(TT) = 1 - 1/4 = 3/4.", "quantitative-aptitude", "qa-probability"),
            _q("A fair die is rolled once. What is the probability of getting an even number?", ["1/6", "1/3", "1/2", "2/3"], 2, "Even outcomes {2,4,6} = 3 out of 6 = 1/2.", "quantitative-aptitude", "qa-probability"),
            _q("Two fair dice are rolled. What is the probability of getting a sum of 7?", ["1/6", "1/9", "1/12", "5/36"], 0, "6 pairs sum to 7 out of 36 outcomes: 6/36 = 1/6.", "quantitative-aptitude", "qa-probability"),
            _q("A card is drawn from a 52-card deck. What is the probability that it is a Queen?", ["1/52", "1/26", "1/13", "4/13"], 2, "4 Queens out of 52 cards = 4/52 = 1/13.", "quantitative-aptitude", "qa-probability"),
            _q("A bag has 4 red and 6 blue balls. One ball is drawn at random. Find P(red).", ["2/5", "3/5", "1/2", "4/6"], 0, "4 / (4 + 6) = 4/10 = 2/5.", "quantitative-aptitude", "qa-probability"),
            _q("The probability of an impossible event is:", ["1", "0.5", "0", "-1"], 2, "Impossible events have 0 favorable outcomes, so probability = 0.", "quantitative-aptitude", "qa-probability"),
            _q("If P(E) = 0.35, what is P(not E)?", ["0.35", "0.65", "0.75", "1.35"], 1, "P(not E) = 1 - 0.35 = 0.65.", "quantitative-aptitude", "qa-probability"),
            _q("Three fair coins are tossed together. Total number of outcomes in the sample space is:", ["6", "8", "9", "12"], 1, "2^3 = 8 possible outcomes.", "quantitative-aptitude", "qa-probability"),
            _q("A card is drawn from a standard deck. What is the probability of getting a Spade?", ["1/13", "1/4", "1/2", "1/52"], 1, "13 Spades out of 52 cards = 13/52 = 1/4.", "quantitative-aptitude", "qa-probability"),
        ],
    },

    # ===================== LOGICAL REASONING =====================
    {
        "topic_id": "lr-blood-relations",
        "topic_title": "Blood Relations",
        "category_slug": "logical-reasoning",
        "title": "Blood Relations — Video Topic Assessment",
        "slug": "topic-assessment-lr-blood-relations",
        "description": "10 MCQs covering family tree generation mapping, pointing puzzles, and coded relationship expressions.",
        "video_url": "https://www.youtube.com/watch?v=naePIowstMU",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("Pointing to a boy, Meena says, 'He is the son of the only son of my grandfather.' How is the boy related to Meena?", ["Uncle", "Brother", "Cousin", "Nephew"], 1, "Only son of Meena's grandfather = Meena's father; his son is Meena's brother.", "logical-reasoning", "lr-blood-relations"),
            _q("A is B's sister. C is B's mother. D is C's father. How is A related to D?", ["Daughter", "Granddaughter", "Sister", "Niece"], 1, "D is A's maternal grandfather, so A is D's granddaughter.", "logical-reasoning", "lr-blood-relations"),
            _q("If 'P + Q' means P is the father of Q and 'P - Q' means P is the mother of Q, what does 'A + B - C' mean?", ["A is C's grandfather", "A is C's father", "A is C's uncle", "C is A's brother"], 0, "A is father of B, and B is mother of C -> A is C's maternal grandfather.", "logical-reasoning", "lr-blood-relations"),
            _q("Pointing to a woman, Arun said, 'Her mother is the only daughter of my mother.' How is Arun related to the woman?", ["Father", "Brother", "Maternal Uncle", "Grandfather"], 2, "Only daughter of Arun's mother = Arun's sister; the woman is his sister's daughter, so Arun is her maternal uncle.", "logical-reasoning", "lr-blood-relations"),
            _q("X is the husband of Y. Z is the brother of X. How is Z related to Y?", ["Brother", "Brother-in-law", "Father-in-law", "Cousin"], 1, "Husband's brother is brother-in-law.", "logical-reasoning", "lr-blood-relations"),
            _q("Your mother's sister's husband is your:", ["Paternal Uncle", "Maternal Uncle", "Brother-in-law", "Cousin"], 1, "Mother's sister (maternal aunt) + husband = maternal uncle.", "logical-reasoning", "lr-blood-relations"),
            _q("P is the brother of Q. R is the sister of P. S is the father of R. How is Q related to S (gender of Q unknown)?", ["Son only", "Daughter only", "Son or Daughter", "Brother"], 2, "P, Q, R are siblings and S is their father; since Q's gender isn't given, Q is son or daughter.", "logical-reasoning", "lr-blood-relations"),
            _q("In a family of six (A, B, C, D, E, F), A and B are a married couple. C is the son of A, and D is the sister of C. How is D related to B?", ["Niece", "Daughter", "Sister", "Mother"], 1, "Since A and B are parents of C and D is C's sister, D is B's daughter.", "logical-reasoning", "lr-blood-relations"),
            _q("Introducing a girl, Vikram said, 'She is the daughter of my father's only daughter.' How is Vikram related to the girl?", ["Father", "Brother", "Maternal Uncle", "Grandfather"], 2, "Vikram's father's only daughter is Vikram's sister; Vikram is her daughter's maternal uncle.", "logical-reasoning", "lr-blood-relations"),
            _q("When drawing a family tree, vertical lines typically represent:", ["Married couples", "Siblings", "Parent-child generations", "Cousins"], 2, "Vertical links separate parent and child generations cleanly.", "logical-reasoning", "lr-blood-relations"),
        ],
    },
    {
        "topic_id": "lr-coding-decoding",
        "topic_title": "Coding and Decoding",
        "category_slug": "logical-reasoning",
        "title": "Coding and Decoding — Video Topic Assessment",
        "slug": "topic-assessment-lr-coding-decoding",
        "description": "10 MCQs covering EJOTY letter positions, opposite pairs, shift ciphers, and word/number coding.",
        "video_url": "https://www.youtube.com/watch?v=wwN3mJ-b4FY",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("In the EJOTY shortcut, what are the alphabetical positions of J and T?", ["10 and 20", "9 and 19", "11 and 21", "10 and 25"], 0, "E=5, J=10, O=15, T=20, Y=25.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'CAT' is coded as 'DBU', how is 'PEN' coded?", ["QFO", "QFQ", "OFO", "PFO"], 0, "Each letter shifts +1: P->Q, E->F, N->O.", "logical-reasoning", "lr-coding-decoding"),
            _q("What is the opposite letter pair of 'D' (where sum of positions = 27)?", ["V", "W", "X", "U"], 1, "D=4; 27 - 4 = 23 = W.", "logical-reasoning", "lr-coding-decoding"),
            _q("If A=1, B=2, ..., Z=26, what is the code for 'BAD'?", ["6", "7", "8", "9"], 1, "B(2) + A(1) + D(4) = 7.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'TRAIN' is written as 'NIART', how is 'SMART' written?", ["TRAMS", "TMRAS", "TRMSA", "SRAMT"], 0, "The word is reversed completely: SMART -> TRAMS.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'MIND' is coded as 'KGLB', what shift rule is applied?", ["+2", "-2", "+3", "-1"], 1, "M(13)->K(11), I(9)->G(7), N(14)->L(12), D(4)->B(2): -2 shift.", "logical-reasoning", "lr-coding-decoding"),
            _q("In a code, 'red' means 'blue', 'blue' means 'green', 'green' means 'yellow'. What is the color of grass?", ["green", "blue", "yellow", "red"], 2, "Grass is green, and 'green' means 'yellow' in this code.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'GO' = 22 (7 + 15), what is 'TO'?", ["35", "34", "36", "33"], 0, "T(20) + O(15) = 35.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'ACE' is coded as 'BDF', how is 'GIK' coded?", ["HJL", "HJK", "GJL", "IKM"], 0, "+1 shift on each letter: G->H, I->J, K->L.", "logical-reasoning", "lr-coding-decoding"),
            _q("If 'AZ' and 'BY' are opposite pairs, which pair is NOT an opposite pair?", ["CX", "DW", "EV", "FP"], 3, "F=6 requires 27-6=21 (U), not P(16).", "logical-reasoning", "lr-coding-decoding"),
        ],
    },
    {
        "topic_id": "lr-direction-sense",
        "topic_title": "Direction Sense",
        "category_slug": "logical-reasoning",
        "title": "Direction Sense — Video Topic Assessment",
        "slug": "topic-assessment-lr-direction-sense",
        "description": "10 MCQs covering cardinal turns, Pythagoras shortest distance, and morning/evening shadow problems.",
        "video_url": "https://www.youtube.com/watch?v=x0WkptLF6oE",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("If you face North and turn 90° clockwise (right), which direction do you face?", ["West", "East", "South", "North-East"], 1, "90° clockwise from North is East.", "logical-reasoning", "lr-direction-sense"),
            _q("A person walks 3 km East and then 4 km North. What is the shortest distance from the start?", ["7 km", "5 km", "6 km", "4 km"], 1, "sqrt(3^2 + 4^2) = sqrt(25) = 5 km.", "logical-reasoning", "lr-direction-sense"),
            _q("In the morning right after sunrise, a pole's shadow falls towards which direction?", ["East", "West", "North", "South"], 1, "Morning sun is in the East, so shadows fall toward the West.", "logical-reasoning", "lr-direction-sense"),
            _q("If South-East becomes North, what does North-East become?", ["West", "South", "East", "North-West"], 0, "Rotation is 135° clockwise (or 225° CCW); shifting NE by 135° CCW gives West.", "logical-reasoning", "lr-direction-sense"),
            _q("Ravi walks 10 m North, turns right 10 m, turns right 10 m. Which direction is he facing now?", ["North", "East", "South", "West"], 2, "North -> right (East) -> right (South).", "logical-reasoning", "lr-direction-sense"),
            _q("A boy walks 6 m West, then 8 m North. How far is he from his starting point?", ["14 m", "10 m", "12 m", "9 m"], 1, "sqrt(6^2 + 8^2) = 10 m.", "logical-reasoning", "lr-direction-sense"),
            _q("At sunset (evening), if Priya faces North, her shadow falls to her:", ["Left", "Right", "Front", "Back"], 1, "Evening sun is West so shadows fall East, which is to the right of someone facing North.", "logical-reasoning", "lr-direction-sense"),
            _q("Turning left twice from East makes you face:", ["North", "South", "West", "East"], 2, "Two 90° turns = 180° opposite -> West.", "logical-reasoning", "lr-direction-sense"),
            _q("Kiran walks 5 km South, turns left and walks 5 km. In which direction is he from the starting point?", ["South-East", "South-West", "North-East", "North-West"], 0, "Left from South is East; net displacement is 5 km South and 5 km East -> South-East.", "logical-reasoning", "lr-direction-sense"),
            _q("Which angle separates North and South-West?", ["90°", "135°", "45°", "180°"], 1, "North to West is 90°, plus 45° to South-West = 135°.", "logical-reasoning", "lr-direction-sense"),
        ],
    },
    {
        "topic_id": "lr-seating-arrangement",
        "topic_title": "Seating Arrangement",
        "category_slug": "logical-reasoning",
        "title": "Seating Arrangement — Video Topic Assessment",
        "slug": "topic-assessment-lr-seating-arrangement",
        "description": "10 MCQs covering linear rows, circular facing-center/outside rules, and constraint ordering.",
        "video_url": "https://www.youtube.com/watch?v=GYe98jwCn7g",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("In a circle facing the center, moving to a person's immediate LEFT corresponds to:", ["Clockwise", "Counter-clockwise", "Opposite", "Cannot be determined"], 0, "Facing the center, left is clockwise and right is counter-clockwise.", "logical-reasoning", "lr-seating-arrangement"),
            _q("In a circle facing OUTSIDE, moving to a person's immediate RIGHT corresponds to:", ["Clockwise", "Counter-clockwise", "Opposite", "Parallel"], 0, "Facing outside reverses center rules, so right is clockwise.", "logical-reasoning", "lr-seating-arrangement"),
            _q("Five people (A, B, C, D, E) sit in a row facing North. C is in the middle. If A is at the left end and B sits between A and C, who is 2nd from the left?", ["A", "B", "C", "D"], 1, "Order from left: A, B, C, ... so B is 2nd from left.", "logical-reasoning", "lr-seating-arrangement"),
            _q("Eight friends sit equidistantly around a circular table. Seat 1 sits directly opposite:", ["Seat 4", "Seat 5", "Seat 6", "Seat 3"], 1, "In an 8-seat circle, opposite seats differ by 8/2 = 4: 1 + 4 = Seat 5.", "logical-reasoning", "lr-seating-arrangement"),
            _q("When starting a seating puzzle, which clue should you place first?", ["Negative clues ('not next to')", "Relative 'either-or' clues", "Definite absolute position clues", "Optional clues"], 2, "Fixing definite clues minimizes branching and errors.", "logical-reasoning", "lr-seating-arrangement"),
            _q("Four friends sit in a row facing South. Who sits to the viewer's left?", ["The friend on their own right", "The friend on their own left", "Always the middle person", "Cannot say"], 0, "Facing South reverses perspective: their own right is the viewer's left.", "logical-reasoning", "lr-seating-arrangement"),
            _q("Six persons P, Q, R, S, T, U sit in a circle facing center. P is opposite S, Q is to P's immediate right, and R is opposite Q. Who is to S's immediate right?", ["R", "Q", "T", "P"], 0, "Opposite of Q (P's immediate right) is S's immediate right, which is R.", "logical-reasoning", "lr-seating-arrangement"),
            _q("In a row of 7 people facing North, M is 3rd from the left and N is 2nd from the right. How many people sit between M and N?", ["1", "2", "3", "4"], 1, "M is at pos 3, N is at pos 6; positions 4 and 5 are between them -> 2 people.", "logical-reasoning", "lr-seating-arrangement"),
            _q("If A sits 2nd to the right of B in a North-facing row and B is at position 2, A is at position:", ["3", "4", "5", "1"], 1, "2 + 2 = position 4.", "logical-reasoning", "lr-seating-arrangement"),
            _q("Which geometric setup has no 'ends'?", ["Single linear row", "Parallel two-row", "Circular arrangement", "Bench arrangement"], 2, "Circular arrangements wrap continuously without left/right ends.", "logical-reasoning", "lr-seating-arrangement"),
        ],
    },
    {
        "topic_id": "lr-syllogisms",
        "topic_title": "Syllogisms",
        "category_slug": "logical-reasoning",
        "title": "Syllogisms — Video Topic Assessment",
        "slug": "topic-assessment-lr-syllogisms",
        "description": "10 MCQs covering Venn diagrams, definite conclusions, 'All/Some/No' logic, and complementary pairs.",
        "video_url": "https://www.youtube.com/watch?v=knFLfSr35wU",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("Statements: All cats are dogs. All dogs are animals. Which conclusion definitely follows?", ["All animals are cats", "All cats are animals", "No cat is an animal", "Some animals are not dogs"], 1, "Cats subset Dogs subset Animals -> All cats are animals.", "logical-reasoning", "lr-syllogisms"),
            _q("Statements: Some pens are books. All books are papers. Which definitely follows?", ["All pens are papers", "Some pens are papers", "No pen is a paper", "All papers are books"], 1, "The pens that are books must also be papers, so Some pens are papers.", "logical-reasoning", "lr-syllogisms"),
            _q("Statements: No A is B. All C are A. Which definitely follows?", ["Some C are B", "No C is B", "All B are C", "Some B are A"], 1, "C lies completely inside A, and A is disjoint from B -> No C is B.", "logical-reasoning", "lr-syllogisms"),
            _q("From 'All roses are flowers', which converse conclusion is definitely true?", ["All flowers are roses", "Some flowers are roses", "No flower is a rose", "Some roses are not flowers"], 1, "'All A are B' always implies 'Some B are A'.", "logical-reasoning", "lr-syllogisms"),
            _q("When does a definite conclusion follow in Syllogisms?", ["When true in one diagram only", "When true in ALL possible valid Venn diagrams", "When stated as a possibility", "When terms are reversed"], 1, "A definite conclusion must hold in every valid representation of the statements.", "logical-reasoning", "lr-syllogisms"),
            _q("Which pair forms a valid 'Either-Or' complementary pair when both fail individually?", ["All A are B & No A is B", "Some A are B & No A is B", "All A are B & Some A are B", "Some A are not B & No A is B"], 1, "'Some A are B' and 'No A is B' are complementary.", "logical-reasoning", "lr-syllogisms"),
            _q("Statements: Some cups are plates. Some plates are spoons. Conclusion: 'Some cups are spoons' is:", ["Definitely true", "Definitely false", "Uncertain / Does not definitely follow", "Always true"], 2, "Cups and spoons need not overlap in the minimum-overlap Venn diagram.", "logical-reasoning", "lr-syllogisms"),
            _q("If 'No X is Y', then what is true about 'No Y is X'?", ["False", "Definitely true", "Uncertain", "Only a possibility"], 1, "'No X is Y' is symmetric: 'No Y is X' is definitely true.", "logical-reasoning", "lr-syllogisms"),
            _q("Statements: All cars are vehicles. Some vehicles are red. Which conclusion definitely follows?", ["All cars are red", "Some cars are red", "Some vehicles are cars", "No car is red"], 2, "From 'All cars are vehicles', 'Some vehicles are cars' definitely follows.", "logical-reasoning", "lr-syllogisms"),
            _q("Statements: Some doors are windows. All windows are glass. Which does NOT definitely follow?", ["Some doors are glass", "Some glass are windows", "Some glass are doors", "All doors are glass"], 3, "Only some doors are windows, so 'All doors are glass' is not guaranteed.", "logical-reasoning", "lr-syllogisms"),
        ],
    },

    # ===================== VERBAL ABILITY =====================
    {
        "topic_id": "va-reading-comprehension",
        "topic_title": "Reading Comprehension",
        "category_slug": "verbal-ability",
        "title": "Reading Comprehension — Video Topic Assessment",
        "slug": "topic-assessment-va-reading-comprehension",
        "description": "10 MCQs covering active reading, main idea, tone, inference discipline, and contrast markers.",
        "video_url": "https://www.youtube.com/watch?v=xrEq-1UujOo",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("What is the best first step when tackling a Reading Comprehension passage?", ["Memorize every statistic", "Skim for the central theme and paragraph structure", "Read options before reading any text", "Skip the first paragraph"], 1, "Mapping the main idea and paragraph roles saves time and improves accuracy.", "verbal-ability", "va-reading-comprehension"),
            _q("Words like 'however', 'nevertheless', and 'on the contrary' typically signal:", ["Addition of similar evidence", "A shift or contrast in argument", "A chronological date", "A footnote"], 1, "Contrast transitions highlight pivot points in the author's reasoning.", "verbal-ability", "va-reading-comprehension"),
            _q("Which option is best for a 'Main Idea' question?", ["A minor example from one line", "A statement capturing the central thesis across the whole passage", "An external fact not in the passage", "An extreme claim"], 1, "The main idea synthesizes the primary point of the entire passage.", "verbal-ability", "va-reading-comprehension"),
            _q("In an 'Inference' question, a valid answer must be:", ["Supported directly by evidence in the passage", "Based on personal general knowledge", "Contradictory to the author's view", "As extreme as possible"], 0, "Inferences are logical conclusions grounded strictly in the text.", "verbal-ability", "va-reading-comprehension"),
            _q("Which word best describes a balanced, objective author tone?", ["Sarcastic", "Analytical", "Outraged", "Cynical"], 1, "Analytical indicates measured, evidence-based reasoning.", "verbal-ability", "va-reading-comprehension"),
            _q("Why should extreme words like 'always', 'never', or 'solely' be scrutinized carefully in options?", ["They are always right", "Passages rarely support absolute claims without qualification", "They improve grammar", "They shorten reading time"], 1, "Absolute qualifiers often overstate what the text actually proves.", "verbal-ability", "va-reading-comprehension"),
            _q("A 'vocabulary-in-context' question is best answered by:", ["Picking the rarest dictionary definition", "Substituting the option back into the passage sentence to check meaning", "Ignoring surrounding sentences", "Matching spelling length"], 1, "Context determines which sense of a word the author intended.", "verbal-ability", "va-reading-comprehension"),
            _q("Where is the thesis statement most commonly found in an academic passage?", ["Only in footnotes", "Opening or concluding paragraphs", "Middle of a statistic table", "Nowhere"], 1, "Authors typically introduce their thesis early and reinforce it at the close.", "verbal-ability", "va-reading-comprehension"),
            _q("If an author writes 'While early studies suggested X, recent data reveals Y', the author's current stance favors:", ["X", "Y", "Neither X nor Y", "Ignoring data"], 1, "The 'While X, recent data reveals Y' structure privileges Y.", "verbal-ability", "va-reading-comprehension"),
            _q("What does 'skeptical' tone mean in Reading Comprehension?", ["Enthusiastic acceptance", "Doubtful or questioning toward a claim", "Angry hostility", "Purely humorous"], 1, "Skeptical means withholding belief until stronger evidence is shown.", "verbal-ability", "va-reading-comprehension"),
        ],
    },
    {
        "topic_id": "va-synonyms-antonyms",
        "topic_title": "Synonyms and Antonyms",
        "category_slug": "verbal-ability",
        "title": "Synonyms and Antonyms — Video Topic Assessment",
        "slug": "topic-assessment-va-synonyms-antonyms",
        "description": "10 MCQs covering vocabulary roots, synonyms, antonyms, and contextual word usage.",
        "video_url": "https://www.youtube.com/watch?v=V9cHwkFQw-M",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("Choose the closest synonym for 'PRAGMATIC':", ["Idealistic", "Practical", "Reckless", "Vague"], 1, "Pragmatic means dealing with things sensibly and practically.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the antonym (opposite) of 'EPHEMERAL':", ["Brief", "Permanent", "Fleeting", "Fragile"], 1, "Ephemeral means short-lived; permanent is its opposite.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the closest synonym for 'BENEVOLENT':", ["Cruel", "Kind-hearted", "Greedy", "Hostile"], 1, "Root 'bene' means good -> benevolent means well-meaning and kind.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the antonym of 'MITIGATE':", ["Relieve", "Aggravate", "Soften", "Reduce"], 1, "Mitigate means make less severe; aggravate means make worse.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the closest synonym for 'LUCID':", ["Confusing", "Clear", "Dark", "Complex"], 1, "Lucid (root 'luc' = light) means clear and easy to understand.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the antonym of 'AMBIGUOUS':", ["Unclear", "Explicit", "Doubtful", "Vague"], 1, "Ambiguous means open to multiple interpretations; explicit means clear and unambiguous.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the closest synonym for 'CANDID':", ["Deceitful", "Frank", "Secretive", "Biased"], 1, "Candid means truthful and straightforward (frank).", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the antonym of 'FRUGAL':", ["Thrifty", "Extravagant", "Economical", "Cautious"], 1, "Frugal means sparing with money; extravagant means wasteful.", "verbal-ability", "va-synonyms-antonyms"),
            _q("What does the Latin root 'MAL' (as in malicious, malfunction) signify?", ["Good", "Bad or harmful", "Time", "Many"], 1, "Root 'mal' denotes bad, ill, or harmful.", "verbal-ability", "va-synonyms-antonyms"),
            _q("Choose the closest synonym for 'RESILIENT':", ["Brittle", "Adaptable / Tough", "Rigid", "Weak"], 1, "Resilient means able to recover quickly from difficulties.", "verbal-ability", "va-synonyms-antonyms"),
        ],
    },
    {
        "topic_id": "va-para-jumbles",
        "topic_title": "Para Jumbles",
        "category_slug": "verbal-ability",
        "title": "Para Jumbles — Video Topic Assessment",
        "slug": "topic-assessment-va-para-jumbles",
        "description": "10 MCQs covering opening sentences, mandatory pairs, pronoun links, and coherent ordering.",
        "video_url": "https://www.youtube.com/watch?v=jq9Dpnd1cmc",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("Which sentence is most suitable as the OPENING sentence of a paragraph?", ["However, this theory soon failed.", "Therefore, engineers changed the design.", "Solar microgrids are transforming rural electrification.", "They also cut transmission losses."], 2, "It introduces the topic independently without backward connectors or pronouns.", "verbal-ability", "va-para-jumbles"),
            _q("In Para Jumbles, a sentence starting with 'However' or 'Therefore' usually:", ["Opens the paragraph", "Follows an earlier idea", "Is always removed", "Has no link to prior lines"], 1, "Connectors like 'However' and 'Therefore' depend on a preceding sentence.", "verbal-ability", "va-para-jumbles"),
            _q("If sentence B introduces 'World Health Organization' and sentence D uses 'WHO', what is the order?", ["D before B", "B before D", "Either order", "They cannot be paired"], 1, "Full forms precede acronyms in standard coherent writing.", "verbal-ability", "va-para-jumbles"),
            _q("Arrange: (1) It absorbs heat. (2) Carbon dioxide is a greenhouse gas. (3) This warms the planet.", ["1-2-3", "2-1-3", "3-2-1", "2-3-1"], 1, "2 introduces CO2 -> 1 ('It' = CO2) -> 3 ('This' = absorbing heat).", "verbal-ability", "va-para-jumbles"),
            _q("Arrange: (A) Then she drafted an outline. (B) Maya needed to write an essay. (C) Finally, she edited it.", ["B-A-C", "A-B-C", "C-A-B", "B-C-A"], 0, "Chronological markers: needed (B) -> Then (A) -> Finally (C).", "verbal-ability", "va-para-jumbles"),
            _q("Which pair is a 'noun-pronoun' mandatory pair?", ["'The report was long.' & 'Cities grew fast.'", "'Dr. Rao won the award.' & 'She thanked her team.'", "'First, boil water.' & 'Apples are sweet.'", "'Cats sleep.' & 'Cars run.'"], 1, "'She' refers directly back to 'Dr. Rao'.", "verbal-ability", "va-para-jumbles"),
            _q("When ordering historical events in a Para Jumble, follow:", ["Reverse alphabetical order", "Chronological timeline", "Shortest sentence first", "Longest sentence first"], 1, "Dated or sequenced events flow chronologically.", "verbal-ability", "va-para-jumbles"),
            _q("Arrange: (1) As a result, yields rose. (2) Farmers adopted drip irrigation. (3) Water waste dropped sharply.", ["2-3-1", "1-2-3", "3-1-2", "2-1-3"], 0, "Action (2) -> immediate effect (3) -> final result (1).", "verbal-ability", "va-para-jumbles"),
            _q("What does a 'mandatory pair' mean in Para Jumbles?", ["Two sentences that must appear consecutively in a fixed order", "Any two sentences of equal length", "The first and last sentence", "Two unrelated sentences"], 0, "Logical/grammatical clues force two sentences to stay together in order.", "verbal-ability", "va-para-jumbles"),
            _q("Which phrase typically indicates a CONCLUDING sentence?", ["To begin with", "In summary", "For instance", "Initially"], 1, "'In summary' synthesizes preceding points at the end.", "verbal-ability", "va-para-jumbles"),
        ],
    },
    {
        "topic_id": "va-subject-verb-agreement",
        "topic_title": "Subject-Verb Agreement",
        "category_slug": "verbal-ability",
        "title": "Subject-Verb Agreement — Video Topic Assessment",
        "slug": "topic-assessment-va-subject-verb-agreement",
        "description": "10 MCQs covering singular/plural agreement, neither/nor, collective nouns, and indefinite pronouns.",
        "video_url": "https://www.youtube.com/watch?v=UTLNESXuKig",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("Choose the correct verb: 'Each of the students ___ received a certificate.'", ["have", "has", "are", "were"], 1, "'Each' is singular and requires 'has'.", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'Neither the manager nor the employees ___ aware of the change.'", ["was", "is", "were", "has been"], 2, "Verb agrees with the nearer subject ('employees', plural -> 'were').", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'The quality of these mangoes ___ excellent.'", ["are", "were", "is", "have been"], 2, "The head noun is 'quality' (singular), not 'mangoes'.", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'Bread and butter ___ his usual breakfast.'", ["are", "is", "were", "have"], 1, "When two nouns form a single combined idea/dish, use a singular verb ('is').", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'The committee ___ unanimous in its decision.'", ["are", "were", "is", "have"], 2, "Acting as a single unit ('its decision'), collective noun takes singular 'is'.", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'Everyone in the auditorium ___ clapping.'", ["were", "are", "was", "have been"], 2, "Indefinite pronoun 'Everyone' is singular -> 'was'.", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'Either Priya or her sister ___ coming today.'", ["are", "is", "were", "have"], 1, "Nearest subject 'her sister' is singular -> 'is'.", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'The number of applicants ___ increased this year.'", ["have", "has", "are", "were"], 1, "'The number of...' takes a singular verb ('has').", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'A number of students ___ waiting outside.'", ["is", "was", "are", "has been"], 2, "'A number of...' means 'several' and takes a plural verb ('are').", "verbal-ability", "va-subject-verb-agreement"),
            _q("Choose the correct verb: 'Mathematics ___ my favorite subject.'", ["are", "were", "is", "have been"], 2, "Academic subjects ending in '-ics' (Mathematics, Physics) take singular verbs.", "verbal-ability", "va-subject-verb-agreement"),
        ],
    },
    {
        "topic_id": "va-paragraph-completion",
        "topic_title": "Paragraph Completion",
        "category_slug": "verbal-ability",
        "title": "Paragraph Completion — Video Topic Assessment",
        "slug": "topic-assessment-va-paragraph-completion",
        "description": "10 MCQs covering logical flow, tone consistency, scope alignment, and closing sentence selection.",
        "video_url": "https://www.youtube.com/watch?v=KnXgb3KE4G0",
        "video_verified": True,
        "review_status": "verified",
        "questions": [
            _q("What is the primary rule for selecting the last sentence in Paragraph Completion?", ["Pick the longest option", "Maintain logical flow, scope, and tone from the preceding sentences", "Introduce a completely new topic", "Choose an extreme statement"], 1, "The closing line must extend or conclude the existing argument seamlessly.", "verbal-ability", "va-paragraph-completion"),
            _q("Complete: 'Automation handles repetitive tasks quickly, freeing employees to focus on creative strategy. ___'", ["Therefore, human creativity becomes even more valuable.", "Meanwhile, elephants live in herds.", "Consequently, all offices will close tomorrow.", "Repetitive tasks are always manual."], 0, "Logically follows the shift toward human creative strategy.", "verbal-ability", "va-paragraph-completion"),
            _q("Complete: 'Public libraries provide free access to books, Wi-Fi, and study spaces. ___'", ["Thus, they remain vital equalizers in local communities.", "However, apples are grown in orchards.", "Libraries only lend DVDs now.", "Reading books is illegal."], 0, "Synthesizes the community value of the listed services.", "verbal-ability", "va-paragraph-completion"),
            _q("If the second-to-last sentence ends with a contrast ('Yet progress remains uneven.'), the final sentence should:", ["Ignore the contrast completely", "Explain or illustrate that unevenness", "Repeat the first sentence verbatim", "Change the subject to sports"], 1, "A contrast marker sets up an explanation or example of the limitation.", "verbal-ability", "va-paragraph-completion"),
            _q("Which option should be eliminated immediately in Paragraph Completion?", ["One that matches the author's tone", "One that introduces an out-of-scope topic", "One that summarizes the argument", "One linked by a valid transition"], 1, "Out-of-scope additions break paragraph unity.", "verbal-ability", "va-paragraph-completion"),
            _q("Complete: 'Sleep deprivation impairs memory consolidation and slows reaction time. ___'", ["Students should therefore prioritize consistent rest before exams.", "Coffee beans are roasted at high heat.", "Memory has nothing to do with the brain.", "Exams never test recall."], 0, "Draws a direct, practical conclusion from the stated facts.", "verbal-ability", "va-paragraph-completion"),
            _q("In a paragraph praising renewable energy's falling costs, an effective ending should NOT:", ["Highlight future grid adoption", "Suddenly contradict itself without transition", "Synthesize economic benefits", "Maintain an objective tone"], 1, "Abruptly contradicting the paragraph without a pivot breaks coherence.", "verbal-ability", "va-paragraph-completion"),
            _q("Complete: 'Clear written communication reduces misunderstandings in remote teams. ___'", ["Documenting decisions in shared notes keeps everyone aligned.", "Remote teams never use computers.", "Handwriting is the only valid format.", "Misunderstandings improve productivity."], 0, "Concrete example reinforcing written clarity.", "verbal-ability", "va-paragraph-completion"),
            _q("Why is repeating the opening sentence word-for-word usually a weak completion?", ["It adds no synthesis or forward closure", "It is grammatically wrong", "It is too short", "It uses punctuation"], 0, "Strong endings advance or synthesize the paragraph rather than merely echoing line 1.", "verbal-ability", "va-paragraph-completion"),
            _q("When two options both fit grammatically, how do you decide between them?", ["Pick the one closest to the paragraph's exact scope and tone", "Pick the first option always", "Pick the one with harder words", "Pick the one introducing new statistics"], 0, "Scope and tone alignment is the decisive criterion.", "verbal-ability", "va-paragraph-completion"),
        ],
    },
]
