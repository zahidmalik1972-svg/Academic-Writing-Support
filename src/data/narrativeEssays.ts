import { PracticeUnit } from "../types";

export const narrativeEssays: PracticeUnit = {
  id: "u8",
  title: "Unit 8: Narrative Essay Analysis",
  description: "Analyze short narrative essays to understand structure, purpose, and grammar.",
  exercises: [
    // Essay 1 Exercises
    {
      id: "u8-e1-1",
      category: "Purpose & Hook",
      question: "What is the primary purpose of 'The First Flight'?",
      options: [
        "To explain how to fly a plane",
        "To narrate a personal experience of overcoming fear",
        "To argue that flying is dangerous",
        "To describe the scenery from an airplane window"
      ],
      correctAnswer: "To narrate a personal experience of overcoming fear",
      explanation: "Narrative essays tell a story, often with a lesson or personal growth theme.",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">The First Flight</h4>
          <p>I stood at the edge of the platform, my heart hammering against my ribs like a trapped bird desperate for escape. The wind whistled through the harness, a cold, biting reminder of the three hundred feet of empty space that lay between me and the solid, unforgiving ground. 'Just one step,' the instructor whispered, his voice calm and steady, but that single step felt like a leap across a vast, bottomless canyon. For years, my paralyzing fear of heights had kept me grounded, both literally and figuratively. I had missed out on mountain hikes with friends, rooftop dinners under the stars, and even the simple, quiet joy of looking out a high window at the world below. I had become a spectator in my own life, watching from the safety of the sidelines while others soared. Today, however, was different. I was tired of being a prisoner to my own anxiety, tired of the walls I had built around myself. As I closed my eyes and leaned forward, the world vanished into a blur of rushing air and pure, unadulterated adrenaline. The initial terror was sharp and overwhelming, a cold shock to the system that made me want to scream. But then, something miraculous happened. As the parachute blossomed above me with a reassuring snap, the terror transformed into a profound sense of peace. I wasn't just falling; I was finally free. The air felt different up there—cleaner, sharper, and full of possibility. I looked down and saw the world not as a threat, but as a beautiful, intricate map. That day, I learned that fear doesn't simply disappear; you don't wake up one morning and find it gone. Instead, you learn to walk through it, to acknowledge its presence and choose to move forward anyway. The flight lasted only a few minutes, but the change it wrought in me was permanent. I landed on the grass with a thud, but my spirit remained among the clouds, forever altered by the courage I had found in the thin air.</p>
        </div>
      `
    },
    {
      id: "u8-e1-2",
      category: "Structure",
      question: "Identify the hook in the essay 'The First Flight'.",
      options: [
        "I stood at the edge of the platform, my heart hammering against my ribs like a trapped bird.",
        "The wind whistled through the harness...",
        "Today, however, was different.",
        "I was tired of being a prisoner to my own anxiety."
      ],
      correctAnswer: "I stood at the edge of the platform, my heart hammering against my ribs like a trapped bird.",
      explanation: "The hook is the opening sentence that grabs the reader's attention, often using vivid imagery or emotion.",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-3",
      category: "Grammar",
      question: "Which of the following is a simile used in the essay?",
      options: [
        "The wind whistled through the harness",
        "My heart hammering against my ribs like a trapped bird",
        "That step felt like a leap across a canyon",
        "Both B and C"
      ],
      correctAnswer: "Both B and C",
      explanation: "A simile compares two things using 'like' or 'as'. Both 'like a trapped bird' and 'like a leap across a canyon' are similes.",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-4",
      category: "Structure",
      question: "Which part of the essay 'The First Flight' provides background information about the narrator's past?",
      options: [
        "I stood at the edge of the platform...",
        "For years, my fear of heights had kept me grounded...",
        "The initial terror was sharp...",
        "I wasn't just falling; I was finally free."
      ],
      correctAnswer: "For years, my fear of heights had kept me grounded...",
      explanation: "Background information provides context for the story, such as previous experiences or history.",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-5",
      category: "Sensory Details",
      question: "Which phrase from 'The First Flight' uses sensory details to describe the wind?",
      options: [
        "The wind whistled through the harness, a cold, biting reminder",
        "The wind was very strong",
        "I felt the wind on my face",
        "The wind blew hard"
      ],
      correctAnswer: "The wind whistled through the harness, a cold, biting reminder",
      explanation: "Sensory details appeal to the five senses (sound: whistled, touch: cold, biting).",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-6",
      category: "Sentence Structure",
      question: "Identify the type of sentence: 'I landed on the grass with a thud, but my spirit remained among the clouds.'",
      options: [
        "Simple",
        "Compound",
        "Complex",
        "Compound-Complex"
      ],
      correctAnswer: "Compound",
      explanation: "This sentence has two independent clauses joined by the coordinating conjunction 'but'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-7",
      category: "Grammar",
      question: "Choose the correct verb form: 'The fear of heights ________ me grounded for years.'",
      options: [
        "has kept",
        "have kept",
        "keeping",
        "keep"
      ],
      correctAnswer: "has kept",
      explanation: "The subject 'fear' is singular, so it requires the singular verb 'has kept'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e1-8",
      category: "Punctuation",
      question: "Which sentence is punctuated correctly?",
      options: [
        "As I stood at the edge, I felt the wind.",
        "As I stood at the edge I felt the wind.",
        "As I stood, at the edge I felt the wind.",
        "As I stood at the edge I felt, the wind."
      ],
      correctAnswer: "As I stood at the edge, I felt the wind.",
      explanation: "Use a comma after an introductory dependent clause.",
      type: "multiple-choice"
    },
    // Essay 2 Exercises
    {
      id: "u8-e2-1",
      category: "Thesis Statement",
      question: "Which sentence serves as the thesis statement for 'A Lesson in Kindness'?",
      options: [
        "The rain was pouring down in sheets...",
        "I was stranded on the side of the road with a flat tire.",
        "That rainy afternoon taught me that true kindness often comes from the most unexpected places.",
        "I waved my hands frantically at the passing cars."
      ],
      correctAnswer: "That rainy afternoon taught me that true kindness often comes from the most unexpected places.",
      explanation: "The thesis statement in a narrative essay often expresses the main point or the lesson learned.",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">A Lesson in Kindness</h4>
          <p>The rain was pouring down in sheets, turning the highway into a grey, blurred river that seemed to stretch on forever. I sat in my car, the hazard lights blinking a rhythmic, lonely orange against the gloom. A flat tire had brought my journey to a grinding, frustrating halt, and to make matters worse, my phone had died just as I was about to call for help. I had spent nearly an hour waving frantically at passing cars, my arm aching and my clothes damp from the spray, but everyone seemed too busy, too cautious, or perhaps just too indifferent to stop. I felt a growing sense of despair, a cold knot in my stomach as I became convinced I would be stuck there all night, alone in the dark. The world felt like a vast, uncaring place, and I was just a small, insignificant speck on the side of the road. Suddenly, through the blur of my windshield, I saw an old, rusted pickup truck pull over. It looked like it had seen better days, its paint peeling and its engine rattling. A man in a tattered, oil-stained raincoat stepped out, his face etched with the deep lines of years of hard, physical work. Without a single word, he began to change my tire. He worked efficiently and silently despite the freezing downpour, his hands steady and sure as he handled the jack and the lug nuts. I tried to help, to hold the flashlight or offer an umbrella, but he just gave a small, knowing smile and kept working. When he finally finished, his clothes were soaked through and his hands were covered in grime. I reached for my wallet, desperate to offer some kind of payment, some token of my immense gratitude, but he simply shook his head, nodding toward the road and saying, 'Just pass it on when you can.' That rainy afternoon taught me that true kindness often comes from the most unexpected places and from the most unassuming people. It wasn't just my tire that was fixed that day; my faith in humanity, which had been flickering like my dead phone screen, was fully restored. I realized that we are all connected by these small, quiet acts of grace, and that a single moment of compassion can change the entire course of someone's day.</p>
        </div>
      `
    },
    {
      id: "u8-e2-2",
      category: "Sentence Structure",
      question: "Identify the type of sentence: 'I sat in my car, the hazard lights blinking a rhythmic, lonely orange.'",
      options: [
        "Simple",
        "Compound",
        "Complex",
        "Compound-Complex"
      ],
      correctAnswer: "Simple",
      explanation: "This is a simple sentence with one independent clause. The part after the comma is an absolute phrase, not a separate clause.",
      type: "multiple-choice"
    },
    {
      id: "u8-e2-3",
      category: "Structure",
      question: "Identify the background information in 'A Lesson in Kindness'.",
      options: [
        "The rain was pouring down in sheets...",
        "I was stranded on the side of the road with a flat tire, and my phone was dead.",
        "Suddenly, an old, rusted pickup truck pulled over.",
        "He refused any payment."
      ],
      correctAnswer: "I was stranded on the side of the road with a flat tire, and my phone was dead.",
      explanation: "Background information explains the situation that leads to the main event.",
      type: "multiple-choice"
    },
    {
      id: "u8-e2-4",
      category: "Sensory Details",
      question: "Which phrase from 'A Lesson in Kindness' uses sensory details to describe the pickup truck?",
      options: [
        "An old, rusted pickup truck... paint peeling and its engine rattling",
        "A truck pulled over",
        "It was a big truck",
        "The truck looked old"
      ],
      correctAnswer: "An old, rusted pickup truck... paint peeling and its engine rattling",
      explanation: "Sensory details appeal to sight (rusted, paint peeling) and sound (engine rattling).",
      type: "multiple-choice"
    },
    {
      id: "u8-e2-5",
      category: "Conjunctions",
      question: "Identify the coordinating conjunction in: 'Everyone seemed too busy, or perhaps just too indifferent to stop.'",
      options: [
        "or",
        "perhaps",
        "just",
        "too"
      ],
      correctAnswer: "or",
      explanation: "'Or' is a coordinating conjunction (FANBOYS) used to show a choice or alternative.",
      type: "multiple-choice"
    },
    {
      id: "u8-e2-6",
      category: "Vocabulary",
      question: "What does 'indifferent' mean in the sentence: 'Everyone seemed too busy, too cautious, or perhaps just too indifferent to stop'?",
      options: [
        "Caring",
        "Unconcerned",
        "Angry",
        "Helpful"
      ],
      correctAnswer: "Unconcerned",
      explanation: "In this context, 'indifferent' means having no particular interest or sympathy; unconcerned.",
      type: "multiple-choice"
    },
    {
      id: "u8-e2-7",
      category: "Sentence Errors",
      question: "Identify the error in: 'The man changed my tire he didn't say a word.'",
      options: [
        "Fragment",
        "Run-on (Fused Sentence)",
        "Comma Splice",
        "Correct"
      ],
      correctAnswer: "Run-on (Fused Sentence)",
      explanation: "Two independent clauses are joined without any punctuation.",
      type: "multiple-choice"
    },
    // Essay 3 Exercises
    {
      id: "u8-e3-1",
      category: "Topic Sentences",
      question: "Which of these would be a STRONG topic sentence for a paragraph about the physical challenges of the climb?",
      options: [
        "The mountain was very high.",
        "Every muscle in my legs screamed in protest as I pushed toward the summit.",
        "I saw some rocks and snow.",
        "Climbing is a sport that many people enjoy."
      ],
      correctAnswer: "Every muscle in my legs screamed in protest as I pushed toward the summit.",
      explanation: "A strong topic sentence is specific and sets a clear controlling idea (the physical pain/effort).",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">The Mountain Peak</h4>
          <p>The summit of Mount Rainier seemed like a distant, impossible dream when we first set out at the crack of dawn. The air was thin and biting, each breath feeling like a sharp sip of ice water that chilled my lungs from the inside out. As we ascended, the terrain changed dramatically, shifting from lush, vibrant forests to jagged, unforgiving rocks and finally to a world of blinding, pristine white snow. Every muscle in my legs screamed in protest as I pushed toward the summit, my heavy pack feeling like a leaden weight that grew heavier with every agonizing step. There were moments, dark and quiet, when I wanted to simply collapse into the snow and let the mountain win, to surrender to the exhaustion that threatened to pull me down. The silence of the high altitude was both beautiful and terrifying, a reminder of how small we were in the face of such ancient, towering giants. However, my climbing partner, Sarah, kept me going with her quiet, unwavering encouragement. 'One more step,' she would say, her voice steady and calm against the howling, relentless wind that tried to push us back. She didn't offer empty platitudes; she just offered her presence and her strength. When we finally reached the peak, the world opened up beneath us in a breathtaking, ethereal tapestry of clouds and distant, shimmering valleys. The struggle, the pain, and the doubt were all forgotten in the face of such immense, overwhelming beauty. We stood there in silence, the only sound the wind and our own ragged breathing, feeling like we were on the roof of the world. Perseverance, I realized then, isn't just about the glory of reaching the top; it's about the quiet, internal strength you find in yourself during the long, difficult climb. It's about the choice to keep moving when everything in you wants to stop. As we began our descent, I looked back at the summit one last time, knowing that I was leaving a part of my old self behind on those snowy slopes, replaced by a version of me that knew the true meaning of resilience.</p>
        </div>
      `
    },
    {
      id: "u8-e3-2",
      category: "Clauses",
      question: "In the sentence 'When we finally reached the peak, the world opened up beneath us,' which part is the dependent clause?",
      options: [
        "the world opened up beneath us",
        "When we finally reached the peak",
        "finally reached the peak",
        "the world opened up"
      ],
      correctAnswer: "When we finally reached the peak",
      explanation: "A dependent clause starts with a subordinating conjunction (like 'When') and cannot stand alone as a sentence.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-3",
      category: "Clauses",
      question: "Identify the independent clause in: 'Although the wind was howling, we reached the summit.'",
      options: [
        "Although the wind was howling",
        "we reached the summit",
        "the wind was howling",
        "reached the summit"
      ],
      correctAnswer: "we reached the summit",
      explanation: "An independent clause can stand alone as a complete sentence.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-4",
      category: "Supporting Sentences",
      question: "Which sentence supports the idea that the climb was physically exhausting?",
      options: [
        "The summit seemed like a distant dream.",
        "Every muscle in my legs screamed in protest as I pushed toward the summit.",
        "The air was thin and biting.",
        "We started at dawn."
      ],
      correctAnswer: "Every muscle in my legs screamed in protest as I pushed toward the summit.",
      explanation: "This sentence provides a specific physical detail of exhaustion.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-5",
      category: "Structure",
      question: "Identify the hook in 'The Mountain Peak'.",
      options: [
        "The summit of Mount Rainier seemed like a distant, impossible dream...",
        "The air was thin and biting.",
        "We started at dawn.",
        "Sarah kept me going."
      ],
      correctAnswer: "The summit of Mount Rainier seemed like a distant, impossible dream...",
      explanation: "The hook is the opening sentence that sets the scene and grabs interest.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-6",
      category: "Sentence Errors",
      question: "Identify the error: 'The air was thin it was very cold.'",
      options: [
        "Fragment",
        "Run-on (Fused Sentence)",
        "Comma Splice",
        "Correct"
      ],
      correctAnswer: "Run-on (Fused Sentence)",
      explanation: "Two independent clauses joined without punctuation is a fused sentence.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-7",
      category: "Grammar",
      question: "Which sentence has consistent verb tense?",
      options: [
        "We reached the peak and we feel happy.",
        "We reached the peak and we felt happy.",
        "We reach the peak and we felt happy.",
        "We reaching the peak and felt happy."
      ],
      correctAnswer: "We reached the peak and we felt happy.",
      explanation: "Both verbs ('reached' and 'felt') are in the past tense, maintaining consistency.",
      type: "multiple-choice"
    },
    {
      id: "u8-e3-8",
      category: "Structure",
      question: "Which event represents the climax of 'The Mountain Peak'?",
      options: [
        "Setting out at the crack of dawn.",
        "Sarah encouraging the narrator.",
        "Finally reaching the peak and seeing the world below.",
        "Beginning the descent."
      ],
      correctAnswer: "Finally reaching the peak and seeing the world below.",
      explanation: "The climax is the turning point or the most intense moment of the story.",
      type: "multiple-choice"
    },
    // Essay 4 Exercises
    {
      id: "u8-e4-1",
      category: "Topic & Controlling Idea",
      question: "In the topic sentence 'The old library was a treasure trove of forgotten stories,' what is the controlling idea?",
      options: [
        "The old library",
        "forgotten stories",
        "was a treasure trove of forgotten stories",
        "treasure trove"
      ],
      correctAnswer: "was a treasure trove of forgotten stories",
      explanation: "The controlling idea limits the topic ('The old library') to a specific focus (being a treasure trove of stories).",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">The Old Library</h4>
          <p>The old library at the end of the street was a treasure trove of forgotten stories, a quiet sanctuary that seemed to exist outside of time. Its shelves were bowed under the immense weight of thousands of books, their spines cracked and faded like old, weathered skin. The air inside was thick and heavy with the scent of vanilla and dust, a comforting smell that always made me feel safe and grounded. I spent every Saturday afternoon tucked away in a dusty corner, lost in worlds I had never imagined and lives I would never lead. One day, while browsing the back of a shelf, I found a small, leather-bound journal hidden behind a row of crumbling encyclopedias. It belonged to a young woman who had lived in the town a century ago, her handwriting elegant and slanted. As I read her words, I realized that her dreams and fears were not so different from my own, despite the vast gulf of years between us. She wrote of her hopes for the future and her quiet frustrations with the present, her voice coming alive through the ink. The library wasn't just a building full of paper and glue; it was a bridge across time, a place where the past and present could meet and converse. It taught me that while the world changes in a thousand ways, the human heart remains remarkably the same. Discovery is often about finding a piece of yourself in the past, a connection that makes the present feel less lonely. I walked out of the library that day feeling like I had made a new friend, one who had been waiting for me for a hundred years. The old building, with its creaky floors and dusty corners, had given me a gift far more valuable than any book on its shelves. It had given me a sense of belonging, a realization that I was part of a long, beautiful story that was still being written. The library was no longer just a place to study; it was a home for my imagination and a testament to the enduring power of the written word.</p>
        </div>
      `
    },
    {
      id: "u8-e4-2",
      category: "Conjunctions",
      question: "Identify the subordinating conjunction in: 'As I read her words, I realized that her dreams were not different.'",
      options: [
        "As",
        "I",
        "read",
        "that"
      ],
      correctAnswer: "As",
      explanation: "'As' is a subordinating conjunction that introduces a dependent clause.",
      type: "multiple-choice"
    },
    {
      id: "u8-e4-3",
      category: "Thesis Statement",
      question: "What is the thesis statement of 'The Old Library'?",
      options: [
        "The old library at the end of the street was a treasure trove of forgotten stories.",
        "I spent every Saturday afternoon tucked away in a corner.",
        "It taught me that while the world changes, the human heart remains the same.",
        "Discovery is often about finding a piece of yourself in the past."
      ],
      correctAnswer: "It taught me that while the world changes, the human heart remains the same.",
      explanation: "The thesis often summarizes the main lesson or insight of the narrative.",
      type: "multiple-choice"
    },
    {
      id: "u8-e4-4",
      category: "Grammar",
      question: "Which of the following is a simile used in 'The Old Library'?",
      options: [
        "Its shelves were bowed under the weight",
        "Spines cracked and faded like old, weathered skin",
        "The air was thick with the scent of vanilla",
        "The library was a bridge across time"
      ],
      correctAnswer: "Spines cracked and faded like old, weathered skin",
      explanation: "A simile compares two things using 'like' or 'as'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e4-5",
      category: "Topic Sentences",
      question: "Which of these is a WEAK topic sentence for a paragraph about the library's atmosphere?",
      options: [
        "The library smelled like vanilla and dust.",
        "The library was a quiet sanctuary that seemed to exist outside of time.",
        "There were many books in the library.",
        "Both A and C"
      ],
      correctAnswer: "Both A and C",
      explanation: "A weak topic sentence is either too narrow ('smelled like vanilla') or a simple fact ('many books').",
      type: "multiple-choice"
    },
    // Essay 5 Exercises
    {
      id: "u8-e5-1",
      category: "Supporting Sentences",
      question: "Which sentence provides a specific example of the storm's power?",
      options: [
        "The storm arrived without warning.",
        "The sky turned a bruised purple.",
        "The wind ripped the shingles off the roof and tossed them like playing cards.",
        "We huddled in the basement."
      ],
      correctAnswer: "The wind ripped the shingles off the roof and tossed them like playing cards.",
      explanation: "Supporting sentences often use specific details or examples to illustrate a point.",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">The Storm</h4>
          <p>The storm arrived without warning, a sudden, violent intrusion into a peaceful summer afternoon that had been filled with the sound of lawnmowers and children's laughter. The sky turned a bruised, ominous purple, and the air grew heavy and still, as if the world was holding its breath in anticipation of something terrible. Then, the wind began to howl, a low, mournful moan that quickly escalated into a deafening roar that shook the very foundations of our home. I watched from the safety of the window as the ancient oak trees in the yard bent nearly to the ground, their branches lashing out like whips against the grey, churning sky. The wind ripped the shingles off the roof with a terrifying ease and tossed them like playing cards across the yard, where they were swallowed by the growing darkness. We huddled in the basement, listening to the house groan and creak under the immense pressure of the gale. It felt as if the world was being torn apart, piece by piece, by an invisible, angry hand. The sound of rain on the roof was like a million tiny drums, a relentless, pounding rhythm that drowned out all other noise. When we finally emerged, the neighborhood was transformed into a scene of quiet, surreal destruction. Trees were uprooted, their massive roots exposed like skeletal fingers, and power lines lay tangled in the streets like discarded ribbons. However, amidst the debris and the shock, neighbors were already out, checking on one another and offering help with a quiet, determined spirit. The storm had taken much, but it couldn't break the deep-rooted spirit of the community. Resilience is the light that shines after the darkest clouds have passed, a testament to the strength we find when we stand together. We spent the next few days clearing the streets and helping each other rebuild, the shared work bringing us closer than we had ever been. The storm, while destructive, had also cleared away the walls we often build between ourselves, leaving behind a community that was stronger and more connected than before.</p>
        </div>
      `
    },
    {
      id: "u8-e5-2",
      category: "Sentence Errors",
      question: "Identify the error: 'The sky turned purple the air grew heavy.'",
      options: [
        "Fragment",
        "Run-on (Fused Sentence)",
        "Comma Splice",
        "Correct"
      ],
      correctAnswer: "Run-on (Fused Sentence)",
      explanation: "Two independent clauses joined with no punctuation is a fused sentence (a type of run-on).",
      type: "multiple-choice"
    },
    {
      id: "u8-e5-3",
      category: "Conjunctions",
      question: "Identify the coordinating conjunction in: 'The storm had taken much, but it couldn't break the spirit.'",
      options: [
        "but",
        "it",
        "much",
        "break"
      ],
      correctAnswer: "but",
      explanation: "'But' is a coordinating conjunction (FANBOYS) used to show contrast.",
      type: "multiple-choice"
    },
    {
      id: "u8-e5-4",
      category: "Thesis Statement",
      question: "What is the thesis statement of 'The Storm'?",
      options: [
        "The storm arrived without warning.",
        "The sky turned a bruised purple.",
        "Resilience is the light that shines after the darkest clouds have passed.",
        "We spent the next few days clearing the streets."
      ],
      correctAnswer: "Resilience is the light that shines after the darkest clouds have passed.",
      explanation: "The thesis expresses the main theme or lesson (resilience).",
      type: "multiple-choice"
    },
    {
      id: "u8-e5-5",
      category: "Clauses",
      question: "Identify the dependent clause in: 'When we finally emerged, the neighborhood was transformed.'",
      options: [
        "When we finally emerged",
        "the neighborhood was transformed",
        "finally emerged",
        "the neighborhood"
      ],
      correctAnswer: "When we finally emerged",
      explanation: "Starts with a subordinating conjunction 'When'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e5-6",
      category: "Grammar",
      question: "Choose the correct pronoun: 'The community showed ________ strength during the cleanup.'",
      options: [
        "its",
        "their",
        "it's",
        "theirs"
      ],
      correctAnswer: "its",
      explanation: "'Community' is a collective noun acting as a single unit, so it takes the singular possessive pronoun 'its'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e5-7",
      category: "Punctuation",
      question: "Choose the correct possessive form: 'The ________ laughter was silenced by the storm.'",
      options: [
        "children's",
        "childrens'",
        "childrens",
        "childs"
      ],
      correctAnswer: "children's",
      explanation: "'Children' is an irregular plural noun; add 's to make it possessive.",
      type: "multiple-choice"
    },
    // Essay 6 Exercises
    {
      id: "u8-e6-1",
      category: "Thesis Statement",
      question: "Which of these is a WEAK thesis statement for 'The Final Game'?",
      options: [
        "The final game was very exciting for everyone.",
        "Our victory in the championship taught me that individual talent wins games, but teamwork wins championships.",
        "We played basketball on Friday night.",
        "Both A and C"
      ],
      correctAnswer: "Both A and C",
      explanation: "A weak thesis is either too broad ('exciting') or just a fact ('played on Friday'). A strong thesis has a clear point or lesson.",
      type: "multiple-choice",
      passage: `
        <div class="space-y-4">
          <h4 class="font-bold text-lg">The Final Game</h4>
          <p>The scoreboard showed only ten seconds remaining, and we were down by two points, the tension in the gym thick enough to cut with a knife. The gym was a cauldron of noise, a chaotic symphony of fans' cheers and rhythmic stomping that echoed off the high rafters. I could feel the hot sweat stinging my eyes and the burning in my lungs as I dribbled the ball past half-court, my heart thumping a frantic rhythm against my ribs. My teammates were moving in a synchronized, practiced dance, their eyes locked on mine with a trust that had been forged over months of grueling practice. I saw a tiny opening in the defense and, without thinking, passed the ball to Marcus, who was waiting in the corner. He didn't hesitate for a second; he took the shot just as the buzzer sounded, a long, mournful wail that signaled the end of the game. The ball seemed to hang in the air for an absolute eternity, spinning slowly against the bright gym lights, before finally swishing through the net with a satisfying, crisp sound. We had won. In that sudden, explosive moment of pure, unadulterated joy, I realized that our victory wasn't just about that final, lucky shot. It was about the countless hours of early morning practices when the world was still dark, the shared sacrifices, and the deep, unwavering trust we had built in each other. Our victory in the championship taught me that while individual talent can certainly win games, it is only teamwork and shared purpose that can win championships. We weren't just a group of players anymore; we were a family, bound together by a common goal and a shared journey. As we hoisted the trophy, I looked at my teammates and saw the same realization in their eyes. We had achieved something greater than ourselves, and that feeling of collective triumph was far sweeter than any individual accolade. The lesson of that final game would stay with me long after the cheers had faded and the gym lights had been turned off, a reminder that the greatest victories are always the ones we achieve together.</p>
        </div>
      `
    },
    {
      id: "u8-e6-2",
      category: "Phrases",
      question: "Identify the prepositional phrase in: 'The fans' cheers echoing off the rafters.'",
      options: [
        "The fans' cheers",
        "echoing off",
        "off the rafters",
        "The fans"
      ],
      correctAnswer: "off the rafters",
      explanation: "A prepositional phrase starts with a preposition ('off') and ends with an object ('the rafters').",
      type: "multiple-choice"
    },
    {
      id: "u8-e6-3",
      category: "Topic Sentences",
      question: "Which of these is a STRONG topic sentence for a paragraph about the atmosphere in the gym?",
      options: [
        "The gym was very loud.",
        "The gym was a cauldron of noise, the fans' cheers echoing off the rafters.",
        "People were shouting.",
        "I like playing in the gym."
      ],
      correctAnswer: "The gym was a cauldron of noise, the fans' cheers echoing off the rafters.",
      explanation: "A strong topic sentence uses vivid imagery to set the mood/topic.",
      type: "multiple-choice"
    },
    {
      id: "u8-e6-4",
      category: "Sentence Structure",
      question: "Identify the type of sentence: 'The scoreboard showed only ten seconds remaining, and we were down by two points.'",
      options: [
        "Simple",
        "Compound",
        "Complex",
        "Compound-Complex"
      ],
      correctAnswer: "Compound",
      explanation: "Two independent clauses joined by 'and'.",
      type: "multiple-choice"
    },
    {
      id: "u8-e6-5",
      category: "Conjunctions",
      question: "Identify the subordinating conjunction in: 'I dribbled the ball past half-court while my heart was thumping.'",
      options: [
        "while",
        "past",
        "and",
        "was"
      ],
      correctAnswer: "while",
      explanation: "'While' is a subordinating conjunction.",
      type: "multiple-choice"
    },
    {
      id: "u8-e6-6",
      category: "Vocabulary",
      question: "What is a synonym for 'triumph' as used in the essay?",
      options: [
        "Failure",
        "Victory",
        "Attempt",
        "Struggle"
      ],
      correctAnswer: "Victory",
      explanation: "'Triumph' and 'victory' both mean a great success or achievement.",
      type: "multiple-choice"
    },
    {
      id: "u8-e6-7",
      category: "Sentence Errors",
      question: "Identify the fragment among these options:",
      options: [
        "We had won.",
        "Spinning slowly against the bright gym lights.",
        "The ball swished through the net.",
        "I looked at my teammates."
      ],
      correctAnswer: "Spinning slowly against the bright gym lights.",
      explanation: "This is a fragment because it lacks a subject and a finite verb; it's a participle phrase.",
      type: "multiple-choice"
    },
    // Matching Exercise for Unit 8
    {
      id: "u8-matching-1",
      category: "Sentence Types",
      question: "Match the sentence to its type.",
      type: "matching",
      correctAnswer: "As I closed my eyes, the world vanished.-Complex, I stood at the edge.-Simple, I was tired, so I leaned forward.-Compound, The wind whistled, and the air grew cold.-Compound",
      explanation: "Simple: one clause. Compound: two independent clauses. Complex: one independent + one dependent.",
      matchingPairs: [
        { left: "As I closed my eyes, the world vanished.", right: "Complex" },
        { left: "I stood at the edge.", right: "Simple" },
        { left: "I was tired, so I leaned forward.", right: "Compound" },
        { left: "The wind whistled, and the air grew cold.", right: "Compound" }
      ]
    },
    {
      id: "u8-matching-2",
      category: "Conjunctions",
      question: "Match the conjunction to its type.",
      type: "matching",
      correctAnswer: "although-Subordinating, and-Coordinating, because-Subordinating, but-Coordinating",
      explanation: "Coordinating: FANBOYS. Subordinating: because, although, since, etc.",
      matchingPairs: [
        { left: "although", right: "Subordinating" },
        { left: "and", right: "Coordinating" },
        { left: "because", right: "Subordinating" },
        { left: "but", right: "Coordinating" }
      ]
    },
    {
      id: "u8-matching-3",
      category: "Sentence Errors",
      question: "Match the sentence to its error type.",
      type: "matching",
      correctAnswer: "Because I was late.-Fragment, I like cats they are cute.-Run-on, Running to the store.-Fragment, She sang he danced.-Run-on",
      explanation: "Fragment: incomplete. Run-on: two clauses joined incorrectly.",
      matchingPairs: [
        { left: "Because I was late.", right: "Fragment" },
        { left: "I like cats they are cute.", right: "Run-on" },
        { left: "Running to the store.", right: "Fragment" },
        { left: "She sang he danced.", right: "Run-on" }
      ]
    },
    {
      id: "u8-matching-4",
      category: "Transition Words",
      question: "Match the transition word to its purpose.",
      type: "matching",
      correctAnswer: "Also-Addition, However-Contrast, Therefore-Result, While-Time",
      explanation: "Transition words help connect ideas and show relationships between sentences.",
      matchingPairs: [
        { left: "Also", right: "Addition" },
        { left: "However", right: "Contrast" },
        { left: "Therefore", right: "Result" },
        { left: "While", right: "Time" }
      ]
    },
    // Fill in the blank
    {
      id: "u8-fill-1",
      category: "Conjunctions",
      question: "Fill in the blanks with the correct coordinating conjunction (and, but, or, so).",
      type: "fill-in-the-blank",
      correctAnswer: "but, so",
      explanation: "Use 'but' for contrast and 'so' for result.",
      wordBank: ["and", "but", "or", "so"],
      questionText: "The climb was difficult [blank], we did not give up. We reached the top [blank] we felt proud."
    },
    {
      id: "u8-fill-2",
      category: "Sentence Structure",
      question: "Complete the compound sentence with a comma and a coordinating conjunction.",
      type: "fill-in-the-blank",
      correctAnswer: ", and",
      explanation: "Use a comma and 'and' to join two independent clauses.",
      wordBank: [", and", ", but", ", so"],
      questionText: "The sun was shining [blank] the birds were singing."
    },
    {
      id: "u8-fill-3",
      category: "Sensory Details",
      question: "Fill in the blanks with the correct sensory verb.",
      type: "fill-in-the-blank",
      correctAnswer: "smelled, heard",
      explanation: "Use 'smelled' for scent and 'heard' for sound.",
      wordBank: ["smelled", "heard", "felt", "saw"],
      questionText: "The air [blank] like vanilla, and we [blank] the creaky floors."
    },
    {
      id: "u8-click-1",
      category: "Sentence Structure",
      question: "Click the words to build a complex sentence.",
      type: "click-and-drop",
      correctAnswer: "Because, it, rained, we, stayed, home",
      explanation: "A complex sentence starts with a subordinating conjunction.",
      wordBank: ["Because", "it", "rained", "we", "stayed", "home", "and"],
      questionText: "[blank] [blank] [blank], [blank] [blank] [blank]."
    },
    {
      id: "u8-click-2",
      category: "Grammar",
      question: "Click the words to identify the prepositional phrase.",
      type: "click-and-drop",
      correctAnswer: "off, the, rafters",
      explanation: "'off the rafters' is a prepositional phrase.",
      wordBank: ["off", "the", "rafters", "cheers", "echoing"],
      questionText: "The fans' cheers were echoing [blank] [blank] [blank]."
    },
    {
      id: "u8-click-3",
      category: "Sentence Structure",
      question: "Click the words to build a compound sentence.",
      type: "click-and-drop",
      correctAnswer: "I, was, tired, so, I, slept",
      explanation: "A compound sentence joins two independent clauses with a coordinating conjunction.",
      wordBank: ["I", "was", "tired", "so", "slept", "because", "and"],
      questionText: "[blank] [blank] [blank], [blank] [blank] [blank]."
    }
  ]
};
