import { PracticeUnit } from "../types";

export const lessonsData: PracticeUnit[] = [
  {
    id: "l1",
    title: "Lesson 1: Traditional Arab Hospitality",
    description: "Learn about the customs and traditions of welcoming guests in Arab culture.",
    lessonContent: {
      type: 'listening',
      passage: "In Arab culture, hospitality is a deeply rooted tradition. When a guest arrives, they are often welcomed with Arabic coffee and dates. The coffee is served in small cups called 'finjan'. It is polite to accept at least one cup. The host usually stands while serving to show respect. This tradition is not just about food and drink; it is about making the guest feel like part of the family. Even in modern cities, these customs remain very important.",
      vocabulary: [
        { word: "Hospitality", definition: "The friendly and generous reception and entertainment of guests." },
        { word: "Tradition", definition: "A long-standing custom or belief passed down through generations." },
        { word: "Polite", definition: "Showing good manners and respect for others." },
        { word: "Respect", definition: "A feeling of deep admiration for someone or something." }
      ],
      warmUp: [
        "How do you welcome guests in your home?",
        "What is the most important thing to offer a guest?"
      ],
      learningStyleActivities: {
        visual: "Draw a picture of a traditional Arabic coffee set (Dallah and Finjan).",
        auditory: "Listen to the recording again and try to mimic the pronunciation of the word 'finjan'.",
        kinesthetic: "Role-play a scene where you welcome a guest into your home using traditional gestures."
      }
    },
    exercises: [
      {
        id: "l1-m1",
        category: "Matching",
        type: "matching",
        question: "Match the words with their meanings.",
        correctAnswer: "Hospitality-Reception, Finjan-Cup, Dallah-Pot, Dates-Fruit",
        explanation: "These are key terms from the listening passage.",
        matchingPairs: [
          { left: "Hospitality", right: "Reception of guests" },
          { left: "Finjan", right: "Small coffee cup" },
          { left: "Dallah", right: "Traditional coffee pot" },
          { left: "Dates", right: "Sweet desert fruit" }
        ]
      },
      {
        id: "l1-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Guests are often welcomed with Arabic _______ and dates.",
        wordBank: ["coffee", "tea", "juice", "water"],
        correctAnswer: "coffee",
        explanation: "The passage mentions coffee and dates as the primary welcome items."
      },
      {
        id: "l1-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the name of the small cup used for coffee?",
        options: ["Dallah", "Finjan", "Kabab", "Majlis"],
        correctAnswer: "Finjan",
        explanation: "The passage explicitly names the small cups as 'finjan'."
      },
      {
        id: "l1-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why does the host stand while serving?",
        options: ["To see better", "To show respect", "To be faster", "Because there are no chairs"],
        correctAnswer: "To show respect",
        explanation: "Standing while serving is a sign of respect in Arab hospitality."
      },
      {
        id: "l1-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is usually served alongside coffee?",
        options: ["Bread", "Dates", "Olives", "Cheese"],
        correctAnswer: "Dates",
        explanation: "Coffee and dates are the traditional pairing mentioned."
      },
      {
        id: "l1-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "Is hospitality still important in modern cities?",
        options: ["No, it's forgotten", "Only in villages", "Yes, it remains very important", "Only for old people"],
        correctAnswer: "Yes, it remains very important",
        explanation: "The passage states that these customs remain important even in modern cities."
      },
      {
        id: "l1-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "Accepting a cup of coffee is considered:",
        options: ["Rude", "Polite", "Optional", "Strange"],
        correctAnswer: "Polite",
        explanation: "The passage says it is polite to accept at least one cup."
      }
    ]
  },
  {
    id: "r1",
    title: "Lesson 1: The Arabian Horse",
    description: "Read about one of the most famous and beautiful horse breeds in the world.",
    lessonContent: {
      type: 'reading',
      passage: "The Arabian horse is one of the oldest and most recognizable horse breeds in the world. Originating from the Arabian Peninsula, these horses were bred by the Bedouin people for their speed, endurance, and intelligence. Arabian horses have a unique head shape and a high tail carriage. They were highly valued and often lived inside the tents with their owners to protect them from the harsh desert weather. Today, they are found all over the world and are famous for their beauty and friendly nature. They are often used in long-distance riding competitions because they can travel for many miles without getting tired.",
      vocabulary: [
        { word: "Endurance", definition: "The ability to keep doing something difficult or unpleasant for a long time." },
        { word: "Recognizable", definition: "Easy to identify or know." },
        { word: "Valued", definition: "Considered to be important or beneficial." },
        { word: "Harsh", definition: "Cruel or severe; difficult to live in." }
      ],
      warmUp: [
        "What do you know about horses?",
        "Have you ever seen an Arabian horse?"
      ],
      learningStyleActivities: {
        visual: "Find a picture of an Arabian horse and label its unique features like the head and tail.",
        auditory: "Read the passage aloud to a partner, focusing on clear pronunciation.",
        kinesthetic: "Gallop like a horse around the room to feel the energy and speed described."
      }
    },
    exercises: [
      {
        id: "r1-m1",
        category: "Matching",
        type: "matching",
        question: "Match the words with their meanings.",
        correctAnswer: "Endurance-Stamina, Bedouin-People, Desert-Place, Intelligence-Smartness",
        explanation: "These terms relate to the Arabian horse's history and traits.",
        matchingPairs: [
          { left: "Endurance", right: "Stamina/Long-lasting" },
          { left: "Bedouin", right: "Desert-dwelling people" },
          { left: "Desert", right: "Dry, sandy environment" },
          { left: "Intelligence", right: "Being smart or clever" }
        ]
      },
      {
        id: "r1-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Arabian horses were bred by the _______ people.",
        wordBank: ["Bedouin", "City", "Mountain", "Sea"],
        correctAnswer: "Bedouin",
        explanation: "The text states they were bred by the Bedouin people."
      },
      {
        id: "r1-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where did Arabian horses originate?",
        options: ["Europe", "Arabian Peninsula", "America", "Africa"],
        correctAnswer: "Arabian Peninsula",
        explanation: "The passage mentions they originate from the Arabian Peninsula."
      },
      {
        id: "r1-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why did they live inside tents?",
        options: ["To eat food", "To stay warm", "To protect them from harsh weather", "Because they were small"],
        correctAnswer: "To protect them from harsh weather",
        explanation: "The text says they lived in tents to be protected from harsh desert weather."
      },
      {
        id: "r1-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What are they famous for today?",
        options: ["Being angry", "Beauty and friendly nature", "Being slow", "Eating a lot"],
        correctAnswer: "Beauty and friendly nature",
        explanation: "The passage highlights their beauty and friendly nature as modern traits."
      },
      {
        id: "r1-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What type of competitions are they often used in?",
        options: ["Swimming", "Long-distance riding", "Jumping", "Racing in circles"],
        correctAnswer: "Long-distance riding",
        explanation: "Their endurance makes them suitable for long-distance riding."
      },
      {
        id: "r1-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "Which physical feature is unique to them?",
        options: ["Long ears", "Unique head shape and high tail", "Short legs", "Green eyes"],
        correctAnswer: "Unique head shape and high tail",
        explanation: "The passage mentions their unique head shape and high tail carriage."
      }
    ]
  },
  {
    id: "l2",
    title: "Lesson 2: The Grand Mosque of Cordoba",
    description: "Listen to a description of one of the most beautiful examples of Islamic architecture.",
    lessonContent: {
      type: 'listening',
      passage: "The Grand Mosque of Cordoba, located in Spain, is a masterpiece of Islamic architecture. It was built over many centuries, starting in the year 784. The most famous part of the mosque is the 'forest of columns'. There are over 800 columns made of jasper, onyx, and marble. They support beautiful red and white striped arches. These arches were inspired by the palm trees of the desert. Even though it is now a cathedral, people from all over the world visit it to see its original Islamic design. It shows the great skill and art of the people who built it long ago.",
      vocabulary: [
        { word: "Masterpiece", definition: "A work of outstanding artistry, skill, or workmanship." },
        { word: "Architecture", definition: "The art or practice of designing and constructing buildings." },
        { word: "Column", definition: "An upright pillar, typically cylindrical, supporting a structure." },
        { word: "Inspired", definition: "Filled with the urge or ability to do or feel something, especially to do something creative." }
      ],
      warmUp: [
        "Have you ever seen a very old building?",
        "What makes a building look beautiful to you?"
      ],
      learningStyleActivities: {
        visual: "Look at a photo of the red and white arches and try to paint or color a similar pattern.",
        auditory: "Listen for the names of the materials used for the columns (jasper, onyx, marble).",
        kinesthetic: "Stand tall like a column and imagine you are supporting a giant, beautiful arch."
      }
    },
    exercises: [
      {
        id: "l2-m1",
        category: "Matching",
        type: "matching",
        question: "Match the materials with the columns.",
        correctAnswer: "Jasper-Stone, Onyx-Gem, Marble-Rock, Arches-Curves",
        explanation: "These materials were used in the construction of the mosque.",
        matchingPairs: [
          { left: "Jasper", right: "Reddish stone" },
          { left: "Onyx", right: "Shiny black gem" },
          { left: "Marble", right: "Smooth white rock" },
          { left: "Arches", right: "Curved structures" }
        ]
      },
      {
        id: "l2-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The mosque has over 800 _______ made of jasper and marble.",
        wordBank: ["columns", "windows", "doors", "trees"],
        correctAnswer: "columns",
        explanation: "The 'forest of columns' is the most famous feature."
      },
      {
        id: "l2-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where is the Grand Mosque of Cordoba located?",
        options: ["Saudi Arabia", "Spain", "Egypt", "Morocco"],
        correctAnswer: "Spain",
        explanation: "The passage states it is located in Spain."
      },
      {
        id: "l2-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "When did the construction start?",
        options: ["1984", "784", "1084", "584"],
        correctAnswer: "784",
        explanation: "The construction began in the year 784."
      },
      {
        id: "l2-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What inspired the red and white arches?",
        options: ["Mountains", "Palm trees", "The sea", "Clouds"],
        correctAnswer: "Palm trees",
        explanation: "The arches were inspired by the palm trees of the desert."
      },
      {
        id: "l2-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the mosque used as today?",
        options: ["A museum", "A cathedral", "A school", "A library"],
        correctAnswer: "A cathedral",
        explanation: "The passage mentions it is now a cathedral."
      },
      {
        id: "l2-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "How many columns are there approximately?",
        options: ["100", "500", "800", "1000"],
        correctAnswer: "800",
        explanation: "There are over 800 columns in the mosque."
      }
    ]
  },
  {
    id: "r2",
    title: "Lesson 2: Dates: The Fruit of the Desert",
    description: "Read about the importance of dates in Arab culture and their health benefits.",
    lessonContent: {
      type: 'reading',
      passage: "Dates are often called the 'bread of the desert' because they are a vital food source in arid regions. For thousands of years, date palms have been grown across the Middle East. There are hundreds of varieties, such as Ajwa, Medjool, and Khalas. Dates are naturally sweet and packed with energy, fiber, and vitamins. In Arab culture, they are a symbol of hospitality and are always served to guests. They are also very important during the holy month of Ramadan, as many people break their fast by eating a few dates. The date palm tree is also useful; its leaves are used to make baskets and mats, and its trunk is used for building. It is truly a blessed tree.",
      vocabulary: [
        { word: "Vital", definition: "Absolutely necessary or important; essential." },
        { word: "Variety", definition: "A different form or type of something." },
        { word: "Symbol", definition: "A thing that represents or stands for something else." },
        { word: "Arid", definition: "Having little or no rain; too dry or barren to support vegetation." }
      ],
      warmUp: [
        "Do you like eating dates?",
        "How many types of dates do you know?"
      ],
      learningStyleActivities: {
        visual: "Create a chart showing the different parts of a date palm and what they are used for.",
        auditory: "Discuss with a friend why dates are a good snack for energy.",
        kinesthetic: "Try to weave a simple mat using paper strips to represent date palm leaves."
      }
    },
    exercises: [
      {
        id: "r2-m1",
        category: "Matching",
        type: "matching",
        question: "Match the date variety with its name.",
        correctAnswer: "Ajwa-Variety, Medjool-Variety, Khalas-Variety, Fiber-Nutrient",
        explanation: "These are common types of dates mentioned in the text.",
        matchingPairs: [
          { left: "Ajwa", right: "A type of date" },
          { left: "Medjool", right: "A type of date" },
          { left: "Khalas", right: "A type of date" },
          { left: "Fiber", right: "A healthy nutrient" }
        ]
      },
      {
        id: "r2-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Dates are often called the '_______ of the desert'.",
        wordBank: ["bread", "water", "sand", "gold"],
        correctAnswer: "bread",
        explanation: "The text uses this metaphor to show their importance as a food source."
      },
      {
        id: "r2-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why are dates important during Ramadan?",
        options: ["They are cheap", "They are used to break the fast", "They are only grown then", "They are colorful"],
        correctAnswer: "They are used to break the fast",
        explanation: "Many people break their fast with dates as mentioned in the passage."
      },
      {
        id: "r2-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What can be made from date palm leaves?",
        options: ["Clothes", "Baskets and mats", "Cars", "Shoes"],
        correctAnswer: "Baskets and mats",
        explanation: "The leaves are used for weaving baskets and mats."
      },
      {
        id: "r2-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What do dates provide to the body?",
        options: ["Only water", "Energy, fiber, and vitamins", "Nothing", "Only salt"],
        correctAnswer: "Energy, fiber, and vitamins",
        explanation: "Dates are packed with these healthy components."
      },
      {
        id: "r2-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the date palm a symbol of in Arab culture?",
        options: ["War", "Hospitality", "Speed", "Winter"],
        correctAnswer: "Hospitality",
        explanation: "Dates are a symbol of hospitality and are served to guests."
      },
      {
        id: "r2-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "How many varieties of dates are there approximately?",
        options: ["One", "Ten", "Hundreds", "Five"],
        correctAnswer: "Hundreds",
        explanation: "The passage states there are hundreds of varieties."
      }
    ]
  },
  {
    id: "l3",
    title: "Lesson 3: Coffee Culture in the Middle East",
    description: "Listen to the history and social importance of coffee in Arab countries.",
    lessonContent: {
      type: 'listening',
      passage: "Coffee has a long history in the Middle East, dating back to the 15th century. It was first discovered in Ethiopia but became very popular in Yemen and then across the Arab world. In the past, 'coffee houses' were places where people met to talk, listen to music, and play games. Today, serving coffee is a key part of social life. Arabic coffee, or 'Gahwa', is usually made with lightly roasted beans and flavored with cardamom. It is served without sugar. The way it is served is very specific: the server holds the pot in the left hand and the cup in the right. It is a beautiful tradition that brings people together.",
      vocabulary: [
        { word: "Roasted", definition: "Cooked by prolonged exposure to heat in an oven or over a fire." },
        { word: "Cardamom", definition: "A spice made from the seeds of several plants in the ginger family." },
        { word: "Social", definition: "Relating to society or its organization." },
        { word: "Specific", definition: "Clearly defined or identified." }
      ],
      warmUp: [
        "Do you like the smell of coffee?",
        "When do people usually drink coffee in your family?"
      ],
      learningStyleActivities: {
        visual: "Create a map showing the journey of coffee from Ethiopia to the Arab world.",
        auditory: "Listen to the sound of coffee being poured and try to describe it.",
        kinesthetic: "Practice the traditional way of holding the coffee pot and cup."
      }
    },
    exercises: [
      {
        id: "l3-m1",
        category: "Matching",
        type: "matching",
        question: "Match the coffee terms.",
        correctAnswer: "Gahwa-Coffee, Cardamom-Spice, Ethiopia-Origin, Yemen-Popularity",
        explanation: "These terms relate to the history and preparation of Arabic coffee.",
        matchingPairs: [
          { left: "Gahwa", right: "Arabic name for coffee" },
          { left: "Cardamom", right: "Flavoring spice" },
          { left: "Ethiopia", right: "Where coffee was discovered" },
          { left: "Yemen", right: "Where it became popular" }
        ]
      },
      {
        id: "l3-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Arabic coffee is often flavored with _______.",
        correctAnswer: "cardamom",
        explanation: "Cardamom is the traditional spice used in Gahwa."
      },
      {
        id: "l3-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "When does the history of coffee in the Middle East date back to?",
        options: ["20th century", "15th century", "10th century", "18th century"],
        correctAnswer: "15th century",
        explanation: "The passage mentions the 15th century."
      },
      {
        id: "l3-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where was coffee first discovered?",
        options: ["Yemen", "Ethiopia", "Brazil", "Turkey"],
        correctAnswer: "Ethiopia",
        explanation: "It was first discovered in Ethiopia."
      },
      {
        id: "l3-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "Is Arabic coffee usually served with sugar?",
        options: ["Yes, a lot", "Only sometimes", "No, without sugar", "Only with honey"],
        correctAnswer: "No, without sugar",
        explanation: "The passage states it is served without sugar."
      },
      {
        id: "l3-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "Which hand should hold the coffee pot?",
        options: ["Right hand", "Left hand", "Both hands", "It doesn't matter"],
        correctAnswer: "Left hand",
        explanation: "The server holds the pot in the left hand."
      },
      {
        id: "l3-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What were coffee houses used for in the past?",
        options: ["Sleeping", "Talking and playing games", "Working alone", "Exercise"],
        correctAnswer: "Talking and playing games",
        explanation: "They were social meeting places."
      }
    ]
  },
  {
    id: "r3",
    title: "Lesson 3: The Ancient City of Petra",
    description: "Read about the 'Rose City' carved into the red rocks of Jordan.",
    lessonContent: {
      type: 'reading',
      passage: "Petra is a famous archaeological site in Jordan's southwestern desert. It was the capital of the Nabataean Kingdom around 300 B.C. Petra is often called the 'Rose City' because of the color of the stone from which it is carved. The most famous building is 'The Treasury', which has a giant, beautiful front carved directly into the mountain. To reach the city, visitors must walk through a narrow canyon called the 'Siq'. Petra was a major trading center for silk and spices. For many years, it was hidden from the western world until it was rediscovered in 1812. Today, it is one of the New Seven Wonders of the World and attracts millions of tourists every year.",
      vocabulary: [
        { word: "Archaeological", definition: "Relating to the study of human history through the excavation of sites." },
        { word: "Carved", definition: "Cut into a hard material like stone or wood." },
        { word: "Canyon", definition: "A deep gorge, typically one with a river flowing through it." },
        { word: "Treasury", definition: "A place where treasure is kept." }
      ],
      warmUp: [
        "Have you ever seen a city carved into rocks?",
        "Why do you think people built cities in the desert?"
      ],
      learningStyleActivities: {
        visual: "Draw a picture of the narrow 'Siq' leading to the giant Treasury building.",
        auditory: "Imagine the sounds of camels and traders in the busy city of Petra long ago.",
        kinesthetic: "Build a model of a rock-carved building using clay or playdough."
      }
    },
    exercises: [
      {
        id: "r3-m1",
        category: "Matching",
        type: "matching",
        question: "Match the Petra terms.",
        correctAnswer: "Siq-Canyon, Treasury-Building, Nabataean-People, Jordan-Country",
        explanation: "These terms are central to the history and geography of Petra.",
        matchingPairs: [
          { left: "Siq", right: "Narrow canyon" },
          { left: "Treasury", right: "Most famous building" },
          { left: "Nabataean", right: "Ancient people of Petra" },
          { left: "Jordan", right: "Country where Petra is" }
        ]
      },
      {
        id: "r3-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Petra is often called the '_______ City'.",
        correctAnswer: "Rose",
        explanation: "The name comes from the pinkish-red color of the rocks."
      },
      {
        id: "r3-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "When was Petra the capital of the Nabataean Kingdom?",
        options: ["1900 A.D.", "300 B.C.", "500 A.D.", "1000 B.C."],
        correctAnswer: "300 B.C.",
        explanation: "The passage specifies around 300 B.C."
      },
      {
        id: "r3-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the 'Siq'?",
        options: ["A mountain", "A narrow canyon", "A river", "A palace"],
        correctAnswer: "A narrow canyon",
        explanation: "The Siq is the narrow entrance to the city."
      },
      {
        id: "r3-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What did traders sell in Petra?",
        options: ["Cars and phones", "Silk and spices", "Water and sand", "Books and pens"],
        correctAnswer: "Silk and spices",
        explanation: "Petra was a major center for trading silk and spices."
      },
      {
        id: "r3-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "When was Petra rediscovered?",
        options: ["1812", "1912", "1712", "2012"],
        correctAnswer: "1812",
        explanation: "It was rediscovered in 1812."
      },
      {
        id: "r3-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "Petra is one of the:",
        options: ["Oldest cities", "New Seven Wonders of the World", "Smallest sites", "Coldest places"],
        correctAnswer: "New Seven Wonders of the World",
        explanation: "It is recognized as one of the New Seven Wonders."
      }
    ]
  },
  {
    id: "l4",
    title: "Lesson 4: The Bedouin Way of Life",
    description: "Listen to how the Bedouin people lived in the desert for centuries.",
    lessonContent: {
      type: 'listening',
      passage: "The Bedouin are nomadic Arab people who have lived in the desert for thousands of years. The word 'Bedouin' comes from the Arabic word 'badawi', which means 'desert dweller'. Traditionally, they moved from place to place with their animals, like camels, sheep, and goats, looking for water and grass. They lived in tents made of black goat hair, which were cool in the summer and warm in the winter. Bedouin culture is famous for its poetry, storytelling, and hospitality. Even though many Bedouin now live in modern houses, they still keep their traditions alive and are very proud of their desert heritage.",
      vocabulary: [
        { word: "Nomadic", definition: "Living the life of a nomad; wandering." },
        { word: "Dweller", definition: "A person or animal that lives in a specified place." },
        { word: "Heritage", definition: "Property that is or may be inherited; an inheritance." },
        { word: "Traditionally", definition: "In a way that follows long-standing customs." }
      ],
      warmUp: [
        "What would it be like to live in a tent?",
        "Why are camels important in the desert?"
      ],
      learningStyleActivities: {
        visual: "Draw a Bedouin tent and show the animals that live nearby.",
        auditory: "Listen to a traditional Bedouin poem or song if available.",
        kinesthetic: "Imagine you are packing up a tent to move to a new place in the desert."
      }
    },
    exercises: [
      {
        id: "l4-m1",
        category: "Matching",
        type: "matching",
        question: "Match the Bedouin terms.",
        correctAnswer: "Badawi-Dweller, Nomadic-Wandering, Goat hair-Tent, Camel-Animal",
        explanation: "These terms describe the Bedouin lifestyle.",
        matchingPairs: [
          { left: "Badawi", right: "Desert dweller" },
          { left: "Nomadic", right: "Moving from place to place" },
          { left: "Goat hair", right: "Material for tents" },
          { left: "Camel", right: "Desert animal" }
        ]
      },
      {
        id: "l4-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Bedouin traditionally lived in _______ made of black goat hair.",
        correctAnswer: "tents",
        explanation: "Tents were their portable homes."
      },
      {
        id: "l4-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does the word 'badawi' mean?",
        options: ["City person", "Desert dweller", "Mountain climber", "Sea traveler"],
        correctAnswer: "Desert dweller",
        explanation: "The passage explains the meaning of the word."
      },
      {
        id: "l4-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why did the Bedouin move from place to place?",
        options: ["To find gold", "To look for water and grass", "To go to school", "To visit friends"],
        correctAnswer: "To look for water and grass",
        explanation: "They moved to find resources for their animals."
      },
      {
        id: "l4-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is Bedouin culture famous for?",
        options: ["Video games", "Poetry and storytelling", "Swimming", "Painting"],
        correctAnswer: "Poetry and storytelling",
        explanation: "These are key cultural elements mentioned."
      },
      {
        id: "l4-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "Are Bedouin tents warm in the winter?",
        options: ["No, they are cold", "Yes, they are warm", "Only if they have heaters", "They don't use tents in winter"],
        correctAnswer: "Yes, they are warm",
        explanation: "The passage says they are warm in winter and cool in summer."
      },
      {
        id: "l4-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "Do all Bedouin still live in tents today?",
        options: ["Yes, all of them", "No, many live in modern houses", "Only the children", "Only in the summer"],
        correctAnswer: "No, many live in modern houses",
        explanation: "The passage mentions many now live in modern houses."
      }
    ]
  },
  {
    id: "r4",
    title: "Lesson 4: Modern Cities: Dubai and Doha",
    description: "Read about the rapid growth and amazing buildings in modern Arab cities.",
    lessonContent: {
      type: 'reading',
      passage: "In the last 50 years, cities like Dubai and Doha have changed from small fishing villages into world-class modern cities. Dubai is famous for the Burj Khalifa, which is the tallest building in the world. It also has giant shopping malls and man-made islands like the Palm Jumeirah. Doha, the capital of Qatar, is known for its beautiful skyline and the Museum of Islamic Art. Both cities have hosted major international events, like the World Cup and Expo. These cities combine modern technology with traditional Arab culture. They are centers for business, tourism, and innovation, attracting people from every corner of the globe.",
      vocabulary: [
        { word: "Innovation", definition: "The action or process of innovating; a new method, idea, product, etc." },
        { word: "Skyline", definition: "An outline of land and buildings defined against the sky." },
        { word: "World-class", definition: "Being of the highest quality or standard in the world." },
        { word: "Hosted", definition: "Acted as host to an event or person." }
      ],
      warmUp: [
        "Have you ever visited a very big city?",
        "What is the tallest building you have ever seen?"
      ],
      learningStyleActivities: {
        visual: "Draw a comparison between a small fishing village and a modern city with skyscrapers.",
        auditory: "Discuss with a partner which modern building you find most interesting and why.",
        kinesthetic: "Use blocks or boxes to build your own version of a modern city skyline."
      }
    },
    exercises: [
      {
        id: "r4-m1",
        category: "Matching",
        type: "matching",
        question: "Match the city with its feature.",
        correctAnswer: "Dubai-Burj Khalifa, Doha-Museum of Islamic Art, Qatar-Country, UAE-Country",
        explanation: "These features and countries are associated with the cities in the text.",
        matchingPairs: [
          { left: "Dubai", right: "Burj Khalifa" },
          { left: "Doha", right: "Museum of Islamic Art" },
          { left: "Qatar", right: "Country of Doha" },
          { left: "UAE", right: "Country of Dubai" }
        ]
      },
      {
        id: "r4-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The _______ is the tallest building in the world.",
        correctAnswer: "Burj Khalifa",
        explanation: "The Burj Khalifa holds this world record."
      },
      {
        id: "r4-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What were Dubai and Doha 50 years ago?",
        options: ["Big cities", "Small fishing villages", "Forests", "Mountains"],
        correctAnswer: "Small fishing villages",
        explanation: "The passage describes their humble beginnings."
      },
      {
        id: "r4-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the Palm Jumeirah?",
        options: ["A tall building", "A man-made island", "A large park", "A desert"],
        correctAnswer: "A man-made island",
        explanation: "It is a famous man-made island in Dubai."
      },
      {
        id: "r4-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "Doha is the capital of which country?",
        options: ["Saudi Arabia", "Qatar", "Kuwait", "Oman"],
        correctAnswer: "Qatar",
        explanation: "Doha is the capital of Qatar."
      },
      {
        id: "r4-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What do these cities combine?",
        options: ["Only technology", "Only tradition", "Technology and traditional culture", "Nothing"],
        correctAnswer: "Technology and traditional culture",
        explanation: "The passage highlights this combination."
      },
      {
        id: "r4-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What major event did Qatar host recently?",
        options: ["The Olympics", "The World Cup", "The Oscars", "The Super Bowl"],
        correctAnswer: "The World Cup",
        explanation: "Qatar hosted the FIFA World Cup."
      }
    ]
  },
  {
    id: "l5",
    title: "Lesson 5: Traditional Souqs (Markets)",
    description: "Listen to the sights, sounds, and smells of a traditional Arab market.",
    lessonContent: {
      type: 'listening',
      passage: "A souq is a traditional Arab marketplace where people have traded for centuries. When you enter a souq, you are immediately hit by the smell of exotic spices like saffron, cumin, and cinnamon. You can hear the sounds of shopkeepers calling out to customers and the clinking of metal as craftsmen work on copper pots. Souqs are often organized by what they sell; one area might be for gold, another for textiles, and another for perfumes. It is a place where you must bargain to get the best price. Souqs are not just for shopping; they are social centers where people meet to drink tea and share news.",
      vocabulary: [
        { word: "Exotic", definition: "Originating in or characteristic of a distant foreign country." },
        { word: "Craftsmen", definition: "A person who is skilled in a particular craft." },
        { word: "Bargain", definition: "Negotiate the terms and conditions of a transaction." },
        { word: "Textiles", definition: "A type of cloth or woven fabric." }
      ],
      warmUp: [
        "Do you prefer shopping in a mall or a traditional market?",
        "Have you ever tried to bargain for a lower price?"
      ],
      learningStyleActivities: {
        visual: "Create a collage of items you might find in a souq (spices, gold, rugs).",
        auditory: "Record yourself 'selling' an item to a friend using persuasive language.",
        kinesthetic: "Set up a mini-market in the classroom and practice bargaining with 'play money'."
      }
    },
    exercises: [
      {
        id: "l5-m1",
        category: "Matching",
        type: "matching",
        question: "Match the souq items with their categories.",
        correctAnswer: "Saffron-Spice, Copper-Metal, Silk-Textile, Oud-Perfume",
        explanation: "These are common items found in different sections of a souq.",
        matchingPairs: [
          { left: "Saffron", right: "Expensive spice" },
          { left: "Copper", right: "Metal for pots" },
          { left: "Silk", right: "Soft textile" },
          { left: "Oud", right: "Traditional perfume" }
        ]
      },
      {
        id: "l5-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "In a souq, you must _______ to get the best price.",
        correctAnswer: "bargain",
        explanation: "Bargaining is a key part of the souq experience."
      },
      {
        id: "l5-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is a 'souq'?",
        options: ["A school", "A traditional marketplace", "A hospital", "A park"],
        correctAnswer: "A traditional marketplace",
        explanation: "The passage defines a souq as a marketplace."
      },
      {
        id: "l5-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How are souqs usually organized?",
        options: ["By color", "By what they sell", "By size", "They are not organized"],
        correctAnswer: "By what they sell",
        explanation: "Souqs are often divided into sections like gold, textiles, etc."
      },
      {
        id: "l5-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What smells might you encounter in a souq?",
        options: ["Exotic spices", "Fresh rain", "New cars", "Burnt toast"],
        correctAnswer: "Exotic spices",
        explanation: "Spices like saffron and cinnamon are mentioned."
      },
      {
        id: "l5-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What do craftsmen work on in the souq?",
        options: ["Computers", "Copper pots", "Wooden toys", "Glass bottles"],
        correctAnswer: "Copper pots",
        explanation: "The clinking of metal from craftsmen is a common sound."
      },
      {
        id: "l5-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "Besides shopping, what are souqs used for?",
        options: ["Sleeping", "Social centers for tea and news", "Exercise", "Quiet study"],
        correctAnswer: "Social centers for tea and news",
        explanation: "Souqs are important social meeting places."
      }
    ]
  },
  {
    id: "r5",
    title: "Lesson 5: The Importance of Family in Arab Society",
    description: "Read about the central role of family and extended family in Arab culture.",
    lessonContent: {
      type: 'reading',
      passage: "In Arab society, family is the most important part of life. It is not just about parents and children, but also includes grandparents, aunts, uncles, and cousins. This is called the 'extended family'. Family members often live close to each other and meet frequently for meals and celebrations. There is a strong sense of loyalty and support among family members. Respect for elders is a key value; younger people often seek advice from their grandparents. Decisions are often made together as a group. This close-knit structure provides a strong safety net and a sense of belonging for everyone in the family.",
      vocabulary: [
        { word: "Extended", definition: "Including more than the primary members." },
        { word: "Loyalty", definition: "A strong feeling of support or allegiance." },
        { word: "Elders", definition: "People who are older, especially those with authority." },
        { word: "Close-knit", definition: "Bound together by strong relationships and common interests." }
      ],
      warmUp: [
        "How many people are in your extended family?",
        "Who is the person you respect most in your family?"
      ],
      learningStyleActivities: {
        visual: "Draw a family tree including as many extended family members as you can.",
        auditory: "Interview an older family member about their childhood and record their stories.",
        kinesthetic: "Plan a mock family gathering and decide what traditional food you would serve."
      }
    },
    exercises: [
      {
        id: "r5-m1",
        category: "Matching",
        type: "matching",
        question: "Match the family roles.",
        correctAnswer: "Grandparents-Elders, Cousins-Extended, Parents-Nuclear, Loyalty-Support",
        explanation: "These terms describe family structures and values.",
        matchingPairs: [
          { left: "Grandparents", right: "Respected elders" },
          { left: "Cousins", right: "Part of extended family" },
          { left: "Parents", right: "Primary family members" },
          { left: "Loyalty", right: "Strong support" }
        ]
      },
      {
        id: "r5-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Respect for _______ is a key value in Arab culture.",
        correctAnswer: "elders",
        explanation: "Elders are highly respected and sought for advice."
      },
      {
        id: "r5-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does 'extended family' include?",
        options: ["Only parents", "Only children", "Grandparents, aunts, uncles, and cousins", "Only friends"],
        correctAnswer: "Grandparents, aunts, uncles, and cousins",
        explanation: "The passage defines extended family as including these members."
      },
      {
        id: "r5-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How often do family members usually meet?",
        options: ["Once a year", "Frequently for meals and celebrations", "Never", "Only on birthdays"],
        correctAnswer: "Frequently for meals and celebrations",
        explanation: "Frequent meetings are a hallmark of Arab family life."
      },
      {
        id: "r5-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "Who do younger people often seek advice from?",
        options: ["Strangers", "Their grandparents", "The internet", "Only themselves"],
        correctAnswer: "Their grandparents",
        explanation: "Grandparents are valued for their wisdom and advice."
      },
      {
        id: "r5-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "How are decisions often made in the family?",
        options: ["By one person only", "Together as a group", "By a computer", "They are never made"],
        correctAnswer: "Together as a group",
        explanation: "Group decision-making is common in close-knit families."
      },
      {
        id: "r5-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does the close-knit structure provide?",
        options: ["Stress", "A sense of belonging and a safety net", "Nothing", "A lot of work"],
        correctAnswer: "A sense of belonging and a safety net",
        explanation: "The structure supports and protects its members."
      }
    ]
  },
  {
    id: "l6",
    title: "Lesson 6: The History of Arabic Calligraphy",
    description: "Listen to the art of beautiful writing and its importance in Islamic culture.",
    lessonContent: {
      type: 'listening',
      passage: "Arabic calligraphy is the artistic practice of handwriting and calligraphy based on the Arabic alphabet. It is highly respected in the Arab world because it was used to write the Holy Quran. Calligraphers use special pens called 'qalam', which are often made from dried reeds or bamboo. The ink is also special and can last for hundreds of years. There are many different styles of calligraphy, such as 'Kufic', which is very geometric, and 'Naskh', which is more rounded and easier to read. Today, calligraphy is not just in books; it is used in architecture, modern art, and even fashion. It is a way to express beauty through words.",
      vocabulary: [
        { word: "Calligraphy", definition: "Decorative handwriting or handwritten lettering." },
        { word: "Alphabet", definition: "A set of letters or symbols in a fixed order used to represent the basic sounds of a language." },
        { word: "Geometric", definition: "Characterized by or decorated with regular lines and shapes." },
        { word: "Express", definition: "Convey a thought or feeling in words or by gestures and conduct." }
      ],
      warmUp: [
        "Do you have good handwriting?",
        "Have you ever seen beautiful writing on a building or in a book?"
      ],
      learningStyleActivities: {
        visual: "Look at examples of Kufic and Naskh styles and identify the differences.",
        auditory: "Listen to a calligrapher explain the focus and patience needed for their art.",
        kinesthetic: "Try to write your name using a wide-tipped marker to mimic a calligraphy pen."
      }
    },
    exercises: [
      {
        id: "l6-m1",
        category: "Matching",
        type: "matching",
        question: "Match the calligraphy terms.",
        correctAnswer: "Qalam-Pen, Kufic-Geometric, Naskh-Rounded, Reed-Material",
        explanation: "These terms describe the tools and styles of Arabic calligraphy.",
        matchingPairs: [
          { left: "Qalam", right: "Calligraphy pen" },
          { left: "Kufic", right: "Geometric style" },
          { left: "Naskh", right: "Rounded style" },
          { left: "Reed", right: "Material for pens" }
        ]
      },
      {
        id: "l6-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Calligraphers use special pens called _______.",
        correctAnswer: "qalam",
        explanation: "The qalam is the traditional tool for calligraphy."
      },
      {
        id: "l6-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why is Arabic calligraphy highly respected?",
        options: ["It is easy", "It was used to write the Holy Quran", "It is colorful", "It is new"],
        correctAnswer: "It was used to write the Holy Quran",
        explanation: "Its religious significance makes it highly valued."
      },
      {
        id: "l6-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What are 'qalam' pens often made from?",
        options: ["Plastic", "Dried reeds or bamboo", "Metal", "Glass"],
        correctAnswer: "Dried reeds or bamboo",
        explanation: "Natural materials are traditionally used for the pens."
      },
      {
        id: "l6-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "Which style is known for being very geometric?",
        options: ["Naskh", "Kufic", "Thuluth", "Diwani"],
        correctAnswer: "Kufic",
        explanation: "Kufic is the oldest and most geometric style."
      },
      {
        id: "l6-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where can you see calligraphy today besides books?",
        options: ["Only in museums", "Architecture, modern art, and fashion", "Nowhere", "Only on TV"],
        correctAnswer: "Architecture, modern art, and fashion",
        explanation: "Calligraphy has many modern applications."
      },
      {
        id: "l6-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the 'Naskh' style known for?",
        options: ["Being hard to read", "Being rounded and easier to read", "Using only red ink", "Being very small"],
        correctAnswer: "Being rounded and easier to read",
        explanation: "Naskh is a more practical and legible style."
      }
    ]
  },
  {
    id: "r6",
    title: "Lesson 6: The Nile River: Life in Egypt",
    description: "Read about the longest river in the world and its importance to Egypt.",
    lessonContent: {
      type: 'reading',
      passage: "The Nile River is the longest river in the world, flowing through eleven countries in Africa, including Egypt. For thousands of years, the Nile has been the lifeblood of Egypt. Most of the people in Egypt live along the banks of the river because the rest of the country is mostly desert. Every year, the river used to flood, leaving behind rich, black soil that was perfect for farming. Today, the Aswan High Dam controls the water. The Nile provides water for drinking, farming, and electricity. It is also a popular place for tourists to take boat trips on traditional wooden boats called 'feluccas'. Without the Nile, life in Egypt would be impossible.",
      vocabulary: [
        { word: "Lifeblood", definition: "A factor or force which gives something its vitality and strength." },
        { word: "Flood", definition: "An overflow of a large amount of water beyond its normal limits." },
        { word: "Electricity", definition: "A form of energy resulting from the existence of charged particles." },
        { word: "Felucca", definition: "A traditional wooden sailing boat used on the Nile and Red Sea." }
      ],
      warmUp: [
        "What is the biggest river you have ever seen?",
        "Why do people like to live near water?"
      ],
      learningStyleActivities: {
        visual: "Draw a map of Egypt showing the Nile River and the major cities along its banks.",
        auditory: "Listen to the sound of water flowing and imagine you are on a felucca.",
        kinesthetic: "Make a small paper boat and see if it can float in a bowl of water."
      }
    },
    exercises: [
      {
        id: "r6-m1",
        category: "Matching",
        type: "matching",
        question: "Match the Nile terms.",
        correctAnswer: "Felucca-Boat, Aswan-Dam, Soil-Farming, Africa-Continent",
        explanation: "These terms relate to the Nile's geography and utility.",
        matchingPairs: [
          { left: "Felucca", right: "Traditional boat" },
          { left: "Aswan", right: "Location of the dam" },
          { left: "Soil", right: "Rich earth for farming" },
          { left: "Africa", right: "Continent of the Nile" }
        ]
      },
      {
        id: "r6-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Traditional wooden boats on the Nile are called _______.",
        correctAnswer: "feluccas",
        explanation: "Feluccas are the iconic boats of the Nile."
      },
      {
        id: "r6-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "How many countries does the Nile flow through?",
        options: ["One", "Five", "Eleven", "Twenty"],
        correctAnswer: "Eleven",
        explanation: "The passage states it flows through eleven countries."
      },
      {
        id: "r6-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why do most people in Egypt live near the Nile?",
        options: ["They like swimming", "The rest of the country is desert", "It is colder there", "They like the boats"],
        correctAnswer: "The rest of the country is desert",
        explanation: "The Nile provides the only fertile land in a desert country."
      },
      {
        id: "r6-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What used to happen every year before the dam was built?",
        options: ["The river dried up", "The river flooded", "The river turned blue", "The river froze"],
        correctAnswer: "The river flooded",
        explanation: "Annual flooding provided rich soil for farming."
      },
      {
        id: "r6-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does the Aswan High Dam provide?",
        options: ["Only food", "Water and electricity", "Only sand", "Cars"],
        correctAnswer: "Water and electricity",
        explanation: "The dam is used for water control and power generation."
      },
      {
        id: "r6-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the Nile often called for Egypt?",
        options: ["The lifeblood", "The big water", "The blue line", "The desert ender"],
        correctAnswer: "The lifeblood",
        explanation: "The passage uses this term to show its vital importance."
      }
    ]
  },
  {
    id: "l7",
    title: "Lesson 7: Traditional Arab Music and Instruments",
    description: "Listen to the unique sounds and instruments of the Arab world.",
    lessonContent: {
      type: 'listening',
      passage: "Arab music is known for its beautiful melodies and unique instruments. One of the most famous instruments is the 'Oud', which is a pear-shaped string instrument similar to a lute. Another important instrument is the 'Qanun', which is a flat, stringed instrument played with the fingers. For rhythm, musicians use the 'Darbuka', a small drum held under the arm. Arab music often uses 'Maqams', which are special scales that give the music its emotional sound. Music is a big part of celebrations like weddings and festivals, bringing joy and energy to everyone who listens.",
      vocabulary: [
        { word: "Melody", definition: "A sequence of single notes that is musically satisfying." },
        { word: "Rhythm", definition: "A strong, regular, repeated pattern of movement or sound." },
        { word: "Emotional", definition: "Arousing or characterized by intense feeling." },
        { word: "Festival", definition: "A day or period of celebration, typically a religious one." }
      ],
      warmUp: [
        "What kind of music do you like?",
        "Have you ever seen someone play a traditional instrument?"
      ],
      learningStyleActivities: {
        visual: "Look at pictures of the Oud, Qanun, and Darbuka and notice their shapes.",
        auditory: "Listen to a short clip of Arab music and try to identify the drum beat.",
        kinesthetic: "Clap along to a rhythmic beat to feel the energy of the Darbuka."
      }
    },
    exercises: [
      {
        id: "l7-m1",
        category: "Matching",
        type: "matching",
        question: "Match the instruments with their types.",
        correctAnswer: "Oud-Strings, Darbuka-Drum, Qanun-Flat Strings, Maqam-Scale",
        explanation: "These are the main instruments and concepts in Arab music.",
        matchingPairs: [
          { left: "Oud", right: "Pear-shaped strings" },
          { left: "Darbuka", right: "Rhythm drum" },
          { left: "Qanun", right: "Flat stringed instrument" },
          { left: "Maqam", right: "Musical scale" }
        ]
      },
      {
        id: "l7-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The _______ is a pear-shaped string instrument.",
        correctAnswer: "Oud",
        explanation: "The Oud is one of the most iconic Arab instruments."
      },
      {
        id: "l7-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the 'Oud' similar to?",
        options: ["A piano", "A lute", "A flute", "A trumpet"],
        correctAnswer: "A lute",
        explanation: "The passage compares the Oud to a lute."
      },
      {
        id: "l7-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How is the 'Qanun' played?",
        options: ["With a bow", "With the fingers", "With sticks", "By blowing into it"],
        correctAnswer: "With the fingers",
        explanation: "The Qanun is a plucked string instrument."
      },
      {
        id: "l7-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the 'Darbuka' used for?",
        options: ["Melody", "Rhythm", "Singing", "Dancing"],
        correctAnswer: "Rhythm",
        explanation: "The Darbuka is a percussion instrument used for rhythm."
      },
      {
        id: "l7-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What are 'Maqams'?",
        options: ["Musical instruments", "Special scales", "Types of dances", "Famous singers"],
        correctAnswer: "Special scales",
        explanation: "Maqams are the melodic modes used in Arab music."
      },
      {
        id: "l7-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "When is music often played in Arab culture?",
        options: ["Only when sleeping", "Weddings and festivals", "Only in school", "Never"],
        correctAnswer: "Weddings and festivals",
        explanation: "Music is central to these celebrations."
      }
    ]
  },
  {
    id: "r7",
    title: "Lesson 7: The Cedar Trees of Lebanon",
    description: "Read about the famous trees that are a symbol of Lebanon.",
    lessonContent: {
      type: 'reading',
      passage: "The Cedar of Lebanon is a beautiful evergreen tree that grows in the mountains of Lebanon. These trees are very famous and have been used for thousands of years. In ancient times, the wood was used to build temples and ships because it is very strong and smells wonderful. The cedar tree is so important that it is on the national flag of Lebanon. Some of the trees are over 1,000 years old! Today, the 'Cedars of God' forest is a protected site. People visit the mountains to see these giant trees and enjoy the fresh air. The cedar tree is a symbol of strength, eternity, and peace for the Lebanese people.",
      vocabulary: [
        { word: "Evergreen", definition: "A plant that has leaves throughout the year that are always green." },
        { word: "Ancient", definition: "Belonging to the very distant past and no longer in existence." },
        { word: "Eternity", definition: "Infinite or unending time." },
        { word: "Protected", definition: "Kept safe from harm or injury." }
      ],
      warmUp: [
        "What is your favorite type of tree?",
        "Why do countries put symbols on their flags?"
      ],
      learningStyleActivities: {
        visual: "Draw the flag of Lebanon and explain why the cedar tree is in the center.",
        auditory: "Listen to a story about why the cedar tree is a symbol of strength.",
        kinesthetic: "Collect some leaves from a local tree and notice their shape and smell."
      }
    },
    exercises: [
      {
        id: "r7-m1",
        category: "Matching",
        type: "matching",
        question: "Match the cedar terms.",
        correctAnswer: "Evergreen-Green, Flag-Symbol, Mountains-Location, Ancient-Old",
        explanation: "These terms describe the cedar tree and its significance.",
        matchingPairs: [
          { left: "Evergreen", right: "Always green" },
          { left: "Flag", right: "National symbol" },
          { left: "Mountains", right: "Where they grow" },
          { left: "Ancient", right: "Very old" }
        ]
      },
      {
        id: "r7-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The cedar tree is on the national _______ of Lebanon.",
        correctAnswer: "flag",
        explanation: "The cedar is the central symbol on the Lebanese flag."
      },
      {
        id: "r7-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where do cedar trees grow in Lebanon?",
        options: ["In the desert", "In the mountains", "By the sea", "In the city"],
        correctAnswer: "In the mountains",
        explanation: "They are mountain-dwelling trees."
      },
      {
        id: "r7-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What was cedar wood used for in ancient times?",
        options: ["Making paper", "Building temples and ships", "Cooking food", "Making clothes"],
        correctAnswer: "Building temples and ships",
        explanation: "Its strength made it ideal for construction."
      },
      {
        id: "r7-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "How old can some cedar trees be?",
        options: ["10 years", "100 years", "Over 1,000 years", "50 years"],
        correctAnswer: "Over 1,000 years",
        explanation: "The passage mentions some are over a millennium old."
      },
      {
        id: "r7-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the 'Cedars of God'?",
        options: ["A mountain", "A protected forest", "A river", "A city"],
        correctAnswer: "A protected forest",
        explanation: "It is a famous protected site for these trees."
      },
      {
        id: "r7-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does the cedar tree symbolize?",
        options: ["Speed and power", "Strength, eternity, and peace", "Winter and cold", "Money and wealth"],
        correctAnswer: "Strength, eternity, and peace",
        explanation: "These are the symbolic meanings listed in the text."
      }
    ]
  },
  {
    id: "l8",
    title: "Lesson 8: The Pearl Diving Heritage",
    description: "Listen to the history of pearl diving in the Arabian Gulf before the discovery of oil.",
    lessonContent: {
      type: 'listening',
      passage: "Before oil was discovered, pearl diving was the main industry in the Arabian Gulf. For hundreds of years, brave divers would go out to sea for months at a time. They would dive deep into the water without any modern equipment, holding their breath for up to two minutes. They used a small clip on their nose and a heavy stone to help them sink quickly. They collected oysters from the seabed, hoping to find a beautiful pearl inside. It was a very difficult and dangerous job, but it was a vital part of the economy and culture. Today, pearl diving is remembered through songs, stories, and festivals.",
      vocabulary: [
        { word: "Industry", definition: "Economic activity concerned with the processing of raw materials and manufacture of goods in factories." },
        { word: "Equipment", definition: "The necessary items for a particular purpose." },
        { word: "Economy", definition: "The wealth and resources of a country or region." },
        { word: "Dangerous", definition: "Able or likely to cause harm or injury." }
      ],
      warmUp: [
        "Have you ever tried to hold your breath underwater?",
        "What do you think is inside an oyster?"
      ],
      learningStyleActivities: {
        visual: "Draw a picture of a pearl diver with his nose clip and collection bag.",
        auditory: "Listen to a traditional pearl diving song (Nahma) and feel the rhythm.",
        kinesthetic: "Try to hold your breath for 30 seconds (safely!) to understand the challenge divers faced."
      }
    },
    exercises: [
      {
        id: "l8-m1",
        category: "Matching",
        type: "matching",
        question: "Match the pearl diving terms.",
        correctAnswer: "Oyster-Shell, Pearl-Gem, Stone-Weight, Nose clip-Tool",
        explanation: "These terms describe the tools and goals of pearl diving.",
        matchingPairs: [
          { left: "Oyster", right: "Shell that holds pearls" },
          { left: "Pearl", right: "Valuable gem" },
          { left: "Stone", right: "Used to sink quickly" },
          { left: "Nose clip", right: "Used to hold breath" }
        ]
      },
      {
        id: "l8-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Divers used a heavy _______ to help them sink quickly.",
        correctAnswer: "stone",
        explanation: "The stone acted as a weight for the descent."
      },
      {
        id: "l8-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What was the main industry in the Gulf before oil?",
        options: ["Farming", "Pearl diving", "Fishing", "Trading gold"],
        correctAnswer: "Pearl diving",
        explanation: "Pearl diving was the primary economic activity."
      },
      {
        id: "l8-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How long could divers hold their breath?",
        options: ["10 minutes", "Up to two minutes", "30 seconds", "One hour"],
        correctAnswer: "Up to two minutes",
        explanation: "The passage mentions they could hold it for up to two minutes."
      },
      {
        id: "l8-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What did they use to keep water out of their nose?",
        options: ["A mask", "A small clip", "Their fingers", "Nothing"],
        correctAnswer: "A small clip",
        explanation: "A nose clip was a standard tool."
      },
      {
        id: "l8-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where did they find the oysters?",
        options: ["On the beach", "On the seabed", "In the trees", "In the mountains"],
        correctAnswer: "On the seabed",
        explanation: "Oysters live on the floor of the sea."
      },
      {
        id: "l8-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "How is pearl diving remembered today?",
        options: ["It is forgotten", "Through songs, stories, and festivals", "Only in books", "Only by old people"],
        correctAnswer: "Through songs, stories, and festivals",
        explanation: "It remains a key part of cultural heritage."
      }
    ]
  },
  {
    id: "r8",
    title: "Lesson 8: The Great Pyramids of Giza",
    description: "Read about the amazing ancient structures built in Egypt.",
    lessonContent: {
      type: 'reading',
      passage: "The Great Pyramids of Giza are some of the most famous buildings in the world. Located near Cairo, Egypt, they were built over 4,500 years ago as tombs for the Pharaohs. The largest one is the Great Pyramid of Khufu. It was built using millions of giant stone blocks, each weighing several tons. Scientists are still not exactly sure how the ancient Egyptians moved these heavy stones without modern machines. Near the pyramids, you can also see the Great Sphinx, a giant statue with the body of a lion and the head of a human. The pyramids are a symbol of the incredible power and knowledge of the ancient Egyptian civilization.",
      vocabulary: [
        { word: "Pharaoh", definition: "A ruler in ancient Egypt." },
        { word: "Tomb", definition: "An enclosure for a corpse or corpses, typically one hollowed out from rock or earth." },
        { word: "Civilization", definition: "The stage of human social and cultural development and organization that is considered most advanced." },
        { word: "Statue", definition: "A carved or cast figure of a person or animal, especially one that is life-size or larger." }
      ],
      warmUp: [
        "What do you know about ancient Egypt?",
        "How do you think people moved giant stones long ago?"
      ],
      learningStyleActivities: {
        visual: "Draw a pyramid and the Sphinx, and label the different parts.",
        auditory: "Listen to a documentary clip about how the pyramids were built.",
        kinesthetic: "Try to build a pyramid shape using sugar cubes or small blocks."
      }
    },
    exercises: [
      {
        id: "r8-m1",
        category: "Matching",
        type: "matching",
        question: "Match the pyramid terms.",
        correctAnswer: "Khufu-Pharaoh, Sphinx-Statue, Cairo-City, Giza-Location",
        explanation: "These terms relate to the pyramids and their surroundings.",
        matchingPairs: [
          { left: "Khufu", right: "Pharaoh of the Great Pyramid" },
          { left: "Sphinx", right: "Lion-bodied statue" },
          { left: "Cairo", right: "Nearby city" },
          { left: "Giza", right: "Location of the pyramids" }
        ]
      },
      {
        id: "r8-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The pyramids were built as _______ for the Pharaohs.",
        correctAnswer: "tombs",
        explanation: "They were designed as final resting places for rulers."
      },
      {
        id: "r8-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "How long ago were the pyramids built?",
        options: ["1,000 years", "4,500 years", "500 years", "10,000 years"],
        correctAnswer: "4,500 years",
        explanation: "The passage specifies over 4,500 years ago."
      },
      {
        id: "r8-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Which is the largest pyramid?",
        options: ["Pyramid of Giza", "Great Pyramid of Khufu", "Pyramid of Cairo", "The Sphinx"],
        correctAnswer: "Great Pyramid of Khufu",
        explanation: "Khufu's pyramid is the largest of the three."
      },
      {
        id: "r8-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the Sphinx?",
        options: ["A pyramid", "A statue with a lion's body and human head", "A river", "A mountain"],
        correctAnswer: "A statue with a lion's body and human head",
        explanation: "The passage describes the Sphinx's unique form."
      },
      {
        id: "r8-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What were the pyramids made of?",
        options: ["Wood", "Giant stone blocks", "Bricks", "Metal"],
        correctAnswer: "Giant stone blocks",
        explanation: "Millions of stone blocks were used in construction."
      },
      {
        id: "r8-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What do the pyramids symbolize?",
        options: ["Modern technology", "Ancient power and knowledge", "Winter", "The sea"],
        correctAnswer: "Ancient power and knowledge",
        explanation: "They represent the achievements of ancient Egypt."
      }
    ]
  },
  {
    id: "l9",
    title: "Lesson 9: Traditional Arab Dress (Thobe and Abaya)",
    description: "Listen to the different types of traditional clothing worn in Arab countries.",
    lessonContent: {
      type: 'listening',
      passage: "Traditional Arab clothing is designed for comfort and protection from the sun. For men, the most common garment is the 'Thobe' or 'Dishdasha', which is a long, white robe. They also wear a headcovering called a 'Ghutra' or 'Shemagh', held in place by a black cord called an 'Agal'. For women, the 'Abaya' is a long, black cloak worn over their clothes. Many women also wear a headscarf called a 'Hijab'. These clothes are not just practical; they are also a symbol of cultural identity and modesty. Even though many people wear modern clothes for work, they often wear traditional dress for special occasions and family gatherings.",
      vocabulary: [
        { word: "Garment", definition: "An item of clothing." },
        { word: "Modesty", definition: "The quality or state of being unassuming or moderate in the estimation of one's abilities." },
        { word: "Identity", definition: "The fact of being who or what a person or thing is." },
        { word: "Practical", definition: "Of or concerned with the actual doing or use of something rather than with theory and ideas." }
      ],
      warmUp: [
        "What do you usually wear for a special celebration?",
        "Why do people in hot countries wear long, loose clothes?"
      ],
      learningStyleActivities: {
        visual: "Draw a man and a woman in traditional Arab dress and label the different parts.",
        auditory: "Listen to the different names for the headcovering (Ghutra, Shemagh) and repeat them.",
        kinesthetic: "Try to wrap a scarf around your head like a traditional headcovering."
      }
    },
    exercises: [
      {
        id: "l9-m1",
        category: "Matching",
        type: "matching",
        question: "Match the clothing items with who wears them.",
        correctAnswer: "Thobe-Men, Abaya-Women, Agal-Men, Hijab-Women",
        explanation: "These are the traditional garments for men and women.",
        matchingPairs: [
          { left: "Thobe", right: "Men's robe" },
          { left: "Abaya", right: "Women's cloak" },
          { left: "Agal", right: "Men's head cord" },
          { left: "Hijab", right: "Women's headscarf" }
        ]
      },
      {
        id: "l9-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The black cord that holds the headcovering in place is called an _______.",
        correctAnswer: "agal",
        explanation: "The agal is the specific term for the cord."
      },
      {
        id: "l9-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Why is traditional Arab clothing designed this way?",
        options: ["To look scary", "For comfort and protection from the sun", "To be heavy", "To be colorful"],
        correctAnswer: "For comfort and protection from the sun",
        explanation: "The loose, long design is practical for the desert climate."
      },
      {
        id: "l9-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "What color is a typical Thobe?",
        options: ["Black", "White", "Green", "Red"],
        correctAnswer: "White",
        explanation: "White is the most common color for the Thobe."
      },
      {
        id: "l9-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is an 'Abaya'?",
        options: ["A hat", "A long, black cloak", "A pair of shoes", "A belt"],
        correctAnswer: "A long, black cloak",
        explanation: "The passage defines the Abaya for women."
      },
      {
        id: "l9-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What do these clothes symbolize?",
        options: ["Wealth", "Cultural identity and modesty", "Speed", "Winter"],
        correctAnswer: "Cultural identity and modesty",
        explanation: "They represent important cultural values."
      },
      {
        id: "l9-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "When do people often wear traditional dress today?",
        options: ["Only for sleeping", "Special occasions and family gatherings", "Never", "Only when traveling"],
        correctAnswer: "Special occasions and family gatherings",
        explanation: "Traditional dress is favored for important social events."
      }
    ]
  },
  {
    id: "r9",
    title: "Lesson 9: The Sahara Desert: A Vast Landscape",
    description: "Read about the largest hot desert in the world and its unique features.",
    lessonContent: {
      type: 'reading',
      passage: "The Sahara is the largest hot desert in the world, covering much of North Africa. It is almost as big as the entire United States! The landscape of the Sahara is not just sand; it also has mountains, plateaus, and salt flats. The sand dunes can be as high as 180 meters. The weather is very extreme, with very hot days and very cold nights. Despite the harsh conditions, many animals live there, like camels, foxes, and lizards. There are also 'oases', which are places with water and trees in the middle of the desert. For centuries, traders have crossed the Sahara in large groups called 'caravans'. It is a place of great beauty and mystery.",
      vocabulary: [
        { word: "Vast", definition: "Of very great extent or quantity; immense." },
        { word: "Plateau", definition: "An area of relatively level high ground." },
        { word: "Extreme", definition: "Reaching a high or the highest degree; very great." },
        { word: "Oasis", definition: "A fertile spot in a desert where water is found." }
      ],
      warmUp: [
        "What do you think of when you hear the word 'desert'?",
        "How do animals survive in very hot places?"
      ],
      learningStyleActivities: {
        visual: "Draw a desert scene including sand dunes, an oasis, and a camel caravan.",
        auditory: "Listen to a recording of the wind blowing across sand dunes.",
        kinesthetic: "Fill a tray with sand and try to make your own mini sand dunes."
      }
    },
    exercises: [
      {
        id: "r9-m1",
        category: "Matching",
        type: "matching",
        question: "Match the desert terms.",
        correctAnswer: "Oasis-Water, Caravan-Traders, Dune-Sand, Sahara-Desert",
        explanation: "These terms describe the features and activities of the Sahara.",
        matchingPairs: [
          { left: "Oasis", right: "Water in the desert" },
          { left: "Caravan", right: "Group of traders" },
          { left: "Dune", right: "Hill of sand" },
          { left: "Sahara", right: "Largest hot desert" }
        ]
      },
      {
        id: "r9-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "Traders crossed the desert in large groups called _______.",
        correctAnswer: "caravans",
        explanation: "Caravans were the traditional way to travel across the desert."
      },
      {
        id: "r9-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "Where is the Sahara Desert located?",
        options: ["South America", "North Africa", "Asia", "Australia"],
        correctAnswer: "North Africa",
        explanation: "The Sahara covers a large part of North Africa."
      },
      {
        id: "r9-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How big is the Sahara approximately?",
        options: ["Small as a city", "Almost as big as the United States", "Big as a park", "Small as a country"],
        correctAnswer: "Almost as big as the United States",
        explanation: "The passage uses this comparison to show its size."
      },
      {
        id: "r9-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is an 'oasis'?",
        options: ["A mountain", "A place with water and trees", "A large city", "A type of animal"],
        correctAnswer: "A place with water and trees",
        explanation: "Oases are vital water sources in the desert."
      },
      {
        id: "r9-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the weather like in the Sahara?",
        options: ["Always cold", "Always hot", "Hot days and cold nights", "Always raining"],
        correctAnswer: "Hot days and cold nights",
        explanation: "Deserts have extreme temperature changes."
      },
      {
        id: "r9-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "How high can sand dunes be?",
        options: ["1 meter", "10 meters", "180 meters", "500 meters"],
        correctAnswer: "180 meters",
        explanation: "The passage mentions they can reach 180 meters."
      }
    ]
  },
  {
    id: "l10",
    title: "Lesson 10: Arab Contributions to Science and Math",
    description: "Listen to how Arab scholars helped shape the modern world through their discoveries.",
    lessonContent: {
      type: 'listening',
      passage: "During the 'Golden Age of Islam', Arab scholars made amazing discoveries in science, math, and medicine. One of the most famous was Al-Khwarizmi, who is known as the 'father of algebra'. In fact, the word 'algebra' comes from the Arabic word 'al-jabr'. Arab mathematicians also introduced the number zero and the decimal system to the world. In medicine, Ibn Sina wrote a famous book called 'The Canon of Medicine', which was used in Europe for hundreds of years. They also studied the stars and built advanced observatories. These discoveries were very important and helped lead to the modern world we live in today.",
      vocabulary: [
        { word: "Scholar", definition: "A specialist in a particular branch of study, especially the humanities." },
        { word: "Discovery", definition: "The action or process of discovering or being discovered." },
        { word: "Algebra", definition: "The part of mathematics in which letters and other general symbols are used to represent numbers and quantities in formulae and equations." },
        { word: "Observatory", definition: "A room or building housing an astronomical telescope or other scientific equipment for the study of natural phenomena." }
      ],
      warmUp: [
        "What is your favorite subject in school?",
        "Why is it important to study the past?"
      ],
      learningStyleActivities: {
        visual: "Create a timeline showing the major discoveries of Arab scholars.",
        auditory: "Discuss with a friend how the number zero changed the way we do math.",
        kinesthetic: "Try to solve a simple algebra problem to see the legacy of Al-Khwarizmi."
      }
    },
    exercises: [
      {
        id: "l10-m1",
        category: "Matching",
        type: "matching",
        question: "Match the scholars with their fields.",
        correctAnswer: "Al-Khwarizmi-Algebra, Ibn Sina-Medicine, Zero-Math, Stars-Astronomy",
        explanation: "These scholars and concepts are key to Arab scientific history.",
        matchingPairs: [
          { left: "Al-Khwarizmi", right: "Father of Algebra" },
          { left: "Ibn Sina", right: "Famous for medicine" },
          { left: "Zero", right: "Mathematical concept" },
          { left: "Stars", right: "Studied in observatories" }
        ]
      },
      {
        id: "l10-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The word 'algebra' comes from the Arabic word '_______'.",
        correctAnswer: "al-jabr",
        explanation: "The term originated from Al-Khwarizmi's work."
      },
      {
        id: "l10-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What was the period of great discovery called?",
        options: ["The Silver Age", "The Golden Age of Islam", "The Modern Age", "The Stone Age"],
        correctAnswer: "The Golden Age of Islam",
        explanation: "This was the era of peak scientific achievement."
      },
      {
        id: "l10-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "Who is known as the 'father of algebra'?",
        options: ["Ibn Sina", "Al-Khwarizmi", "Al-Razi", "Ibn Battuta"],
        correctAnswer: "Al-Khwarizmi",
        explanation: "Al-Khwarizmi's work laid the foundation for algebra."
      },
      {
        id: "l10-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What important mathematical concept did they introduce?",
        options: ["The number zero", "Calculators", "Computers", "Only addition"],
        correctAnswer: "The number zero",
        explanation: "The introduction of zero was a major contribution."
      },
      {
        id: "l10-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What was 'The Canon of Medicine' used for?",
        options: ["Cooking", "A medical textbook in Europe", "A storybook", "A map"],
        correctAnswer: "A medical textbook in Europe",
        explanation: "It was a standard medical reference for centuries."
      },
      {
        id: "l10-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What did they build to study the stars?",
        options: ["Hospitals", "Observatories", "Schools", "Markets"],
        correctAnswer: "Observatories",
        explanation: "Observatories were used for astronomical study."
      }
    ]
  },
  {
    id: "r10",
    title: "Lesson 10: The Olive Trees of Palestine",
    description: "Read about the ancient olive trees and their importance to Palestinian culture.",
    lessonContent: {
      type: 'reading',
      passage: "Olive trees are a symbol of the land and identity of Palestine. Some of these trees are thousands of years old and have been passed down through families for generations. The olive harvest season in October and November is a time of great celebration, where families gather to pick the olives together. Olives are used to make healthy olive oil, which is a key part of Palestinian food. The wood from the trees is also used to make beautiful carvings. For Palestinians, the olive tree represents their deep connection to the land, their resilience, and their hope for peace. It is often called the 'blessed tree'.",
      vocabulary: [
        { word: "Harvest", definition: "The process or period of gathering in crops." },
        { word: "Resilience", definition: "The capacity to recover quickly from difficulties; toughness." },
        { word: "Connection", definition: "A relationship in which a person, thing, or idea is linked or associated with something else." },
        { word: "Blessed", definition: "Made holy; consecrated." }
      ],
      warmUp: [
        "Do you like eating olives or olive oil?",
        "Why are some trees considered special or holy?"
      ],
      learningStyleActivities: {
        visual: "Draw an old, twisted olive tree and show the olives growing on its branches.",
        auditory: "Listen to a traditional song sung during the olive harvest.",
        kinesthetic: "Try to press a few olives to see how the oil comes out."
      }
    },
    exercises: [
      {
        id: "r10-m1",
        category: "Matching",
        type: "matching",
        question: "Match the olive terms.",
        correctAnswer: "October-Harvest, Oil-Food, Resilience-Strength, Blessed-Holy",
        explanation: "These terms describe the olive tree's cultural and practical importance.",
        matchingPairs: [
          { left: "October", right: "Harvest month" },
          { left: "Oil", right: "Healthy food product" },
          { left: "Resilience", right: "Strength and toughness" },
          { left: "Blessed", right: "Holy tree" }
        ]
      },
      {
        id: "r10-f1",
        category: "Fill in the Blanks",
        type: "text",
        question: "The olive harvest season is in October and _______.",
        correctAnswer: "November",
        explanation: "The harvest spans these two months."
      },
      {
        id: "r10-mc1",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the olive tree a symbol of in Palestine?",
        options: ["Speed", "Land and identity", "Winter", "Wealth"],
        correctAnswer: "Land and identity",
        explanation: "It is deeply tied to the Palestinian identity."
      },
      {
        id: "r10-mc2",
        category: "MCQs",
        type: "multiple-choice",
        question: "How old can some olive trees be?",
        options: ["5 years", "50 years", "Thousands of years", "100 years"],
        correctAnswer: "Thousands of years",
        explanation: "Some trees are ancient, dating back millennia."
      },
      {
        id: "r10-mc3",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the main product made from olives?",
        options: ["Juice", "Olive oil", "Milk", "Honey"],
        correctAnswer: "Olive oil",
        explanation: "Olive oil is the primary product mentioned."
      },
      {
        id: "r10-mc4",
        category: "MCQs",
        type: "multiple-choice",
        question: "What is the olive tree often called?",
        options: ["The tall tree", "The blessed tree", "The green tree", "The old tree"],
        correctAnswer: "The blessed tree",
        explanation: "It is referred to as 'the blessed tree' in the text."
      },
      {
        id: "r10-mc5",
        category: "MCQs",
        type: "multiple-choice",
        question: "What does the olive tree represent for Palestinians?",
        options: ["Only food", "Connection to land, resilience, and hope", "Only money", "The sea"],
        correctAnswer: "Connection to land, resilience, and hope",
        explanation: "These are the symbolic meanings listed."
      }
    ]
  }
];
