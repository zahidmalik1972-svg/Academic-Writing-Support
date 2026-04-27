import { Exercise, PracticeUnit } from "../types";
import { narrativeEssays } from "./narrativeEssays";

export const practiceData: PracticeUnit[] = [
  {
    id: "u1",
    title: "Unit 1: Foundations of Writing",
    description: "Master the foundation of academic writing: the paragraph and sentence boundaries.",
    writingPrompt: "Write 5 sentences about your favorite hobby. Ensure you use at least one compound sentence and avoid run-ons.",
    topicExplanations: {
      "Topic Sentences": {
        title: "The Topic Sentence",
        content: `
          <div class="space-y-4">
            <p>A <strong>topic sentence</strong> is the most important sentence in a paragraph. It states the main idea and tells the reader what the paragraph will be about.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">A good topic sentence:</p>
              <ul class="list-disc ml-5 mt-2 text-sm text-brand-700 space-y-1">
                <li>Is usually the first sentence.</li>
                <li>Is not too general (e.g., "I like cars.") and not too specific (e.g., "My car has four wheels.").</li>
                <li>Contains a <strong>topic</strong> and a <strong>controlling idea</strong>.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Controlling Ideas": {
        title: "Controlling Ideas",
        content: `
          <div class="space-y-4">
            <p>The <strong>controlling idea</strong> is the specific part of the topic sentence that limits or controls the topic. It tells the reader what specific aspect of the topic the paragraph will discuss.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">Example: <span class="underline">Living in a big city</span> (Topic) <span class="font-bold text-brand-900">is stressful for three reasons</span> (Controlling Idea).</p>
              <p class="text-xs mt-2 text-brand-600 italic">The paragraph will only discuss the "stressful reasons," not the benefits or history of the city.</p>
            </div>
          </div>
        `
      },
      "Supporting Sentences": {
        title: "Supporting Sentences",
        content: `
          <div class="space-y-4">
            <p><strong>Supporting sentences</strong> develop the topic sentence by giving more information about the controlling idea. They use facts, examples, or reasons.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">All supporting sentences must be <strong>relevant</strong>—they must relate directly to the topic sentence. Sentences that do not relate are called "irrelevant" and should be removed.</p>
            </div>
          </div>
        `
      },
      "Concluding Sentences": {
        title: "Concluding Sentences",
        content: `
          <div class="space-y-4">
            <p>The <strong>concluding sentence</strong> comes at the end of the paragraph. It signals the end of the paragraph and leaves the reader with a final thought.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">It can:</p>
              <ul class="list-disc ml-5 mt-2 text-sm text-brand-700 space-y-1">
                <li>Restate the topic sentence in different words.</li>
                <li>Summarize the main points.</li>
                <li>Give a final comment or prediction.</li>
              </ul>
              <p class="text-xs mt-2 text-brand-600 italic font-bold">Note: Never introduce a new idea in the concluding sentence.</p>
            </div>
          </div>
        `
      },
      "Run-ons": {
        title: "Run-on Sentences",
        content: `
          <div class="space-y-4">
            <p>A <strong>run-on sentence</strong> occurs when two or more independent clauses are joined without the correct punctuation or conjunction.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">How to fix run-ons:</p>
              <ol class="list-decimal ml-5 mt-2 text-sm text-brand-700 space-y-2">
                <li><strong>Use a period:</strong> Make them two separate sentences.</li>
                <li><strong>Use a semicolon:</strong> Join them if they are closely related.</li>
                <li><strong>Use a comma and a coordinating conjunction (FANBOYS):</strong> for, and, nor, but, or, yet, so.</li>
                <li><strong>Use a subordinating conjunction:</strong> because, although, if, etc.</li>
              </ol>
            </div>
          </div>
        `
      },
      "Fragments": {
        title: "Sentence Fragments",
        content: `
          <div class="space-y-4">
            <p>A <strong>fragment</strong> is an incomplete sentence. It might be missing a subject, a verb, or it might be a dependent clause left standing alone.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">Common fragments:</p>
              <ul class="list-disc ml-5 mt-2 text-sm text-brand-700 space-y-1">
                <li><strong>Dependent clause fragments:</strong> "Because it was raining." (Needs a main clause).</li>
                <li><strong>Missing verb fragments:</strong> "The man in the red hat." (Needs a verb).</li>
                <li><strong>-ing fragments:</strong> "Running to the store." (Needs a subject and auxiliary verb).</li>
              </ul>
            </div>
          </div>
        `
      },
      "Correcting Fragments": {
        title: "How to Fix Fragments",
        content: `
          <div class="space-y-4">
            <p>To fix a fragment, you must make it a complete sentence by adding the missing part or connecting it to another sentence.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">Fixing Strategies:</p>
              <ul class="list-disc ml-5 mt-2 text-sm text-brand-700 space-y-2">
                <li><strong>Add a subject or verb:</strong> "The man in the red hat <span class='font-bold'>is my uncle</span>."</li>
                <li><strong>Connect to a main clause:</strong> "<span class='font-bold'>We stayed inside</span> because it was raining."</li>
                <li><strong>Change the verb form:</strong> "<span class='font-bold'>He was</span> running to the store."</li>
              </ul>
            </div>
          </div>
        `
      },
      "Clauses": {
        title: "Independent and Dependent Clauses",
        content: `
          <div class="space-y-4">
            <p>A <strong>clause</strong> is a group of words that contains a subject and a verb.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Independent Clause</h6>
                <p class="text-xs text-brand-700">Expresses a complete thought and can stand alone as a sentence.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: I like coffee.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Dependent Clause</h6>
                <p class="text-xs text-brand-700">Does not express a complete thought and cannot stand alone. It starts with a subordinating conjunction.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: ...because I like coffee.</p>
              </div>
            </div>
          </div>
        `
      },
      "Types of Sentences": {
        title: "Understanding Sentence Types",
        content: `
          <div class="space-y-4">
            <p>In academic writing, using a variety of sentence structures makes your work more engaging and professional. There are three main types:</p>
            
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <h5 class="font-bold text-brand-900 mb-1">1. Simple Sentence</h5>
              <p class="text-sm text-brand-700">A simple sentence has one independent clause (a subject and a verb that express a complete thought).</p>
              <p class="text-xs font-mono mt-2 text-brand-600">Example: The student studied for the exam.</p>
              <p class="text-[10px] text-brand-500 mt-1 italic">Note: It can have a compound subject (The student and his friend...) or a compound predicate (...studied and passed), but it is still one clause.</p>
            </div>

            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <h5 class="font-bold text-brand-900 mb-1">2. Compound Sentence</h5>
              <p class="text-sm text-brand-700">A compound sentence has two or more independent clauses joined by a coordinating conjunction (FANBOYS: for, and, nor, but, or, yet, so) or a semicolon.</p>
              <p class="text-xs font-mono mt-2 text-brand-600">Example: The student studied hard, <strong>and</strong> she passed the exam.</p>
              <p class="text-[10px] text-brand-500 mt-1 italic">Punctuation: Always use a comma before the conjunction when joining two independent clauses.</p>
            </div>

            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <h5 class="font-bold text-brand-900 mb-1">3. Complex Sentence</h5>
              <p class="text-sm text-brand-700">A complex sentence has one independent clause and at least one dependent clause. Dependent clauses start with subordinating conjunctions (because, although, if, since, while, etc.).</p>
              <p class="text-xs font-mono mt-2 text-brand-600">Example: <strong>Because</strong> she studied hard, she passed the exam.</p>
              <p class="text-[10px] text-brand-500 mt-1 italic">Punctuation: If the dependent clause comes first, use a comma. If the independent clause comes first, usually no comma is needed.</p>
            </div>
          </div>
        `
      },
      "Sentence Combining": {
        title: "Sentence Combining",
        prompt: "Write 5 sentences that combine simple ideas into compound or complex sentences using conjunctions like 'and', 'but', 'or', 'because', and 'although'.",
        content: `
          <div class="space-y-4">
            <p><strong>Sentence combining</strong> is the process of joining short, simple sentences to create more complex and sophisticated ones. This improves the flow and variety of your writing.</p>
            
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <h5 class="font-bold text-brand-900 mb-1">1. Creating Compound Sentences</h5>
              <p class="text-sm text-brand-700">Use coordinating conjunctions (<strong>FANBOYS</strong>: for, and, nor, but, or, yet, so) to join two independent clauses. Remember to use a comma before the conjunction.</p>
              <p class="text-xs font-mono mt-2 text-brand-600 italic">Example: I wanted to go for a walk, <strong>but</strong> it started to rain.</p>
            </div>

            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <h5 class="font-bold text-brand-900 mb-1">2. Creating Complex Sentences</h5>
              <p class="text-sm text-brand-700">Use subordinating conjunctions (<strong>because, although, if, since, while,</strong> etc.) to join a dependent clause to an independent clause.</p>
              <p class="text-xs font-mono mt-2 text-brand-600 italic">Example: <strong>Because</strong> it was raining, I decided to stay home and read a book.</p>
              <p class="text-xs font-mono mt-1 text-brand-600 italic">Example: <strong>Although</strong> I was tired, I finished my homework before going to bed.</p>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Topic Sentences (15 items)
      { id: "u1-ts-1", category: "Topic Sentences", type: "multiple-choice", question: "Which is the best topic sentence?", options: ["I like soccer.", "Soccer is a sport played with a ball.", "Playing soccer offers many benefits, including physical fitness and teamwork skills."], correctAnswer: "Playing soccer offers many benefits, including physical fitness and teamwork skills.", explanation: "It has a clear topic and a specific controlling idea." },
      { id: "u1-ts-2", category: "Topic Sentences", type: "multiple-choice", question: "Which is too general?", options: ["Computers are useful.", "The Internet has changed how students do research for term papers.", "Smartphones allow people to stay connected."], correctAnswer: "Computers are useful.", explanation: "It lacks a specific controlling idea." },
      { id: "u1-ts-3", category: "Topic Sentences", type: "multiple-choice", question: "Which is a simple fact?", options: ["The painting is fascinating.", "Vincent van Gogh painted it in 1889.", "The colors create movement."], correctAnswer: "Vincent van Gogh painted it in 1889.", explanation: "A topic sentence needs an idea to develop, not just a fact." },
      { id: "u1-ts-4", category: "Topic Sentences", type: "multiple-choice", question: "Identify the controlling idea: 'Cloudy weather affects certain people in negative ways.'", options: ["Cloudy weather", "affects certain people", "in negative ways"], correctAnswer: "in negative ways", explanation: "The controlling idea is the specific point about the topic." },
      { id: "u1-ts-5", category: "Topic Sentences", type: "multiple-choice", question: "Which purpose matches: 'There are three major causes of obesity.'", options: ["Compare subjects", "Explain causes", "Tell a story"], correctAnswer: "Explain causes", explanation: "The sentence explicitly mentions 'causes'." },
      { id: "u1-ts-6", category: "Topic Sentences", type: "multiple-choice", question: "Best topic sentence for a paragraph about a first driving lesson?", options: ["I drove a car yesterday.", "My first driving lesson was a disaster.", "Cars are expensive to maintain."], correctAnswer: "My first driving lesson was a disaster.", explanation: "It sets up a narrative with a clear controlling idea ('disaster')." },
      { id: "u1-ts-7", category: "Topic Sentences", type: "multiple-choice", question: "Which is a good topic sentence?", options: ["I have a dog.", "Owning a pet can improve a person's mental health.", "Dogs need to be walked every day."], correctAnswer: "Owning a pet can improve a person's mental health.", explanation: "It provides a clear topic and a specific benefit to discuss." },
      { id: "u1-ts-8", category: "Topic Sentences", type: "multiple-choice", question: "Identify the topic: 'The process of getting a driver's license has several steps.'", options: ["The process of getting a driver's license", "has several steps", "getting a license"], correctAnswer: "The process of getting a driver's license", explanation: "The topic is what the sentence is about." },
      { id: "u1-ts-9", category: "Topic Sentences", type: "multiple-choice", question: "Which is too specific?", options: ["My sister is tall.", "My sister's personality is completely different from mine.", "My sister likes to eat apples at 3 PM every day."], correctAnswer: "My sister likes to eat apples at 3 PM every day.", explanation: "This is a detail, not a guiding idea for a whole paragraph." },
      { id: "u1-ts-10", category: "Topic Sentences", type: "multiple-choice", question: "Best topic sentence for a paragraph about a restaurant?", options: ["Cancún Restaurant has the best seafood in town.", "I went to a restaurant.", "Seafood is healthy."], correctAnswer: "Cancún Restaurant has the best seafood in town.", explanation: "It makes a specific claim that can be supported with details." },
      { id: "u1-ts-11", category: "Topic Sentences", type: "multiple-choice", question: "Which purpose matches: 'Owls are different from hawks in several significant ways.'", options: ["Describe a topic", "Compare two subjects", "Tell steps in a process"], correctAnswer: "Compare two subjects", explanation: "It sets up a comparison/contrast paragraph." },
      { id: "u1-ts-12", category: "Topic Sentences", type: "multiple-choice", question: "Identify the controlling idea: 'Training for a marathon is a complicated process.'", options: ["Training for a marathon", "is a complicated process", "marathon"], correctAnswer: "is a complicated process", explanation: "This is the part that will be explained in the paragraph." },
      { id: "u1-ts-13", category: "Topic Sentences", type: "multiple-choice", question: "Which is the most effective topic sentence?", options: ["A college degree is important.", "Having a college degree has many positive effects on a person's life.", "I am in college."], correctAnswer: "Having a college degree has many positive effects on a person's life.", explanation: "It is more descriptive and guiding than the others." },
      { id: "u1-ts-14", category: "Topic Sentences", type: "multiple-choice", question: "Which is a simple fact?", options: ["The capital of France is Paris.", "Paris is the most romantic city in the world.", "Visiting Paris is an unforgettable experience."], correctAnswer: "The capital of France is Paris.", explanation: "This is a verifiable fact, not a topic sentence needing development." },
      { id: "u1-ts-15", category: "Topic Sentences", type: "multiple-choice", question: "Identify the topic: 'Cell phones should not be allowed in classrooms for several reasons.'", options: ["Cell phones", "should not be allowed in classrooms", "reasons"], correctAnswer: "Cell phones", explanation: "The subject being discussed is cell phones." },
      { 
        id: "u1-ts-16", 
        category: "Topic Sentences", 
        type: "multiple-choice", 
        question: "Read the following paragraph details: 'First, it provides a clear roadmap for the reader, letting them know what to expect. Second, it helps the writer stay focused on a single idea, preventing the essay from wandering off-topic. Finally, it serves as an anchor that connects the supporting details back to the main thesis.' Which is the best topic sentence?", 
        options: [
          "Writing an essay requires a lot of time and research.",
          "A strong topic sentence is essential for effective paragraph structure.",
          "Many students struggle with grammar and punctuation.",
          "Modern technology has changed the way we write."
        ], 
        correctAnswer: "A strong topic sentence is essential for effective paragraph structure.", 
        explanation: "Correct! This sentence introduces the main idea that all subsequent details (roadmap, focus, anchor) support." 
      },

      // Controlling Ideas (15 items)
      { id: "u1-ci-1", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'A good teacher has three important characteristics.'", options: ["A good teacher", "has three important characteristics", "important characteristics"], correctAnswer: "has three important characteristics", explanation: "It limits the topic to specific traits." },
      { id: "u1-ci-2", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Living in a big city is stressful for many reasons.'", options: ["Living in a big city", "is stressful for many reasons", "many reasons"], correctAnswer: "is stressful for many reasons", explanation: "It defines what will be discussed about city life." },
      { id: "u1-ci-3", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'The Internet has changed the way students do research.'", options: ["The Internet", "has changed the way students do research", "students do research"], correctAnswer: "has changed the way students do research", explanation: "It specifies the change being discussed." },
      { id: "u1-ci-4", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Recycling is an easy way to help the environment.'", options: ["Recycling", "is an easy way to help the environment", "help the environment"], correctAnswer: "is an easy way to help the environment", explanation: "It focuses on the ease and benefit of recycling." },
      { id: "u1-ci-5", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'My first job taught me the value of hard work.'", options: ["My first job", "taught me the value of hard work", "value of hard work"], correctAnswer: "taught me the value of hard work", explanation: "It specifies the lesson learned." },
      { id: "u1-ci-6", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Traveling alone can be a life-changing experience.'", options: ["Traveling alone", "can be a life-changing experience", "life-changing"], correctAnswer: "can be a life-changing experience", explanation: "It sets the focus on the impact of solo travel." },
      { id: "u1-ci-7", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Learning to play an instrument requires patience.'", options: ["Learning to play an instrument", "requires patience", "patience"], correctAnswer: "requires patience", explanation: "It limits the discussion to the requirement of patience." },
      { id: "u1-ci-8", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Public parks provide many benefits to urban residents.'", options: ["Public parks", "provide many benefits to urban residents", "urban residents"], correctAnswer: "provide many benefits to urban residents", explanation: "It focuses on the benefits provided." },
      { id: "u1-ci-9", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'The new library is a modern architectural masterpiece.'", options: ["The new library", "is a modern architectural masterpiece", "masterpiece"], correctAnswer: "is a modern architectural masterpiece", explanation: "It focuses on the architecture." },
      { id: "u1-ci-10", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Eating breakfast is essential for a productive day.'", options: ["Eating breakfast", "is essential for a productive day", "productive day"], correctAnswer: "is essential for a productive day", explanation: "It focuses on the necessity for productivity." },
      { id: "u1-ci-11", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Smartphones have several negative effects on social interaction.'", options: ["Smartphones", "have several negative effects on social interaction", "social interaction"], correctAnswer: "have several negative effects on social interaction", explanation: "It focuses on the negative social impacts." },
      { id: "u1-ci-12", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Volunteering is a rewarding way to spend your free time.'", options: ["Volunteering", "is a rewarding way to spend your free time", "free time"], correctAnswer: "is a rewarding way to spend your free time", explanation: "It focuses on the reward of volunteering." },
      { id: "u1-ci-13", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'The history of jazz is a fascinating subject.'", options: ["The history of jazz", "is a fascinating subject", "fascinating"], correctAnswer: "is a fascinating subject", explanation: "It focuses on the fascination of the history." },
      { id: "u1-ci-14", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'Effective communication is the key to a successful relationship.'", options: ["Effective communication", "is the key to a successful relationship", "successful relationship"], correctAnswer: "is the key to a successful relationship", explanation: "It focuses on the importance of communication." },
      { id: "u1-ci-15", category: "Controlling Ideas", type: "multiple-choice", question: "Identify the controlling idea: 'The Olympic Games promote international unity.'", options: ["The Olympic Games", "promote international unity", "international unity"], correctAnswer: "promote international unity", explanation: "It focuses on the promotion of unity." },

      // Supporting Sentences (15 items)
      { id: "u1-ss-1", category: "Supporting Sentences", type: "multiple-choice", question: "Which sentence supports 'Online courses are increasing in popularity'?", options: ["Online courses are flexible in terms of time.", "I like my online teacher.", "Computers are expensive."], correctAnswer: "Online courses are flexible in terms of time.", explanation: "It provides a logical reason for the popularity." },
      { id: "u1-ss-2", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Childhood obesity has many possible causes'?", options: ["Obesity is a major cause of diabetes.", "Children who eat too much sugar can get diabetes.", "Children need constant medical care."], correctAnswer: "Children who eat too much sugar can get diabetes.", explanation: "It identifies a specific cause (sugar consumption)." },
      { id: "u1-ss-3", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'The best way to reduce traffic is to build a subway system'?", options: ["Pollution is very bad in our city.", "A subway system would encourage people to take public transportation.", "Widening freeways has not solved the problem."], correctAnswer: "A subway system would encourage people to take public transportation.", explanation: "It explains how the subway system would help." },
      { id: "u1-ss-4", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'I am afraid of dogs because of a scary experience'?", options: ["There are many dogs in my town.", "The dog bit me when I was ten.", "I was teasing the dog."], correctAnswer: "The dog bit me when I was ten.", explanation: "It describes the specific scary experience." },
      { id: "u1-ss-5", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Scenic Beach is my favorite spot because of its beauty'?", options: ["It is a quiet beach covered with oyster shells.", "One time I had an interesting experience there.", "The beach is near the channel."], correctAnswer: "It is a quiet beach covered with oyster shells.", explanation: "It describes the visual beauty of the beach." },
      { id: "u1-ss-6", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Train stations are interesting places to visit'?", options: ["The architecture of each station is often connected to history.", "Trains are a good alternative for flying.", "I like to travel by train."], correctAnswer: "The architecture of each station is often connected to history.", explanation: "It gives a reason why they are interesting (architecture/history)." },
      { id: "u1-ss-7", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'The world of dinosaurs is familiar to the general population'?", options: ["Scientists believe birds descended from dinosaurs.", "Every year, new movies and TV shows about dinosaurs are produced.", "Children study dinosaurs in school."], correctAnswer: "Every year, new movies and TV shows about dinosaurs are produced.", explanation: "It explains how the general population becomes familiar with them." },
      { id: "u1-ss-8", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Joining a sports team provides many benefits'?", options: ["Team members learn how to cooperate with others.", "Sports equipment can be very expensive.", "I joined a soccer team last year."], correctAnswer: "Team members learn how to cooperate with others.", explanation: "Cooperation is a specific benefit." },
      { id: "u1-ss-9", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'My first day in my new school was full of surprises'?", options: ["I woke up at 7 AM.", "The teacher spoke five different languages.", "I had a sandwich for lunch."], correctAnswer: "The teacher spoke five different languages.", explanation: "This is a surprising detail." },
      { id: "u1-ss-10", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'A road trip is the best way to see the country'?", options: ["You can stop at small towns and meet local people.", "Gasoline prices are very high right now.", "I have a new car."], correctAnswer: "You can stop at small towns and meet local people.", explanation: "It explains why it's the best way to 'see' the country." },
      { id: "u1-ss-11", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Packing a suitcase requires skill and planning'?", options: ["You need to choose clothes that can be layered for different weather.", "I have a blue suitcase.", "Suitcases are heavy."], correctAnswer: "You need to choose clothes that can be layered for different weather.", explanation: "Choosing appropriate clothes requires planning." },
      { id: "u1-ss-12", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Learning a second language is difficult but rewarding'?", options: ["It takes many hours of practice to master new grammar.", "My brother speaks Spanish.", "Spanish is spoken in many countries."], correctAnswer: "It takes many hours of practice to master new grammar.", explanation: "It supports the 'difficult' part of the topic sentence." },
      { id: "u1-ss-13", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'The new library is a great place to study'?", options: ["There are many private cubicles with comfortable chairs.", "The library is closed on Sundays.", "I like the librarian."], correctAnswer: "There are many private cubicles with comfortable chairs.", explanation: "Comfortable cubicles make it a great place to study." },
      { id: "u1-ss-14", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Gardening is a relaxing hobby'?", options: ["Spending time in nature helps reduce stress levels.", "Gardening requires a lot of tools.", "I grow tomatoes in my garden."], correctAnswer: "Spending time in nature helps reduce stress levels.", explanation: "It explains the 'relaxing' aspect." },
      { id: "u1-ss-15", category: "Supporting Sentences", type: "multiple-choice", question: "Which supports 'Public transportation is better for the environment'?", options: ["Buses and trains carry many people at once, reducing car emissions.", "The bus stop is near my house.", "I take the train to work."], correctAnswer: "Buses and trains carry many people at once, reducing car emissions.", explanation: "It explains the environmental benefit." },

      // Concluding Sentences (15 items)
      { id: "u1-cs-1", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the benefits of exercise?", options: ["In conclusion, regular physical activity is vital for maintaining good health.", "I like to go to the gym.", "Exercise can be difficult at first."], correctAnswer: "In conclusion, regular physical activity is vital for maintaining good health.", explanation: "It restates the main point." },
      { id: "u1-cs-2", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about a favorite vacation?", options: ["To sum up, my trip to Japan was an experience I will never forget.", "I want to go to Italy next year.", "The food in Japan was delicious."], correctAnswer: "To sum up, my trip to Japan was an experience I will never forget.", explanation: "It summarizes the overall feeling of the experience." },
      { id: "u1-cs-3", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the importance of reading?", options: ["For these reasons, reading is an essential skill for everyone to develop.", "I read a book last week.", "Libraries have many books."], correctAnswer: "For these reasons, reading is an essential skill for everyone to develop.", explanation: "It summarizes the reasons discussed." },
      { id: "u1-cs-4", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the challenges of learning a new language?", options: ["Overall, while it is difficult, the rewards of being bilingual are worth the effort.", "I am learning Spanish.", "Grammar is hard."], correctAnswer: "Overall, while it is difficult, the rewards of being bilingual are worth the effort.", explanation: "It balances the challenges with the rewards." },
      { id: "u1-cs-5", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the impact of social media?", options: ["In summary, social media has significantly changed how we interact with one another.", "I have a Facebook account.", "Social media can be addictive."], correctAnswer: "In summary, social media has significantly changed how we interact with one another.", explanation: "It restates the main impact." },
      { id: "u1-cs-6", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the benefits of a healthy diet?", options: ["Ultimately, eating well is the foundation of a long and healthy life.", "I ate an apple today.", "Vegetables are green."], correctAnswer: "Ultimately, eating well is the foundation of a long and healthy life.", explanation: "It provides a final, strong statement." },
      { id: "u1-cs-7", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the importance of time management?", options: ["Therefore, mastering time management is crucial for achieving academic success.", "I have a calendar.", "Time flies."], correctAnswer: "Therefore, mastering time management is crucial for achieving academic success.", explanation: "It links the skill to the goal." },
      { id: "u1-cs-8", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the beauty of nature?", options: ["In conclusion, nature offers a sense of peace and wonder that is truly unique.", "I like trees.", "The sky is blue."], correctAnswer: "In conclusion, nature offers a sense of peace and wonder that is truly unique.", explanation: "It summarizes the emotional impact." },
      { id: "u1-cs-9", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the advantages of living in a small town?", options: ["To sum up, the sense of community in a small town makes it a wonderful place to live.", "I live in a city.", "Small towns have fewer people."], correctAnswer: "To sum up, the sense of community in a small town makes it a wonderful place to live.", explanation: "It highlights the main advantage." },
      { id: "u1-cs-10", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the value of friendship?", options: ["For these reasons, true friends are one of life's most precious treasures.", "I have many friends.", "Friends help each other."], correctAnswer: "For these reasons, true friends are one of life's most precious treasures.", explanation: "It provides a strong final thought." },
      { id: "u1-cs-11", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the impact of technology on education?", options: ["In summary, technology has opened up new and exciting possibilities for learning.", "I use a laptop in class.", "Technology can be expensive."], correctAnswer: "In summary, technology has opened up new and exciting possibilities for learning.", explanation: "It restates the positive impact." },
      { id: "u1-cs-12", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the importance of environmental protection?", options: ["Ultimately, protecting our planet is a responsibility we all share.", "I recycle my plastic.", "The Earth is getting warmer."], correctAnswer: "Ultimately, protecting our planet is a responsibility we all share.", explanation: "It ends with a call to responsibility." },
      { id: "u1-cs-13", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the benefits of volunteering?", options: ["Therefore, volunteering is a powerful way to make a positive difference in the world.", "I volunteered at a shelter.", "Volunteering is free."], correctAnswer: "Therefore, volunteering is a powerful way to make a positive difference in the world.", explanation: "It summarizes the impact of the action." },
      { id: "u1-cs-14", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the challenges of working from home?", options: ["Overall, while it requires discipline, working from home offers a unique level of flexibility.", "I work in an office.", "Working from home can be lonely."], correctAnswer: "Overall, while it is difficult, the rewards of being bilingual are worth the effort.", explanation: "It balances the challenges with the rewards." },
      { id: "u1-cs-15", category: "Concluding Sentences", type: "multiple-choice", question: "Which is a good concluding sentence for a paragraph about the importance of sleep?", options: ["In conclusion, getting enough rest is essential for both physical and mental well-being.", "I slept eight hours last night.", "Coffee helps me stay awake."], correctAnswer: "In conclusion, getting enough rest is essential for both physical and mental well-being.", explanation: "It restates the main benefit." },

      // Run-ons (15 items)
      { id: "u1-ro-1", category: "Run-ons", type: "text", question: "Fix: 'The fish were hungry they ate the food quickly.'", correctAnswer: "The fish were hungry, and they ate the food quickly.", explanation: "Use a comma and conjunction." },
      { id: "u1-ro-2", category: "Run-ons", type: "text", question: "Fix: 'I love to go to the park I try to go every weekend.'", correctAnswer: "I love to go to the park; I try to go every weekend.", explanation: "Use a semicolon." },
      { id: "u1-ro-3", category: "Run-ons", type: "text", question: "Fix: 'Credit cards are convenient they are also dangerous.'", correctAnswer: "Credit cards are convenient, but they are also dangerous.", explanation: "Use 'but' for contrast." },
      { id: "u1-ro-4", category: "Run-ons", type: "text", question: "Fix: 'I did not have experience I tried to get a job.'", correctAnswer: "Although I did not have experience, I tried to get a job.", explanation: "Use a dependent clause." },
      { id: "u1-ro-5", category: "Run-ons", type: "text", question: "Fix: 'My favorite flower is a rose my favorite color is red.'", correctAnswer: "My favorite flower is a rose, and my favorite color is red.", explanation: "Add comma and conjunction." },
      { id: "u1-ro-6", category: "Run-ons", type: "text", question: "Fix: 'The sun was hot we went inside.'", correctAnswer: "The sun was hot, so we went inside.", explanation: "Show result." },
      { id: "u1-ro-7", category: "Run-ons", type: "text", question: "Fix: 'He studied hard he passed the test.'", correctAnswer: "He studied hard, and he passed the test.", explanation: "Join related actions." },
      { id: "u1-ro-8", category: "Run-ons", type: "text", question: "Fix: 'It rained all day the game was canceled.'", correctAnswer: "It rained all day; therefore, the game was canceled.", explanation: "Use semicolon and transition." },
      { id: "u1-ro-9", category: "Run-ons", type: "text", question: "Fix: 'She likes tea he likes coffee.'", correctAnswer: "She likes tea, but he likes coffee.", explanation: "Show contrast." },
      { id: "u1-ro-10", category: "Run-ons", type: "text", question: "Fix: 'The car broke down we had to walk.'", correctAnswer: "The car broke down, so we had to walk.", explanation: "Show consequence." },
      { id: "u1-ro-11", category: "Run-ons", type: "text", question: "Fix: 'I am busy with work I am studying.'", correctAnswer: "I am busy with work, or I am studying.", explanation: "Show alternatives." },
      { id: "u1-ro-12", category: "Run-ons", type: "text", question: "Fix: 'The movie was long it was very boring.'", correctAnswer: "The movie was long, and it was very boring.", explanation: "Combine qualities." },
      { id: "u1-ro-13", category: "Run-ons", type: "text", question: "Fix: 'They arrived late the door was locked.'", correctAnswer: "They arrived late, and the door was locked.", explanation: "Sequential facts." },
      { id: "u1-ro-14", category: "Run-ons", type: "text", question: "Fix: 'I forgot my keys I had to call my roommate.'", correctAnswer: "I forgot my keys, so I had to call my roommate.", explanation: "Show result." },
      { id: "u1-ro-15", category: "Run-ons", type: "text", question: "Fix: 'The wind blew hard the trees swayed.'", correctAnswer: "The wind blew hard, and the trees swayed.", explanation: "Simultaneous actions." },

      // Fragments (15 items)
      { id: "u1-fr-1", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["The dog barked.", "Because it was cold.", "I went home."], correctAnswer: "Because it was cold.", explanation: "It is a dependent clause without a main clause." },
      { id: "u1-fr-2", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Running to the store.", "She is running.", "They ran away."], correctAnswer: "Running to the store.", explanation: "It lacks a subject and a finite verb." },
      { id: "u1-fr-3", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["After the movie finished.", "We saw a movie.", "The movie was long."], correctAnswer: "After the movie finished.", explanation: "It is a dependent clause." },
      { id: "u1-fr-4", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["To see the stars.", "I see the stars.", "Stars are bright."], correctAnswer: "To see the stars.", explanation: "It is an infinitive phrase." },
      { id: "u1-fr-5", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["In the middle of the night.", "It was late.", "The night was dark."], correctAnswer: "In the middle of the night.", explanation: "It is a prepositional phrase." },
      { id: "u1-fr-6", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Although he was tired.", "He was tired.", "He went to bed."], correctAnswer: "Although he was tired.", explanation: "It is a dependent clause." },
      { id: "u1-fr-7", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["The man in the red hat.", "The man wore a hat.", "He is a man."], correctAnswer: "The man in the red hat.", explanation: "It lacks a verb." },
      { id: "u1-fr-8", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["While we were waiting.", "We were waiting.", "The wait was long."], correctAnswer: "While we were waiting.", explanation: "It is a dependent clause." },
      { id: "u1-fr-9", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Such as apples and oranges.", "I like apples.", "Fruit is healthy."], correctAnswer: "Such as apples and oranges.", explanation: "It is a phrase, not a complete sentence." },
      { id: "u1-fr-10", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["If you want to go.", "You want to go.", "We are going."], correctAnswer: "If you want to go.", explanation: "It is a dependent clause." },
      { id: "u1-fr-11", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Broken into many pieces.", "The glass broke.", "It is broken."], correctAnswer: "Broken into many pieces.", explanation: "It is a participle phrase." },
      { id: "u1-fr-12", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Since she moved away.", "She moved away.", "I miss her."], correctAnswer: "Since she moved away.", explanation: "It is a dependent clause." },
      { id: "u1-fr-13", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["A very long and difficult journey.", "The journey was long.", "They traveled far."], correctAnswer: "A very long and difficult journey.", explanation: "It lacks a verb." },
      { id: "u1-fr-14", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Before the sun rises.", "The sun rises.", "It is early."], correctAnswer: "Before the sun rises.", explanation: "It is a dependent clause." },
      { id: "u1-fr-15", category: "Fragments", type: "multiple-choice", question: "Identify the fragment:", options: ["Especially during the summer.", "It is hot.", "I like summer."], correctAnswer: "Especially during the summer.", explanation: "It is a phrase." },

      // Correcting Fragments (15 items)
      { id: "u1-cf-1", category: "Correcting Fragments", type: "text", question: "Fix: 'Because it was raining.'", correctAnswer: "Because it was raining, we stayed inside.", explanation: "Add a main clause." },
      { id: "u1-cf-2", category: "Correcting Fragments", type: "text", question: "Fix: 'Running to the store.'", correctAnswer: "He was running to the store.", explanation: "Add a subject and auxiliary verb." },
      { id: "u1-cf-3", category: "Correcting Fragments", type: "text", question: "Fix: 'After the movie finished.'", correctAnswer: "After the movie finished, we went home.", explanation: "Add a main clause." },
      { id: "u1-cf-4", category: "Correcting Fragments", type: "text", question: "Fix: 'To see the stars.'", correctAnswer: "I went outside to see the stars.", explanation: "Connect to a main clause." },
      { id: "u1-cf-5", category: "Correcting Fragments", type: "text", question: "Fix: 'In the middle of the night.'", correctAnswer: "I woke up in the middle of the night.", explanation: "Connect to a main clause." },
      { id: "u1-cf-6", category: "Correcting Fragments", type: "text", question: "Fix: 'Although he was tired.'", correctAnswer: "Although he was tired, he kept working.", explanation: "Add a main clause." },
      { id: "u1-cf-7", category: "Correcting Fragments", type: "text", question: "Fix: 'The man in the red hat.'", correctAnswer: "The man in the red hat is my uncle.", explanation: "Add a verb." },
      { id: "u1-cf-8", category: "Correcting Fragments", type: "text", question: "Fix: 'While we were waiting.'", correctAnswer: "While we were waiting, we talked.", explanation: "Add a main clause." },
      { id: "u1-cf-9", category: "Correcting Fragments", type: "text", question: "Fix: 'Such as apples and oranges.'", correctAnswer: "I like fruit, such as apples and oranges.", explanation: "Connect to a main clause." },
      { id: "u1-cf-10", category: "Correcting Fragments", type: "text", question: "Fix: 'If you want to go.'", correctAnswer: "If you want to go, we can leave now.", explanation: "Add a main clause." },
      { id: "u1-cf-11", category: "Correcting Fragments", type: "text", question: "Fix: 'Broken into many pieces.'", correctAnswer: "The vase was broken into many pieces.", explanation: "Add a subject and verb." },
      { id: "u1-cf-12", category: "Correcting Fragments", type: "text", question: "Fix: 'Since she moved away.'", correctAnswer: "Since she moved away, I haven't seen her.", explanation: "Add a main clause." },
      { id: "u1-cf-13", category: "Correcting Fragments", type: "text", question: "Fix: 'A very long and difficult journey.'", correctAnswer: "It was a very long and difficult journey.", explanation: "Add a subject and verb." },
      { id: "u1-cf-14", category: "Correcting Fragments", type: "text", question: "Fix: 'Before the sun rises.'", correctAnswer: "We must leave before the sun rises.", explanation: "Connect to a main clause." },
      { id: "u1-cf-15", category: "Correcting Fragments", type: "text", question: "Fix: 'Especially during the summer.'", correctAnswer: "It is very hot, especially during the summer.", explanation: "Connect to a main clause." },

      // Clauses (15 items)
      { id: "u1-cl-1", category: "Clauses", type: "multiple-choice", question: "Identify: 'When I was growing up'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'When'." },
      { id: "u1-cl-2", category: "Clauses", type: "multiple-choice", question: "Identify: 'everything was less expensive'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-3", category: "Clauses", type: "multiple-choice", question: "Identify: 'Because the tide went out'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'Because'." },
      { id: "u1-cl-4", category: "Clauses", type: "multiple-choice", question: "Identify: 'the jellyfish were stranded'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-5", category: "Clauses", type: "multiple-choice", question: "Identify: 'If it rains tomorrow'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'If'." },
      { id: "u1-cl-6", category: "Clauses", type: "multiple-choice", question: "Identify: 'we will stay home'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-7", category: "Clauses", type: "multiple-choice", question: "Identify: 'Although he was tired'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'Although'." },
      { id: "u1-cl-8", category: "Clauses", type: "multiple-choice", question: "Identify: 'he finished his homework'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-9", category: "Clauses", type: "multiple-choice", question: "Identify: 'While the music played'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'While'." },
      { id: "u1-cl-10", category: "Clauses", type: "multiple-choice", question: "Identify: 'they danced in the street'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-11", category: "Clauses", type: "multiple-choice", question: "Identify: 'Since she moved to the city'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'Since'." },
      { id: "u1-cl-12", category: "Clauses", type: "multiple-choice", question: "Identify: 'she has been very happy'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-13", category: "Clauses", type: "multiple-choice", question: "Identify: 'Unless you study'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'Unless'." },
      { id: "u1-cl-14", category: "Clauses", type: "multiple-choice", question: "Identify: 'you might fail the test'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Main Clause", explanation: "Complete thought." },
      { id: "u1-cl-15", category: "Clauses", type: "multiple-choice", question: "Identify: 'As soon as the bell rang'", options: ["Main Clause", "Dependent Clause"], correctAnswer: "Dependent Clause", explanation: "Starts with 'As soon as'." },

      // Types of Sentences (15 items)
      { id: "u1-sc-1", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The dog runs and chases squirrels.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Simple Sentence", explanation: "One subject, two verbs (compound predicate), but still one clause." },
      { id: "u1-sc-2", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The dog runs after squirrels, and the squirrels run away.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Compound Sentence", explanation: "Two main clauses joined by 'and'." },
      { id: "u1-sc-3", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'Because it was raining, we stayed inside.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('Because it was raining') and one main clause." },
      { id: "u1-sc-4", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The dog chases them every day, but it has never caught one.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Compound Sentence", explanation: "Two main clauses joined by 'but'." },
      { id: "u1-sc-5", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'Although he was tired, he kept working.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('Although he was tired') and one main clause." },
      { id: "u1-sc-6", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The dog is very agile; it can move quickly.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Compound Sentence", explanation: "Two main clauses joined by a semicolon." },
      { id: "u1-sc-7", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The cat and the dog run after squirrels.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Simple Sentence", explanation: "Compound subject, but one clause." },
      { id: "u1-sc-8", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'If you study hard, you will pass the exam.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('If you study hard') and one main clause." },
      { id: "u1-sc-9", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'She studies hard, for she wants to succeed.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Compound Sentence", explanation: "Joined by 'for'." },
      { id: "u1-sc-10", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'While I was walking to school, I saw a cat.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('While I was walking to school') and one main clause." },
      { id: "u1-sc-11", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'They went to the beach.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Simple Sentence", explanation: "One main clause." },
      { id: "u1-sc-12", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'Since she moved away, I haven't seen her.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('Since she moved away') and one main clause." },
      { id: "u1-sc-13", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'The sun rose.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Simple Sentence", explanation: "One main clause." },
      { id: "u1-sc-14", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'It was cold, so I wore a coat.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Compound Sentence", explanation: "Joined by 'so'." },
      { id: "u1-sc-15", category: "Types of Sentences", type: "multiple-choice", question: "Identify: 'As soon as the bell rang, the students left.'", options: ["Simple Sentence", "Compound Sentence", "Complex Sentence"], correctAnswer: "Complex Sentence", explanation: "One dependent clause ('As soon as the bell rang') and one main clause." },
      
      // Sentence Combining (15 items)
      { id: "u1-comb-1", category: "Sentence Combining", type: "text", question: "Combine: 'I was tired. I went to bed.'", correctAnswer: "I was tired, so I went to bed.", explanation: "Use 'so' to show result." },
      { id: "u1-comb-2", category: "Sentence Combining", type: "text", question: "Combine: 'It was raining. We played soccer.'", correctAnswer: "Although it was raining, we played soccer.", explanation: "Use 'although' to show contrast." },
      { id: "u1-comb-3", category: "Sentence Combining", type: "text", question: "Combine: 'She likes tea. He likes coffee.'", correctAnswer: "She likes tea, but he likes coffee.", explanation: "Use 'but' for contrast." },
      { id: "u1-comb-4", category: "Sentence Combining", type: "text", question: "Combine: 'I studied hard. I passed the test.'", correctAnswer: "Because I studied hard, I passed the test.", explanation: "Use 'because' for reason." },
      { id: "u1-comb-5", category: "Sentence Combining", type: "text", question: "Combine: 'You can come with us. You can stay here.'", correctAnswer: "You can come with us, or you can stay here.", explanation: "Use 'or' for choice." },
      { id: "u1-comb-6", category: "Sentence Combining", type: "text", question: "Combine: 'The sun rose. The birds started singing.'", correctAnswer: "When the sun rose, the birds started singing.", explanation: "Use 'when' for time." },
      { id: "u1-comb-7", category: "Sentence Combining", type: "text", question: "Combine: 'He is very rich. He is not happy.'", correctAnswer: "He is very rich, yet he is not happy.", explanation: "Use 'yet' for contrast." },
      { id: "u1-comb-8", category: "Sentence Combining", type: "text", question: "Combine: 'I finish my work. I will go home.'", correctAnswer: "As soon as I finish my work, I will go home.", explanation: "Use 'as soon as' for immediate time." },
      { id: "u1-comb-9", category: "Sentence Combining", type: "text", question: "Combine: 'The movie was long. It was interesting.'", correctAnswer: "The movie was long, but it was interesting.", explanation: "Use 'but' for contrast." },
      { id: "u1-comb-10", category: "Sentence Combining", type: "text", question: "Combine: 'We were hungry. We stopped at a cafe.'", correctAnswer: "Since we were hungry, we stopped at a cafe.", explanation: "Use 'since' for reason." },
      { id: "u1-comb-11", category: "Sentence Combining", type: "text", question: "Combine: 'I have a cat. I have a dog.'", correctAnswer: "I have a cat and a dog.", explanation: "Simple combination with 'and'." },
      { id: "u1-comb-12", category: "Sentence Combining", type: "text", question: "Combine: 'He didn't study. He failed the exam.'", correctAnswer: "He didn't study, so he failed the exam.", explanation: "Use 'so' for result." },
      { id: "u1-comb-13", category: "Sentence Combining", type: "text", question: "Combine: 'The water was cold. We went swimming anyway.'", correctAnswer: "Even though the water was cold, we went swimming.", explanation: "Use 'even though' for contrast." },
      { id: "u1-comb-14", category: "Sentence Combining", type: "text", question: "Combine: 'I'll see you tomorrow. It rains.'", correctAnswer: "I'll see you tomorrow unless it rains.", explanation: "Use 'unless' for condition." },
      { id: "u1-comb-15", category: "Sentence Combining", type: "text", question: "Combine: 'She was tired. She finished the marathon.'", correctAnswer: "Although she was tired, she finished the marathon.", explanation: "Use 'although' for contrast." }
    ]
  },
  {
    id: "u2",
    title: "Unit 2: Descriptive Writing",
    description: "Learn to use adjectives, similes, and prepositional phrases to create vivid images.",
    writingPrompt: "Describe your favorite meal in 5 sentences. Use at least 3 descriptive adjectives and one simile.",
    topicExplanations: {
      "Adjectives": {
        title: "Adjective Order",
        content: `
          <div class="space-y-4">
            <p>When using multiple adjectives to describe a noun, they usually follow a specific order in English.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100 overflow-x-auto">
              <table class="min-w-full text-[10px] text-brand-700">
                <thead>
                  <tr class="border-b border-brand-200">
                    <th class="text-left pb-1">1. Opinion</th>
                    <th class="text-left pb-1">2. Size</th>
                    <th class="text-left pb-1">3. Age</th>
                    <th class="text-left pb-1">4. Shape</th>
                    <th class="text-left pb-1">5. Color</th>
                    <th class="text-left pb-1">6. Origin</th>
                    <th class="text-left pb-1">7. Material</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="pt-1 italic">beautiful</td>
                    <td class="pt-1 italic">large</td>
                    <td class="pt-1 italic">old</td>
                    <td class="pt-1 italic">round</td>
                    <td class="pt-1 italic">red</td>
                    <td class="pt-1 italic">Italian</td>
                    <td class="pt-1 italic">marble</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="text-xs text-brand-600 italic">Example: A <span class="font-bold">beautiful large old round red Italian marble</span> table.</p>
          </div>
        `
      },
      "Similes": {
        title: "Using Similes",
        content: `
          <div class="space-y-4">
            <p>A <strong>simile</strong> is a comparison of two unlike things using the words "like" or "as." Similes make your writing more descriptive and interesting.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Using "as...as"</h6>
                <p class="text-xs text-brand-700">Compares qualities.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: He is as busy as a bee.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Using "like"</h6>
                <p class="text-xs text-brand-700">Compares appearance or behavior.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: The dog looked like a mop.</p>
              </div>
            </div>
          </div>
        `
      },
      "Prepositions": {
        title: "Prepositional Phrases",
        content: `
          <div class="space-y-4">
            <p><strong>Prepositional phrases</strong> add information about time, location, direction, or manner. They start with a preposition (in, on, at, by, with, etc.).</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-1">
                <li><strong>Location:</strong> The keys are <span class="font-bold">under the table</span>.</li>
                <li><strong>Time:</strong> The class starts <span class="font-bold">at 9 o'clock</span>.</li>
                <li><strong>Direction:</strong> We walked <span class="font-bold">toward the park</span>.</li>
                <li><strong>Manner:</strong> She spoke <span class="font-bold">with confidence</span>.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Details": {
        title: "Adding Details",
        content: `
          <div class="space-y-4">
            <p>Good descriptive writing "shows" the reader instead of just "telling" them. Adding specific details makes your writing more vivid.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700"><span class="italic">Telling:</span> The food was good.</p>
              <p class="text-sm text-brand-900 font-bold mt-2"><span class="italic">Showing:</span> The pizza was hot and cheesy with a crispy crust.</p>
            </div>
          </div>
        `
      },
      "Sensory Details": {
        title: "The Five Senses",
        content: `
          <div class="space-y-4">
            <p>Use details that appeal to the reader's five senses to create a complete picture.</p>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
              <div class="bg-brand-50 p-2 rounded-lg border border-brand-100 text-center">
                <p class="text-[10px] font-bold">Sight</p>
                <p class="text-[8px] text-brand-600">colors, shapes</p>
              </div>
              <div class="bg-brand-50 p-2 rounded-lg border border-brand-100 text-center">
                <p class="text-[10px] font-bold">Smell</p>
                <p class="text-[8px] text-brand-600">aroma, scent</p>
              </div>
              <div class="bg-brand-50 p-2 rounded-lg border border-brand-100 text-center">
                <p class="text-[10px] font-bold">Sound</p>
                <p class="text-[8px] text-brand-600">echo, rumble</p>
              </div>
              <div class="bg-brand-50 p-2 rounded-lg border border-brand-100 text-center">
                <p class="text-[10px] font-bold">Taste</p>
                <p class="text-[8px] text-brand-600">sweet, bitter</p>
              </div>
              <div class="bg-brand-50 p-2 rounded-lg border border-brand-100 text-center">
                <p class="text-[10px] font-bold">Touch</p>
                <p class="text-[8px] text-brand-600">rough, smooth</p>
              </div>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Adjective Order (15 items)
      { id: "u2-ao-1", category: "Adjectives", type: "multiple-choice", question: "Correct order: (Mexican / delicious / food)", options: ["Mexican delicious food", "delicious Mexican food"], correctAnswer: "delicious Mexican food", explanation: "Opinion before Origin." },
      { id: "u2-ao-2", category: "Adjectives", type: "multiple-choice", question: "Correct order: (wooden / huge / table)", options: ["huge wooden table", "wooden huge table"], correctAnswer: "huge wooden table", explanation: "Size before Material." },
      { id: "u2-ao-3", category: "Adjectives", type: "multiple-choice", question: "Correct order: (blue / bright / lights)", options: ["blue bright lights", "bright blue lights"], correctAnswer: "bright blue lights", explanation: "Quality before Color." },
      { id: "u2-ao-4", category: "Adjectives", type: "multiple-choice", question: "Correct order: (old / marble / staircase)", options: ["old marble staircase", "marble old staircase"], correctAnswer: "old marble staircase", explanation: "Age before Material." },
      { id: "u2-ao-5", category: "Adjectives", type: "multiple-choice", question: "Correct order: (new / small / table)", options: ["new small table", "small new table"], correctAnswer: "small new table", explanation: "Size before Age." },
      { id: "u2-ao-6", category: "Adjectives", type: "multiple-choice", question: "Correct order: (red / beautiful / rose)", options: ["red beautiful rose", "beautiful red rose"], correctAnswer: "beautiful red rose", explanation: "Opinion before Color." },
      { id: "u2-ao-7", category: "Adjectives", type: "multiple-choice", question: "Correct order: (leather / brown / jacket)", options: ["leather brown jacket", "brown leather jacket"], correctAnswer: "brown leather jacket", explanation: "Color before Material." },
      { id: "u2-ao-8", category: "Adjectives", type: "multiple-choice", question: "Correct order: (Italian / expensive / car)", options: ["Italian expensive car", "expensive Italian car"], correctAnswer: "expensive Italian car", explanation: "Opinion before Origin." },
      { id: "u2-ao-9", category: "Adjectives", type: "multiple-choice", question: "Correct order: (round / large / clock)", options: ["round large clock", "large round clock"], correctAnswer: "large round clock", explanation: "Size before Shape." },
      { id: "u2-ao-10", category: "Adjectives", type: "multiple-choice", question: "Correct order: (cotton / white / shirt)", options: ["cotton white shirt", "white cotton shirt"], correctAnswer: "white cotton shirt", explanation: "Color before Material." },
      { id: "u2-ao-11", category: "Adjectives", type: "multiple-choice", question: "Correct order: (antique / small / ring)", options: ["antique small ring", "small antique ring"], correctAnswer: "small antique ring", explanation: "Size before Age." },
      { id: "u2-ao-12", category: "Adjectives", type: "multiple-choice", question: "Correct order: (square / tiny / box)", options: ["square tiny box", "tiny square box"], correctAnswer: "tiny square box", explanation: "Size before Shape." },
      { id: "u2-ao-13", category: "Adjectives", type: "multiple-choice", question: "Correct order: (green / ugly / sweater)", options: ["green ugly sweater", "ugly green sweater"], correctAnswer: "ugly green sweater", explanation: "Opinion before Color." },
      { id: "u2-ao-14", category: "Adjectives", type: "multiple-choice", question: "Correct order: (metal / heavy / gate)", options: ["metal heavy gate", "heavy metal gate"], correctAnswer: "heavy metal gate", explanation: "Size/Weight before Material." },
      { id: "u2-ao-15", category: "Adjectives", type: "multiple-choice", question: "Correct order: (Japanese / new / camera)", options: ["Japanese new camera", "new Japanese camera"], correctAnswer: "new Japanese camera", explanation: "Age before Origin." },

      // Similes (15 items)
      { id: "u2-si-1", category: "Similes", type: "text", question: "Complete: 'He is as clever as a _______.'", correctAnswer: "fox", explanation: "Common simile." },
      { id: "u2-si-2", category: "Similes", type: "text", question: "Complete: 'The dog looked like a _______.'", correctAnswer: "mop", explanation: "Textbook example." },
      { id: "u2-si-3", category: "Similes", type: "text", question: "Complete: 'The stars lined the night sky like a _______.'", correctAnswer: "diamond necklace", explanation: "Vivid imagery." },
      { id: "u2-si-4", category: "Similes", type: "text", question: "Complete: 'The cake is as _______ as a cloud.'", correctAnswer: "light", explanation: "Texture comparison." },
      { id: "u2-si-5", category: "Similes", type: "text", question: "Complete: 'My favorite music is like _______.'", correctAnswer: "a warm blanket", explanation: "Comfort comparison." },
      { id: "u2-si-6", category: "Similes", type: "text", question: "Complete: 'The air was as huge as a _______.'", correctAnswer: "castle", explanation: "Vastness comparison." },
      { id: "u2-si-7", category: "Similes", type: "text", question: "Complete: 'She is as busy as a _______.'", correctAnswer: "bee", explanation: "Common simile." },
      { id: "u2-si-8", category: "Similes", type: "text", question: "Complete: 'The water was as clear as _______.'", correctAnswer: "glass", explanation: "Clarity comparison." },
      { id: "u2-si-9", category: "Similes", type: "text", question: "Complete: 'He is as strong as an _______.'", correctAnswer: "ox", explanation: "Strength comparison." },
      { id: "u2-si-10", category: "Similes", type: "text", question: "Complete: 'The room was as cold as _______.'", correctAnswer: "ice", explanation: "Temperature comparison." },
      { id: "u2-si-11", category: "Similes", type: "text", question: "Complete: 'Her hair was as wet as _______.'", correctAnswer: "noodles", explanation: "Textbook example." },
      { id: "u2-si-12", category: "Similes", type: "text", question: "Complete: 'The sun was like a _______ ball of fire.'", correctAnswer: "glowing", explanation: "Shakespearean simile." },
      { id: "u2-si-13", category: "Similes", type: "text", question: "Complete: 'My love is like a red, red _______.'", correctAnswer: "rose", explanation: "Robert Burns simile." },
      { id: "u2-si-14", category: "Similes", type: "text", question: "Complete: 'The cold wind cut sharply like a _______.'", correctAnswer: "knife", explanation: "Sharpness comparison." },
      { id: "u2-si-15", category: "Similes", type: "text", question: "Complete: 'Their friendship is as solid as a _______.'", correctAnswer: "rock", explanation: "Stability comparison." },

      // Prepositions (15 items)
      { id: "u2-pr-1", category: "Prepositions", type: "text", question: "Add time: 'Yesterday _______ I took my sister to the market.'", correctAnswer: "at 3 o'clock", explanation: "Use 'at' for time." },
      { id: "u2-pr-2", category: "Prepositions", type: "text", question: "Add direction: 'We headed _______ for a picnic.'", correctAnswer: "toward the sunshine", explanation: "Use 'toward'." },
      { id: "u2-pr-3", category: "Prepositions", type: "text", question: "Add location: 'Cheeses were arranged _______.'", correctAnswer: "in rows", explanation: "Specifies arrangement." },
      { id: "u2-pr-4", category: "Prepositions", type: "text", question: "Add direction: 'The idea was to carry the food _______.'", correctAnswer: "across the street", explanation: "Use 'across'." },
      { id: "u2-pr-5", category: "Prepositions", type: "text", question: "Add manner: 'We waited _______.'", correctAnswer: "in anticipation", explanation: "Describes the feeling." },
      { id: "u2-pr-6", category: "Prepositions", type: "text", question: "Add location: 'The boat rested _______.'", correctAnswer: "on the bay floor", explanation: "Specifies resting place." },
      { id: "u2-pr-7", category: "Prepositions", type: "text", question: "Add time: 'The market opens _______.'", correctAnswer: "at six in the morning", explanation: "Specific time." },
      { id: "u2-pr-8", category: "Prepositions", type: "text", question: "Add location: 'The restaurant is _______.'", correctAnswer: "on the corner", explanation: "Specifies location." },
      { id: "u2-pr-9", category: "Prepositions", type: "text", question: "Add direction: 'The birds flew _______.'", correctAnswer: "over the mountains", explanation: "Use 'over'." },
      { id: "u2-pr-10", category: "Prepositions", type: "text", question: "Add manner: 'He looked _______.'", correctAnswer: "with interest", explanation: "Describes the gaze." },
      { id: "u2-pr-11", category: "Prepositions", type: "text", question: "Add time: 'The class starts _______.'", correctAnswer: "on Monday", explanation: "Use 'on' for days." },
      { id: "u2-pr-12", category: "Prepositions", type: "text", question: "Add location: 'The keys are _______.'", correctAnswer: "under the table", explanation: "Specifies position." },
      { id: "u2-pr-13", category: "Prepositions", type: "text", question: "Add direction: 'The car drove _______.'", correctAnswer: "through the tunnel", explanation: "Use 'through'." },
      { id: "u2-pr-14", category: "Prepositions", type: "text", question: "Add manner: 'She spoke _______.'", correctAnswer: "with confidence", explanation: "Describes the speech." },
      { id: "u2-pr-15", category: "Prepositions", type: "text", question: "Add location: 'The painting hangs _______.'", correctAnswer: "above the fireplace", explanation: "Specifies position." },

      // Details in Sentences (15 items)
      { id: "u2-dt-1", category: "Details", type: "text", question: "Add details: 'The crabs were good.'", correctAnswer: "The crabs were tender and sweet with a salty taste.", explanation: "Adds sensory details." },
      { id: "u2-dt-2", category: "Details", type: "text", question: "Add details: 'He bought some fruit.'", correctAnswer: "He bought some sweet, juicy strawberries.", explanation: "Adds descriptive adjectives." },
      { id: "u2-dt-3", category: "Details", type: "text", question: "Add details: 'She walked to the door.'", correctAnswer: "She tiptoed to the door.", explanation: "Uses a more specific verb." },
      { id: "u2-dt-4", category: "Details", type: "text", question: "Add details: 'The sun was hot.'", correctAnswer: "The blazing sun scorched the dry earth.", explanation: "Adds intensity and effect." },
      { id: "u2-dt-5", category: "Details", type: "text", question: "Add details: 'The room was messy.'", correctAnswer: "Piles of clothes and old newspapers covered the floor.", explanation: "Shows rather than tells." },
      { id: "u2-dt-6", category: "Details", type: "text", question: "Add details: 'The car was old.'", correctAnswer: "The rusty, blue car rattled as it drove down the road.", explanation: "Adds visual and auditory details." },
      { id: "u2-dt-7", category: "Details", type: "text", question: "Add details: 'The garden was beautiful.'", correctAnswer: "Vibrant roses and fragrant lilies filled the colorful garden.", explanation: "Adds specific plant names and sensory details." },
      { id: "u2-dt-8", category: "Details", type: "text", question: "Add details: 'The music was loud.'", correctAnswer: "The thumping bass of the music vibrated through the walls.", explanation: "Adds physical sensation." },
      { id: "u2-dt-9", category: "Details", type: "text", question: "Add details: 'The coffee was strong.'", correctAnswer: "The dark, bitter coffee woke me up instantly.", explanation: "Adds taste and effect." },
      { id: "u2-dt-10", category: "Details", type: "text", question: "Add details: 'The child was happy.'", correctAnswer: "The child giggled and clapped her hands with joy.", explanation: "Shows happiness through action." },
      { id: "u2-dt-11", category: "Details", type: "text", question: "Add details: 'The wind blew.'", correctAnswer: "The howling wind whipped through the trees.", explanation: "Adds sound and intensity." },
      { id: "u2-dt-12", category: "Details", type: "text", question: "Add details: 'The food smelled good.'", correctAnswer: "The aroma of fresh-baked bread filled the kitchen.", explanation: "Adds specific scent." },
      { id: "u2-dt-13", category: "Details", type: "text", question: "Add details: 'The dog barked.'", correctAnswer: "The tiny terrier yapped incessantly at the mailman.", explanation: "Adds breed and specific sound." },
      { id: "u2-dt-14", category: "Details", type: "text", question: "Add details: 'The rain fell.'", correctAnswer: "A gentle drizzle dampened the pavement.", explanation: "Adds type of rain and effect." },
      { id: "u2-dt-15", category: "Details", type: "text", question: "Add details: 'The mountain was high.'", correctAnswer: "The snow-capped peak of the mountain reached into the clouds.", explanation: "Adds visual grandeur." },

      // Sensory Details (15 items)
      { id: "u2-sd-1", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The aroma of fresh coffee filled the air.'", options: ["Sight", "Smell", "Sound"], correctAnswer: "Smell", explanation: "Aroma refers to scent." },
      { id: "u2-sd-2", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The rough bark of the tree scratched my hand.'", options: ["Touch", "Taste", "Sight"], correctAnswer: "Touch", explanation: "Rough and scratched refer to physical sensation." },
      { id: "u2-sd-3", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The bright neon lights flickered in the dark.'", options: ["Sight", "Sound", "Smell"], correctAnswer: "Sight", explanation: "Bright and lights refer to vision." },
      { id: "u2-sd-4", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The thunder rumbled in the distance.'", options: ["Sound", "Touch", "Taste"], correctAnswer: "Sound", explanation: "Thunder and rumbled refer to hearing." },
      { id: "u2-sd-5", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The sweet, juicy peach melted in my mouth.'", options: ["Taste", "Smell", "Sight"], correctAnswer: "Taste", explanation: "Sweet and juicy refer to flavor." },
      { id: "u2-sd-6", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The cold wind bit at my ears.'", options: ["Touch", "Sound", "Sight"], correctAnswer: "Touch", explanation: "Cold and bit refer to physical sensation." },
      { id: "u2-sd-7", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The vibrant colors of the sunset were breathtaking.'", options: ["Sight", "Smell", "Sound"], correctAnswer: "Sight", explanation: "Colors and sunset refer to vision." },
      { id: "u2-sd-8", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The high-pitched whistle of the train echoed.'", options: ["Sound", "Taste", "Touch"], correctAnswer: "Sound", explanation: "Whistle and echoed refer to hearing." },
      { id: "u2-sd-9", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The pungent smell of onions filled the kitchen.'", options: ["Smell", "Sight", "Touch"], correctAnswer: "Smell", explanation: "Pungent and smell refer to scent." },
      { id: "u2-sd-10", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The velvet fabric felt smooth against her skin.'", options: ["Touch", "Taste", "Sound"], correctAnswer: "Touch", explanation: "Velvet and smooth refer to physical sensation." },
      { id: "u2-sd-11", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The bitter taste of the medicine made him wince.'", options: ["Taste", "Smell", "Sight"], correctAnswer: "Taste", explanation: "Bitter and taste refer to flavor." },
      { id: "u2-sd-12", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The shimmering water reflected the moonlight.'", options: ["Sight", "Sound", "Touch"], correctAnswer: "Sight", explanation: "Shimmering and reflected refer to vision." },
      { id: "u2-sd-13", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The soft chirping of birds woke me up.'", options: ["Sound", "Smell", "Taste"], correctAnswer: "Sound", explanation: "Chirping refers to hearing." },
      { id: "u2-sd-14", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The salty sea air stung my eyes.'", options: ["Smell", "Touch", "Sight"], correctAnswer: "Smell", explanation: "Salty air refers to scent/taste." },
      { id: "u2-sd-15", category: "Sensory Details", type: "multiple-choice", question: "Which sense: 'The sticky sap clung to my fingers.'", options: ["Touch", "Sound", "Sight"], correctAnswer: "Touch", explanation: "Sticky and clung refer to physical sensation." },
    ]
  },
  {
    id: "u3",
    title: "Unit 3: Narrative Writing",
    description: "Learn to tell stories using past tenses, sequence markers, and vivid details.",
    writingPrompt: "Tell a short story about a time you were surprised in 5 sentences. Use at least one past continuous sentence and two sequence connectors.",
    topicExplanations: {
      "Grammar": {
        title: "Past Continuous",
        content: `
          <div class="space-y-4">
            <p>The <strong>past continuous</strong> (was/were + -ing) is used to describe an action that was in progress at a specific time in the past or was interrupted by another action.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">Usage:</p>
              <ul class="list-disc ml-5 mt-2 text-sm text-brand-700 space-y-1">
                <li><strong>Background action:</strong> "The sun <span class='font-bold'>was shining</span> when we left."</li>
                <li><strong>Interrupted action:</strong> "I <span class='font-bold'>was walking</span> to school when I saw a cat."</li>
                <li><strong>Simultaneous actions:</strong> "She <span class='font-bold'>was cooking</span> while he <span class='font-bold'>was reading</span>."</li>
              </ul>
            </div>
          </div>
        `
      },
      "Conjunctions": {
        title: "Subordinating Conjunctions of Time",
        content: `
          <div class="space-y-4">
            <p>In narrative writing, conjunctions help show the relationship between events in time.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-1">
                <li><strong>While / As:</strong> Simultaneous actions.</li>
                <li><strong>When / As soon as:</strong> One action happens immediately after another.</li>
                <li><strong>Until:</strong> Up to a certain point in time.</li>
                <li><strong>Before / After:</strong> Order of events.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Sequence": {
        title: "Sequence Connectors",
        content: `
          <div class="space-y-4">
            <p>Sequence connectors help the reader follow the order of events in a story.</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Beginning</h6>
                <p class="text-xs text-brand-700">First, Initially, To begin with.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Middle</h6>
                <p class="text-xs text-brand-700">Then, Next, After that, Meanwhile.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">End</h6>
                <p class="text-xs text-brand-700">Finally, Eventually, At last.</p>
              </div>
            </div>
          </div>
        `
      },
      "Past Tenses": {
        title: "Past Simple vs. Past Continuous",
        content: `
          <div class="space-y-4">
            <p>Narratives often combine the past simple and past continuous to show how events relate.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">Use <strong>past continuous</strong> for the longer, background action and <strong>past simple</strong> for the shorter, sudden event that interrupts it.</p>
              <p class="text-xs font-mono mt-2 text-brand-600">Example: While I <span class="font-bold">was sleeping</span> (long action), the phone <span class="font-bold">rang</span> (short action).</p>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Past Continuous (15 items)
      { id: "u3-pc-1", category: "Grammar", type: "text", question: "Complete: 'While I _______ (walk) to school, I saw a cat.'", correctAnswer: "was walking", explanation: "Use past continuous for background action." },
      { id: "u3-pc-2", category: "Grammar", type: "text", question: "Complete: 'They _______ (play) soccer when it started to rain.'", correctAnswer: "were playing", explanation: "Use past continuous for interrupted action." },
      { id: "u3-pc-3", category: "Grammar", type: "text", question: "Complete: 'At 8 PM last night, I _______ (study).'", correctAnswer: "was studying", explanation: "Use past continuous for specific time in the past." },
      { id: "u3-pc-4", category: "Grammar", type: "text", question: "Complete: 'She _______ (cook) dinner while he was reading.'", correctAnswer: "was cooking", explanation: "Simultaneous past actions." },
      { id: "u3-pc-5", category: "Grammar", type: "text", question: "Complete: 'The sun _______ (shine) when we left.'", correctAnswer: "was shining", explanation: "Background setting." },
      { id: "u3-pc-6", category: "Grammar", type: "text", question: "Complete: 'What _______ you _______ (do) at 10 AM?'", correctAnswer: "were doing", explanation: "Question form." },
      { id: "u3-pc-7", category: "Grammar", type: "text", question: "Complete: 'I _______ not _______ (sleep) when you called.'", correctAnswer: "was sleeping", explanation: "Negative form." },
      { id: "u3-pc-8", category: "Grammar", type: "text", question: "Complete: 'Birds _______ (sing) in the trees.'", correctAnswer: "were singing", explanation: "Background atmosphere." },
      { id: "u3-pc-9", category: "Grammar", type: "text", question: "Complete: 'The children _______ (laugh) loudly.'", correctAnswer: "were laughing", explanation: "Ongoing past action." },
      { id: "u3-pc-10", category: "Grammar", type: "text", question: "Complete: 'He _______ (drive) too fast.'", correctAnswer: "was driving", explanation: "Ongoing past state." },
      { id: "u3-pc-11", category: "Grammar", type: "text", question: "Complete: 'We _______ (wait) for the bus.'", correctAnswer: "were waiting", explanation: "Ongoing past action." },
      { id: "u3-pc-12", category: "Grammar", type: "text", question: "Complete: 'The wind _______ (blow) hard.'", correctAnswer: "was blowing", explanation: "Background weather." },
      { id: "u3-pc-13", category: "Grammar", type: "text", question: "Complete: 'She _______ (wear) a red dress.'", correctAnswer: "was wearing", explanation: "Description in the past." },
      { id: "u3-pc-14", category: "Grammar", type: "text", question: "Complete: 'They _______ (talk) about the movie.'", correctAnswer: "were talking", explanation: "Ongoing past conversation." },
      { id: "u3-pc-15", category: "Grammar", type: "text", question: "Complete: 'I _______ (dream) about flying.'", correctAnswer: "was dreaming", explanation: "Ongoing past experience." },

      // Conjunctions (15 items)
      { id: "u3-cj-1", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'I went home _______ I was tired.'", options: ["because", "although", "while"], correctAnswer: "because", explanation: "Shows reason." },
      { id: "u3-cj-2", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ it was raining, we went for a walk.'", options: ["Because", "Although", "Since"], correctAnswer: "Although", explanation: "Shows contrast." },
      { id: "u3-cj-3", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'I will call you _______ I arrive.'", options: ["as soon as", "until", "unless"], correctAnswer: "as soon as", explanation: "Shows immediate time." },
      { id: "u3-cj-4", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'He didn't stop _______ he reached the top.'", options: ["until", "since", "while"], correctAnswer: "until", explanation: "Shows point in time." },
      { id: "u3-cj-5", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ I was eating, the phone rang.'", options: ["While", "Because", "Unless"], correctAnswer: "While", explanation: "Shows simultaneous time." },
      { id: "u3-cj-6", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'You can't go _______ you finish your work.'", options: ["unless", "if", "when"], correctAnswer: "unless", explanation: "Shows condition." },
      { id: "u3-cj-7", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ he is young, he is very wise.'", options: ["Even though", "Because", "Since"], correctAnswer: "Even though", explanation: "Shows contrast." },
      { id: "u3-cj-8", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'I have known her _______ we were children.'", options: ["since", "for", "during"], correctAnswer: "since", explanation: "Shows starting point." },
      { id: "u3-cj-9", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ you are here, let's start.'", options: ["Since", "Although", "Until"], correctAnswer: "Since", explanation: "Shows reason/time." },
      { id: "u3-cj-10", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'I'll wait _______ you are ready.'", options: ["until", "while", "as soon as"], correctAnswer: "until", explanation: "Shows duration." },
      { id: "u3-cj-11", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ it was late, he kept working.'", options: ["Though", "Because", "Since"], correctAnswer: "Though", explanation: "Shows contrast." },
      { id: "u3-cj-12", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'I'll go _______ you want me to.'", options: ["if", "unless", "until"], correctAnswer: "if", explanation: "Shows condition." },
      { id: "u3-cj-13", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ I saw him, I knew something was wrong.'", options: ["As soon as", "While", "Until"], correctAnswer: "As soon as", explanation: "Shows immediate reaction." },
      { id: "u3-cj-14", category: "Conjunctions", type: "multiple-choice", question: "Choose: 'He stayed home _______ he was sick.'", options: ["because", "although", "unless"], correctAnswer: "because", explanation: "Shows reason." },
      { id: "u3-cj-15", category: "Conjunctions", type: "multiple-choice", question: "Choose: '_______ it's expensive, I'll buy it.'", options: ["Even if", "Because", "Since"], correctAnswer: "Even if", explanation: "Shows condition/contrast." },

      // Sequence (15 items)
      { id: "u3-sq-1", category: "Sequence", type: "multiple-choice", question: "Which indicates the start?", options: ["Finally", "First", "Then"], correctAnswer: "First", explanation: "Starts a sequence." },
      { id: "u3-sq-2", category: "Sequence", type: "multiple-choice", question: "Which indicates the end?", options: ["Initially", "Next", "Eventually"], correctAnswer: "Eventually", explanation: "Shows final result." },
      { id: "u3-sq-3", category: "Sequence", type: "multiple-choice", question: "Which indicates a middle step?", options: ["First of all", "After that", "To conclude"], correctAnswer: "After that", explanation: "Continues a sequence." },
      { id: "u3-sq-4", category: "Sequence", type: "multiple-choice", question: "Which indicates a sudden event?", options: ["Suddenly", "Gradually", "Meanwhile"], correctAnswer: "Suddenly", explanation: "Shows unexpected change." },
      { id: "u3-sq-5", category: "Sequence", type: "multiple-choice", question: "Which indicates simultaneous events?", options: ["Later", "Meanwhile", "Next"], correctAnswer: "Meanwhile", explanation: "Shows two things happening at once." },
      { id: "u3-sq-6", category: "Sequence", type: "multiple-choice", question: "Which indicates a later time?", options: ["Before", "Afterward", "Soon"], correctAnswer: "Afterward", explanation: "Shows subsequent time." },
      { id: "u3-sq-7", category: "Sequence", type: "multiple-choice", question: "Which indicates the very first step?", options: ["Initially", "Then", "Finally"], correctAnswer: "Initially", explanation: "Shows beginning." },
      { id: "u3-sq-8", category: "Sequence", type: "multiple-choice", question: "Which indicates a transition?", options: ["In addition", "Subsequently", "However"], correctAnswer: "Subsequently", explanation: "Shows following step." },
      { id: "u3-sq-9", category: "Sequence", type: "multiple-choice", question: "Which indicates a conclusion?", options: ["At last", "Next", "First"], correctAnswer: "At last", explanation: "Shows end of waiting/process." },
      { id: "u3-sq-10", category: "Sequence", type: "multiple-choice", question: "Which indicates a quick follow-up?", options: ["Soon after", "Much later", "Beforehand"], correctAnswer: "Soon after", explanation: "Shows short interval." },
      { id: "u3-sq-11", category: "Sequence", type: "multiple-choice", question: "Which indicates a prior event?", options: ["Previously", "Next", "Then"], correctAnswer: "Previously", explanation: "Shows earlier time." },
      { id: "u3-sq-12", category: "Sequence", type: "multiple-choice", question: "Which indicates a final summary?", options: ["In the end", "To begin with", "Second"], correctAnswer: "In the end", explanation: "Shows final outcome." },
      { id: "u3-sq-13", category: "Sequence", type: "multiple-choice", question: "Which indicates a second step?", options: ["Secondly", "Finally", "Initially"], correctAnswer: "Secondly", explanation: "Shows order." },
      { id: "u3-sq-14", category: "Sequence", type: "multiple-choice", question: "Which indicates a gradual change?", options: ["Gradually", "Suddenly", "Immediately"], correctAnswer: "Gradually", explanation: "Shows slow process." },
      { id: "u3-sq-15", category: "Sequence", type: "multiple-choice", question: "Which indicates an immediate action?", options: ["Immediately", "Later", "Eventually"], correctAnswer: "Immediately", explanation: "Shows no delay." },

      // Past Simple vs Continuous (15 items)
      { id: "u3-pc-16", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'I _______ (read) when the phone _______ (ring).'", options: ["was reading / rang", "read / was ringing", "was reading / was ringing"], correctAnswer: "was reading / rang", explanation: "Ongoing action interrupted by a sudden event." },
      { id: "u3-pc-17", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'While we _______ (walk), we _______ (see) a deer.'", options: ["were walking / saw", "walked / were seeing", "were walking / were seeing"], correctAnswer: "were walking / saw", explanation: "Ongoing action interrupted by a sudden event." },
      { id: "u3-pc-18", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'She _______ (cook) dinner while he _______ (set) the table.'", options: ["was cooking / was setting", "cooked / set", "was cooking / set"], correctAnswer: "was cooking / was setting", explanation: "Two simultaneous ongoing actions." },
      { id: "u3-pc-19", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'When I _______ (arrive), they _______ (leave).'", options: ["arrived / were leaving", "was arriving / left", "arrived / left"], correctAnswer: "arrived / were leaving", explanation: "A sudden event during an ongoing action." },
      { id: "u3-pc-20", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'He _______ (sleep) when the alarm _______ (go) off.'", options: ["was sleeping / went", "slept / was going", "was sleeping / was going"], correctAnswer: "was sleeping / went", explanation: "Ongoing action interrupted." },
      { id: "u3-pc-21", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'They _______ (talk) when the teacher _______ (enter).'", options: ["were talking / entered", "talked / was entering", "were talking / were entering"], correctAnswer: "were talking / entered", explanation: "Ongoing action interrupted." },
      { id: "u3-pc-22", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'I _______ (watch) TV while she _______ (study).'", options: ["was watching / was studying", "watched / studied", "was watching / studied"], correctAnswer: "was watching / was studying", explanation: "Simultaneous ongoing actions." },
      { id: "u3-pc-23", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'The sun _______ (shine) when I _______ (wake) up.'", options: ["was shining / woke", "shone / was waking", "was shining / was waking"], correctAnswer: "was shining / woke", explanation: "Background state during a sudden event." },
      { id: "u3-pc-24", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'We _______ (wait) for the bus when it _______ (start) to snow.'", options: ["were waiting / started", "waited / was starting", "were waiting / was starting"], correctAnswer: "were waiting / started", explanation: "Ongoing action interrupted." },
      { id: "u3-pc-25", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'She _______ (drive) when she _______ (see) the accident.'", options: ["was driving / saw", "drove / was seeing", "was driving / was seeing"], correctAnswer: "was driving / saw", explanation: "Ongoing action interrupted." },
      { id: "u3-pc-26", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'I _______ (not / listen) when he _______ (speak).'", options: ["wasn't listening / spoke", "didn't listen / was speaking", "wasn't listening / was speaking"], correctAnswer: "wasn't listening / spoke", explanation: "Ongoing state during a sudden event." },
      { id: "u3-pc-27", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'They _______ (play) cards while it _______ (rain).'", options: ["were playing / was raining", "played / rained", "were playing / rained"], correctAnswer: "were playing / was raining", explanation: "Simultaneous ongoing actions." },
      { id: "u3-pc-28", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'When the bell _______ (ring), the students _______ (run) out.'", options: ["rang / ran", "was ringing / were running", "rang / were running"], correctAnswer: "rang / ran", explanation: "Sequence of sudden events." },
      { id: "u3-pc-29", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'He _______ (fall) while he _______ (run).'", options: ["fell / was running", "was falling / ran", "fell / ran"], correctAnswer: "fell / was running", explanation: "Sudden event during an ongoing action." },
      { id: "u3-pc-30", category: "Past Tenses", type: "multiple-choice", question: "Choose: 'I _______ (see) her while I _______ (wait) for the train.'", options: ["saw / was waiting", "was seeing / waited", "saw / waited"], correctAnswer: "saw / was waiting", explanation: "Sudden event during an ongoing action." },
    ]
  },
  {
    id: "u4",
    title: "Unit 4: Comparison & Contrast",
    description: "Learn to analyze similarities and differences using connectors and comparatives.",
    writingPrompt: "Compare two cities you know well in 5 sentences. Use at least two comparison connectors and one superlative.",
    topicExplanations: {
      "Connectors": {
        title: "Comparison & Contrast Connectors",
        content: `
          <div class="space-y-4">
            <p>Use specific words to signal whether you are discussing similarities or differences.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Similarity</h6>
                <p class="text-xs text-brand-700">Similarly, Likewise, Also, Both, Just as.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Contrast</h6>
                <p class="text-xs text-brand-700">However, On the other hand, Whereas, Unlike, But, Yet.</p>
              </div>
            </div>
          </div>
        `
      },
      "Comparatives": {
        title: "Comparatives & Superlatives",
        content: `
          <div class="space-y-4">
            <p>Use comparative forms to compare two things and superlative forms to compare three or more.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-2">
                <li><strong>Short Adjectives:</strong> fast &rarr; faster &rarr; fastest</li>
                <li><strong>Long Adjectives:</strong> expensive &rarr; more expensive &rarr; most expensive</li>
                <li><strong>Irregular:</strong> good &rarr; better &rarr; best | bad &rarr; worse &rarr; worst</li>
              </ul>
            </div>
          </div>
        `
      },
      "Structure": {
        title: "Organizing Comparison Paragraphs",
        content: `
          <div class="space-y-4">
            <p>There are two main ways to organize a comparison paragraph:</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">1. Block Structure:</p>
              <p class="text-xs text-brand-600 mb-2">Discuss all points about Subject A, then all points about Subject B.</p>
              <p class="text-sm text-brand-700 font-bold">2. Point-by-Point Structure:</p>
              <p class="text-xs text-brand-600">Discuss one point for both subjects, then move to the next point.</p>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Connectors (15 items)
      { id: "u4-cn-1", category: "Connectors", type: "multiple-choice", question: "Which shows similarity?", options: ["However", "Similarly", "In contrast"], correctAnswer: "Similarly", explanation: "Shows likeness." },
      { id: "u4-cn-2", category: "Connectors", type: "multiple-choice", question: "Which shows difference?", options: ["Likewise", "Also", "On the other hand"], correctAnswer: "On the other hand", explanation: "Shows contrast." },
      { id: "u4-cn-3", category: "Connectors", type: "multiple-choice", question: "Which shows a shared quality?", options: ["Both", "Neither", "Unlike"], correctAnswer: "Both", explanation: "Includes two subjects." },
      { id: "u4-cn-4", category: "Connectors", type: "multiple-choice", question: "Which shows a shared lack?", options: ["Both", "Neither", "Like"], correctAnswer: "Neither", explanation: "Excludes two subjects." },
      { id: "u4-cn-5", category: "Connectors", type: "multiple-choice", question: "Which shows a direct contrast?", options: ["Compared to", "In addition", "Whereas"], correctAnswer: "Whereas", explanation: "Used for contrast." },
      { id: "u4-cn-6", category: "Connectors", type: "multiple-choice", question: "Which shows a likeness?", options: ["Just as", "But", "Yet"], correctAnswer: "Just as", explanation: "Shows equality." },
      { id: "u4-cn-7", category: "Connectors", type: "multiple-choice", question: "Which shows a difference?", options: ["Unlike", "Similar to", "As well as"], correctAnswer: "Unlike", explanation: "Shows distinction." },
      { id: "u4-cn-8", category: "Connectors", type: "multiple-choice", question: "Which shows a similarity?", options: ["In the same way", "Conversely", "Instead"], correctAnswer: "In the same way", explanation: "Shows parallel." },
      { id: "u4-cn-9", category: "Connectors", type: "multiple-choice", question: "Which shows a contrast?", options: ["Nevertheless", "Furthermore", "Moreover"], correctAnswer: "Nevertheless", explanation: "Shows concession/contrast." },
      { id: "u4-cn-10", category: "Connectors", type: "multiple-choice", question: "Which shows a similarity?", options: ["Likewise", "Alternatively", "Otherwise"], correctAnswer: "Likewise", explanation: "Shows addition/similarity." },
      { id: "u4-cn-11", category: "Connectors", type: "multiple-choice", question: "Which shows a difference?", options: ["But", "And", "So"], correctAnswer: "But", explanation: "Shows contrast." },
      { id: "u4-cn-12", category: "Connectors", type: "multiple-choice", question: "Which shows a similarity?", options: ["Also", "However", "Still"], correctAnswer: "Also", explanation: "Shows addition." },
      { id: "u4-cn-13", category: "Connectors", type: "multiple-choice", question: "Which shows a contrast?", options: ["Yet", "Or", "Nor"], correctAnswer: "Yet", explanation: "Shows contrast." },
      { id: "u4-cn-14", category: "Connectors", type: "multiple-choice", question: "Which shows a similarity?", options: ["Too", "Instead", "Rather"], correctAnswer: "Too", explanation: "Shows addition at end." },
      { id: "u4-cn-15", category: "Connectors", type: "multiple-choice", question: "Which shows a contrast?", options: ["While", "Because", "Since"], correctAnswer: "While", explanation: "Shows contrast/time." },

      // Comparatives (15 items)
      { id: "u4-cp-1", category: "Comparatives", type: "text", question: "Comparative of 'good':", correctAnswer: "better", explanation: "Irregular form." },
      { id: "u4-cp-2", category: "Comparatives", type: "text", question: "Superlative of 'bad':", correctAnswer: "worst", explanation: "Irregular form." },
      { id: "u4-cp-3", category: "Comparatives", type: "text", question: "Comparative of 'expensive':", correctAnswer: "more expensive", explanation: "Use 'more' for long adjectives." },
      { id: "u4-cp-4", category: "Comparatives", type: "text", question: "Superlative of 'happy':", correctAnswer: "happiest", explanation: "Change 'y' to 'i' and add 'est'." },
      { id: "u4-cp-5", category: "Comparatives", type: "text", question: "Comparative of 'far':", correctAnswer: "farther", explanation: "Irregular form (distance)." },
      { id: "u4-cp-6", category: "Comparatives", type: "text", question: "Comparative of 'intelligent':", correctAnswer: "more intelligent", explanation: "Long adjective." },
      { id: "u4-cp-7", category: "Comparatives", type: "text", question: "Superlative of 'big':", correctAnswer: "biggest", explanation: "Double consonant." },
      { id: "u4-cp-8", category: "Comparatives", type: "text", question: "Comparative of 'busy':", correctAnswer: "busier", explanation: "Change 'y' to 'i'." },
      { id: "u4-cp-9", category: "Comparatives", type: "text", question: "Superlative of 'interesting':", correctAnswer: "most interesting", explanation: "Long adjective." },
      { id: "u4-cp-10", category: "Comparatives", type: "text", question: "Comparative of 'fast':", correctAnswer: "faster", explanation: "Short adjective." },
      { id: "u4-cp-11", category: "Comparatives", type: "text", question: "Superlative of 'small':", correctAnswer: "smallest", explanation: "Short adjective." },
      { id: "u4-cp-12", category: "Comparatives", type: "text", question: "Comparative of 'difficult':", correctAnswer: "more difficult", explanation: "Long adjective." },
      { id: "u4-cp-13", category: "Comparatives", type: "text", question: "Superlative of 'tall':", correctAnswer: "tallest", explanation: "Short adjective." },
      { id: "u4-cp-14", category: "Comparatives", type: "text", question: "Comparative of 'careful':", correctAnswer: "more careful", explanation: "Long adjective." },
      { id: "u4-cp-15", category: "Comparatives", type: "text", question: "Superlative of 'cheap':", correctAnswer: "cheapest", explanation: "Short adjective." },

      // Structure Identification (15 items)
      { id: "u4-st-1", category: "Structure", type: "multiple-choice", question: "Which structure discusses all points of Subject A, then all points of Subject B?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Block Structure", explanation: "Block structure groups by subject." },
      { id: "u4-st-2", category: "Structure", type: "multiple-choice", question: "Which structure discusses one point for both subjects, then another point for both?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "Point-by-point groups by feature/point." },
      { id: "u4-st-3", category: "Structure", type: "multiple-choice", question: "Identify: 'First, let's look at the climate in London. Next, let's look at the climate in Paris.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It compares the same point (climate) for both subjects." },
      { id: "u4-st-4", category: "Structure", type: "multiple-choice", question: "Identify: 'Paragraph 1: Everything about City A. Paragraph 2: Everything about City B.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Block Structure", explanation: "It groups all info by subject." },
      { id: "u4-st-5", category: "Structure", type: "multiple-choice", question: "Which is better for very long, complex comparisons?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It keeps the comparison points closer together." },
      { id: "u4-st-6", category: "Structure", type: "multiple-choice", question: "Identify: 'Point 1: Cost of living. Point 2: Job opportunities.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It organizes by points of comparison." },
      { id: "u4-st-7", category: "Structure", type: "multiple-choice", question: "In which structure do you need more transition words like 'In contrast' between sentences?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "Since you switch subjects frequently, transitions are vital." },
      { id: "u4-st-8", category: "Structure", type: "multiple-choice", question: "Identify: 'Subject A: History, Culture. Subject B: History, Culture.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Block Structure", explanation: "It groups by subject." },
      { id: "u4-st-9", category: "Structure", type: "multiple-choice", question: "Which structure is often easier for the reader to follow for simple topics?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Block Structure", explanation: "It's a simpler organizational method." },
      { id: "u4-st-10", category: "Structure", type: "multiple-choice", question: "Identify: 'Point: Food. Subject A is spicy; Subject B is mild.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It compares one point across subjects." },
      { id: "u4-st-11", category: "Structure", type: "multiple-choice", question: "Which structure uses a transition paragraph in the middle?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Block Structure", explanation: "To move from Subject A to Subject B." },
      { id: "u4-st-12", category: "Structure", type: "multiple-choice", question: "Identify: 'Point: Transport. London has the Tube; Paris has the Metro.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "Groups by point." },
      { id: "u4-st-13", category: "Structure", type: "multiple-choice", question: "Which structure is more common in short academic paragraphs?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It allows for more direct comparison." },
      { id: "u4-st-14", category: "Structure", type: "multiple-choice", question: "Identify: 'Subject: Smartphones. Android vs iOS features.'", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "Usually organized by features (points)." },
      { id: "u4-st-15", category: "Structure", type: "multiple-choice", question: "Which structure avoids repeating the points of comparison in two different places?", options: ["Block Structure", "Point-by-Point Structure"], correctAnswer: "Point-by-Point Structure", explanation: "It addresses each point once for both subjects." },
    ]
  },
  {
    id: "u5",
    title: "Unit 5: Opinion Writing",
    description: "Learn to express and support your opinions with facts and logical reasoning.",
    writingPrompt: "State your opinion on whether students should wear uniforms in 5 sentences. Use at least two quantity expressions and one connector for support.",
    topicExplanations: {
      "Facts vs Opinions": {
        title: "Facts vs. Opinions",
        content: `
          <div class="space-y-4">
            <p>In opinion writing, it is important to distinguish between facts (which can be proven) and opinions (which are personal beliefs).</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Fact</h6>
                <p class="text-xs text-brand-700">A verifiable truth.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: The capital of France is Paris.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Opinion</h6>
                <p class="text-xs text-brand-700">A subjective belief or judgment.</p>
                <p class="text-[10px] font-mono mt-2 text-brand-600">Example: Paris is the most beautiful city.</p>
              </div>
            </div>
          </div>
        `
      },
      "Quantity": {
        title: "Quantity Expressions",
        content: `
          <div class="space-y-4">
            <p>Use quantity expressions to show how much or how many of something you are discussing.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-2">
                <li><strong>Countable:</strong> Many, a few, several, too many.</li>
                <li><strong>Uncountable:</strong> Much, a little, a great deal of, too much.</li>
                <li><strong>Both:</strong> A lot of, plenty of, some, enough, most.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Connectors": {
        title: "Opinion Connectors",
        content: `
          <div class="space-y-4">
            <p>Connectors help you link your opinion to your reasons and examples.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-1">
                <li><strong>Giving Reasons:</strong> Because, Since, For this reason.</li>
                <li><strong>Giving Examples:</strong> For example, For instance, To illustrate.</li>
                <li><strong>Showing Results:</strong> Therefore, Consequently, Thus, As a result.</li>
                <li><strong>Adding Points:</strong> Furthermore, In addition, Moreover.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Counter-arguments": {
        title: "Counter-arguments & Refutations",
        content: `
          <div class="space-y-4">
            <p>A strong opinion paragraph acknowledges the other side (counter-argument) and then explains why your side is still stronger (refutation).</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">1. Counter-argument:</p>
              <p class="text-xs text-brand-600 mb-2 italic">"Some people argue that uniforms limit self-expression."</p>
              <p class="text-sm text-brand-700 font-bold">2. Refutation:</p>
              <p class="text-xs text-brand-600 italic">"However, uniforms actually promote equality and reduce bullying."</p>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Facts vs Opinions (15 items)
      { id: "u5-fo-1", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'The sun is a star.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Verifiable scientific truth." },
      { id: "u5-fo-2", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'The sun is beautiful.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Subjective judgment." },
      { id: "u5-fo-3", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Water boils at 100 degrees Celsius.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Verifiable scientific truth." },
      { id: "u5-fo-4", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Coffee tastes better than tea.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Personal preference." },
      { id: "u5-fo-5", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Mount Everest is the highest mountain.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Geographical fact." },
      { id: "u5-fo-6", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Math is the hardest subject.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Subjective experience." },
      { id: "u5-fo-7", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'The Earth orbits the Sun.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Astronomical fact." },
      { id: "u5-fo-8", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Summer is the best season.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Personal preference." },
      { id: "u5-fo-9", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Humans need oxygen to survive.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Biological fact." },
      { id: "u5-fo-10", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Blue is a pretty color.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Subjective judgment." },
      { id: "u5-fo-11", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'The Great Wall of China is in China.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Geographical fact." },
      { id: "u5-fo-12", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Classical music is boring.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Subjective judgment." },
      { id: "u5-fo-13", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Exercising is good for health.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Scientifically proven fact." },
      { id: "u5-fo-14", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'Dogs are better pets than cats.'", options: ["Fact", "Opinion"], correctAnswer: "Opinion", explanation: "Personal preference." },
      { id: "u5-fo-15", category: "Facts vs Opinions", type: "multiple-choice", question: "Identify: 'The capital of Japan is Tokyo.'", options: ["Fact", "Opinion"], correctAnswer: "Fact", explanation: "Political fact." },

      // Quantity Expressions (15 items)
      { id: "u5-qe-1", category: "Quantity", type: "multiple-choice", question: "Choose: '_______ people believe in ghosts.'", options: ["Many", "Much", "A little"], correctAnswer: "Many", explanation: "Use 'many' for countable nouns." },
      { id: "u5-qe-2", category: "Quantity", type: "multiple-choice", question: "Choose: 'I don't have _______ money.'", options: ["many", "much", "a few"], correctAnswer: "much", explanation: "Use 'much' for uncountable nouns." },
      { id: "u5-qe-3", category: "Quantity", type: "multiple-choice", question: "Choose: 'There are _______ students in the hall.'", options: ["a few", "a little", "much"], correctAnswer: "a few", explanation: "Use 'a few' for countable nouns." },
      { id: "u5-qe-4", category: "Quantity", type: "multiple-choice", question: "Choose: 'I need _______ help.'", options: ["a few", "a little", "many"], correctAnswer: "a little", explanation: "Use 'a little' for uncountable nouns." },
      { id: "u5-qe-5", category: "Quantity", type: "multiple-choice", question: "Choose: '_______ of the students passed.'", options: ["Most", "Much", "A little"], correctAnswer: "Most", explanation: "Refers to majority of a group." },
      { id: "u5-qe-6", category: "Quantity", type: "multiple-choice", question: "Choose: 'There isn't _______ sugar left.'", options: ["many", "much", "a few"], correctAnswer: "much", explanation: "Uncountable noun." },
      { id: "u5-qe-7", category: "Quantity", type: "multiple-choice", question: "Choose: 'He has _______ friends.'", options: ["a lot of", "much", "a little"], correctAnswer: "a lot of", explanation: "Can be used for both countable and uncountable." },
      { id: "u5-qe-8", category: "Quantity", type: "multiple-choice", question: "Choose: '_______ effort was put into this.'", options: ["A great deal of", "Many", "A few"], correctAnswer: "A great deal of", explanation: "Use for large uncountable amounts." },
      { id: "u5-qe-9", category: "Quantity", type: "multiple-choice", question: "Choose: 'There are _______ cars on the road.'", options: ["too many", "too much", "a little"], correctAnswer: "too many", explanation: "Countable noun." },
      { id: "u5-qe-10", category: "Quantity", type: "multiple-choice", question: "Choose: 'I have _______ time.'", options: ["enough", "many", "a few"], correctAnswer: "enough", explanation: "Shows sufficiency." },
      { id: "u5-qe-11", category: "Quantity", type: "multiple-choice", question: "Choose: '_______ information is available.'", options: ["Plenty of", "Many", "A few"], correctAnswer: "Plenty of", explanation: "Shows abundance." },
      { id: "u5-qe-12", category: "Quantity", type: "multiple-choice", question: "Choose: 'There are _______ books on the shelf.'", options: ["several", "much", "a little"], correctAnswer: "several", explanation: "Shows more than a few but not many." },
      { id: "u5-qe-13", category: "Quantity", type: "multiple-choice", question: "Choose: 'I have _______ energy today.'", options: ["no", "many", "a few"], correctAnswer: "no", explanation: "Shows zero amount." },
      { id: "u5-qe-14", category: "Quantity", type: "multiple-choice", question: "Choose: '_______ people like spicy food.'", options: ["Some", "Much", "A little"], correctAnswer: "Some", explanation: "Shows indefinite amount." },
      { id: "u5-qe-15", category: "Quantity", type: "multiple-choice", question: "Choose: 'There is _______ water in the glass.'", options: ["some", "many", "a few"], correctAnswer: "some", explanation: "Uncountable noun." },

      // Connectors (15 items)
      { id: "u5-cn-1", category: "Connectors", type: "multiple-choice", question: "Which supports an opinion?", options: ["For example", "However", "On the contrary"], correctAnswer: "For example", explanation: "Provides evidence." },
      { id: "u5-cn-2", category: "Connectors", type: "multiple-choice", question: "Which shows a reason?", options: ["Because", "Therefore", "In addition"], correctAnswer: "Because", explanation: "Introduces a cause." },
      { id: "u5-cn-3", category: "Connectors", type: "multiple-choice", question: "Which shows a result?", options: ["Consequently", "Since", "Although"], correctAnswer: "Consequently", explanation: "Shows effect." },
      { id: "u5-cn-4", category: "Connectors", type: "multiple-choice", question: "Which adds another point?", options: ["Furthermore", "But", "Yet"], correctAnswer: "Furthermore", explanation: "Adds information." },
      { id: "u5-cn-5", category: "Connectors", type: "multiple-choice", question: "Which introduces a counter-argument?", options: ["Admittedly", "Moreover", "Similarly"], correctAnswer: "Admittedly", explanation: "Acknowledges another side." },
      { id: "u5-cn-6", category: "Connectors", type: "multiple-choice", question: "Which shows a conclusion?", options: ["In conclusion", "First", "Next"], correctAnswer: "In conclusion", explanation: "Summarizes." },
      { id: "u5-cn-7", category: "Connectors", type: "multiple-choice", question: "Which shows a contrast?", options: ["In contrast", "Likewise", "Also"], correctAnswer: "In contrast", explanation: "Shows difference." },
      { id: "u5-cn-8", category: "Connectors", type: "multiple-choice", question: "Which shows a similarity?", options: ["Similarly", "However", "Instead"], correctAnswer: "Similarly", explanation: "Shows likeness." },
      { id: "u5-cn-9", category: "Connectors", type: "multiple-choice", question: "Which shows an example?", options: ["To illustrate", "Therefore", "Since"], correctAnswer: "To illustrate", explanation: "Provides evidence." },
      { id: "u5-cn-10", category: "Connectors", type: "multiple-choice", question: "Which shows a reason?", options: ["As a result of", "In addition", "Moreover"], correctAnswer: "As a result of", explanation: "Shows cause." },
      { id: "u5-cn-11", category: "Connectors", type: "multiple-choice", question: "Which shows a result?", options: ["Thus", "Because", "Although"], correctAnswer: "Thus", explanation: "Shows effect." },
      { id: "u5-cn-12", category: "Connectors", type: "multiple-choice", question: "Which adds another point?", options: ["In addition", "But", "Yet"], correctAnswer: "In addition", explanation: "Adds information." },
      { id: "u5-cn-13", category: "Connectors", type: "multiple-choice", question: "Which introduces a counter-argument?", options: ["On the other hand", "Moreover", "Similarly"], correctAnswer: "On the other hand", explanation: "Shows contrast." },
      { id: "u5-cn-14", category: "Connectors", type: "multiple-choice", question: "Which shows a conclusion?", options: ["To sum up", "First", "Next"], correctAnswer: "To sum up", explanation: "Summarizes." },
      { id: "u5-cn-15", category: "Connectors", type: "multiple-choice", question: "Which shows a contrast?", options: ["Nevertheless", "Likewise", "Also"], correctAnswer: "Nevertheless", explanation: "Shows contrast." },

      // Counter-arguments (15 items)
      { id: "u5-ca-1", category: "Counter-arguments", type: "multiple-choice", question: "Identify the counter-argument: 'Some people argue that uniforms limit self-expression.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Counter-argument", explanation: "It presents the opposing view." },
      { id: "u5-ca-2", category: "Counter-arguments", type: "multiple-choice", question: "Identify the refutation: 'However, uniforms actually promote equality among students.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Refutation", explanation: "It answers the counter-argument." },
      { id: "u5-ca-3", category: "Counter-arguments", type: "multiple-choice", question: "Which phrase introduces a counter-argument?", options: ["It is often argued that...", "In my opinion...", "Furthermore..."], correctAnswer: "It is often argued that...", explanation: "Common way to introduce an opposing view." },
      { id: "u5-ca-4", category: "Counter-arguments", type: "multiple-choice", question: "Which phrase introduces a refutation?", options: ["On the other hand...", "Despite this...", "For example..."], correctAnswer: "Despite this...", explanation: "Used to counter an opposing point." },
      { id: "u5-ca-5", category: "Counter-arguments", type: "multiple-choice", question: "Identify the counter-argument: 'Opponents claim that homework is too stressful.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Counter-argument", explanation: "Presents the other side." },
      { id: "u5-ca-6", category: "Counter-arguments", type: "multiple-choice", question: "Identify the refutation: 'Nevertheless, homework reinforces what is learned in class.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Refutation", explanation: "Counters the opposing claim." },
      { id: "u5-ca-7", category: "Counter-arguments", type: "multiple-choice", question: "What is the purpose of a refutation?", options: ["To agree with the opponent", "To prove the counter-argument is wrong or less important", "To introduce a new topic"], correctAnswer: "To prove the counter-argument is wrong or less important", explanation: "It strengthens your own position." },
      { id: "u5-ca-8", category: "Counter-arguments", type: "multiple-choice", question: "Identify: 'While some believe technology is distracting...'", options: ["Counter-argument", "Refutation"], correctAnswer: "Counter-argument", explanation: "Starts with 'While' to show the other side." },
      { id: "u5-ca-9", category: "Counter-arguments", type: "multiple-choice", question: "Identify: '...it actually provides valuable resources for learning.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Refutation", explanation: "The second part of the sentence counters the first." },
      { id: "u5-ca-10", category: "Counter-arguments", type: "multiple-choice", question: "Which is a strong refutation?", options: ["I don't like that idea.", "This argument is flawed because it ignores the long-term benefits.", "Some people are wrong."], correctAnswer: "This argument is flawed because it ignores the long-term benefits.", explanation: "It uses logic to counter the point." },
      { id: "u5-ca-11", category: "Counter-arguments", type: "multiple-choice", question: "Identify: 'Critics might suggest that the cost is too high.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Counter-argument", explanation: "Presents a potential criticism." },
      { id: "u5-ca-12", category: "Counter-arguments", type: "multiple-choice", question: "Identify: 'But the investment will save money in the future.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Refutation", explanation: "Counters the cost argument." },
      { id: "u5-ca-13", category: "Counter-arguments", type: "multiple-choice", question: "Why include a counter-argument in your writing?", options: ["To make your paragraph longer", "To show you have considered other perspectives", "Because you are not sure of your opinion"], correctAnswer: "To show you have considered other perspectives", explanation: "It makes your argument more credible." },
      { id: "u5-ca-14", category: "Counter-arguments", type: "multiple-choice", question: "Identify: 'Although some prefer physical books...'", options: ["Counter-argument", "Refutation"], correctAnswer: "Counter-argument", explanation: "Introduces the opposing preference." },
      { id: "u5-ca-15", category: "Counter-arguments", type: "multiple-choice", question: "Identify: '...e-books are more convenient for travel.'", options: ["Counter-argument", "Refutation"], correctAnswer: "Refutation", explanation: "Provides a reason for the other side." },
    ]
  },
  {
    id: "u6",
    title: "Unit 6: Cause & Effect",
    description: "Learn to analyze relationships between events using specific grammar and vocabulary.",
    writingPrompt: "Explain the causes of stress in 5 sentences. Use at least two phrasal verbs and one 'if' clause.",
    topicExplanations: {
      "Phrasal Verbs": {
        title: "Phrasal Verbs in Cause & Effect",
        content: `
          <div class="space-y-4">
            <p>Phrasal verbs (verb + preposition/adverb) are common in academic writing to describe relationships.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-1">
                <li><strong>Bring about:</strong> To cause something to happen.</li>
                <li><strong>Result in:</strong> To lead to a specific outcome.</li>
                <li><strong>Lead to:</strong> To cause something to occur.</li>
                <li><strong>Look into:</strong> To investigate a cause.</li>
              </ul>
            </div>
          </div>
        `
      },
      "Grammar": {
        title: "Future with 'Will'",
        content: `
          <div class="space-y-4">
            <p>Use "will" to make predictions about the effects of a certain cause.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700">Example: If global temperatures rise, sea levels <span class="font-bold">will</span> increase.</p>
              <p class="text-xs mt-2 text-brand-600 italic">"Will" is used for predictions, promises, and spontaneous decisions.</p>
            </div>
          </div>
        `
      },
      "Conditionals": {
        title: "First Conditional",
        content: `
          <div class="space-y-4">
            <p>The first conditional (If + present simple, will + verb) is used to talk about real possibilities and their results.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <p class="text-sm text-brand-700 font-bold">Structure:</p>
              <p class="text-xs text-brand-600">If it <span class="font-bold">rains</span> (Cause), we <span class="font-bold">will stay</span> (Effect) home.</p>
            </div>
          </div>
        `
      },
      "Cause/Effect Connectors": {
        title: "Cause & Effect Connectors",
        content: `
          <div class="space-y-4">
            <p>Use these connectors to clearly show the relationship between a cause and its effect.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Showing Cause</h6>
                <p class="text-xs text-brand-700">Because, Since, Due to, Because of, Owing to.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Showing Effect</h6>
                <p class="text-xs text-brand-700">So, Therefore, Consequently, As a result, Thus, Hence.</p>
              </div>
            </div>
          </div>
        `
      }
    },
    exercises: [
      // Phrasal Verbs (15 items)
      { id: "u6-pv-1", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'bring about':", options: ["Cause to happen", "Carry something", "Arrive"], correctAnswer: "Cause to happen", explanation: "Common in cause/effect." },
      { id: "u6-pv-2", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'result in':", options: ["Lead to", "Start over", "Finish"], correctAnswer: "Lead to", explanation: "Shows effect." },
      { id: "u6-pv-3", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'give up':", options: ["Stop trying", "Hand over", "Ascend"], correctAnswer: "Stop trying", explanation: "Common phrasal verb." },
      { id: "u6-pv-4", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'look into':", options: ["Investigate", "Stare", "Enter"], correctAnswer: "Investigate", explanation: "Common in academic writing." },
      { id: "u6-pv-5", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'set up':", options: ["Establish", "Sit down", "Lift"], correctAnswer: "Establish", explanation: "Common phrasal verb." },
      { id: "u6-pv-6", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'carry out':", options: ["Perform/Execute", "Take outside", "Continue"], correctAnswer: "Perform/Execute", explanation: "Common in research." },
      { id: "u6-pv-7", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'find out':", options: ["Discover", "Look for", "Exit"], correctAnswer: "Discover", explanation: "Common phrasal verb." },
      { id: "u6-pv-8", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'go on':", options: ["Continue", "Leave", "Start"], correctAnswer: "Continue", explanation: "Common phrasal verb." },
      { id: "u6-pv-9", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'keep up':", options: ["Maintain", "Hold high", "Stay awake"], correctAnswer: "Maintain", explanation: "Common phrasal verb." },
      { id: "u6-pv-10", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'put off':", options: ["Postpone", "Remove", "Extinguish"], correctAnswer: "Postpone", explanation: "Common phrasal verb." },
      { id: "u6-pv-11", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'take over':", options: ["Control", "Bring here", "Finish"], correctAnswer: "Control", explanation: "Common phrasal verb." },
      { id: "u6-pv-12", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'turn down':", options: ["Reject", "Lower volume", "Rotate"], correctAnswer: "Reject", explanation: "Common phrasal verb." },
      { id: "u6-pv-13", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'work out':", options: ["Solve/Exercise", "Go outside", "Finish work"], correctAnswer: "Solve/Exercise", explanation: "Common phrasal verb." },
      { id: "u6-pv-14", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'break down':", options: ["Stop working/Analyze", "Destroy", "Enter"], correctAnswer: "Stop working/Analyze", explanation: "Common phrasal verb." },
      { id: "u6-pv-15", category: "Phrasal Verbs", type: "multiple-choice", question: "Meaning of 'call off':", options: ["Cancel", "Shout", "Phone"], correctAnswer: "Cancel", explanation: "Common phrasal verb." },

      // Future/Will (15 items)
      { id: "u6-fw-1", category: "Grammar", type: "text", question: "Complete: 'If you study, you _______ (pass).'", correctAnswer: "will pass", explanation: "First conditional." },
      { id: "u6-fw-2", category: "Grammar", type: "text", question: "Complete: 'I _______ (call) you later.'", correctAnswer: "will call", explanation: "Future promise." },
      { id: "u6-fw-3", category: "Grammar", type: "text", question: "Complete: 'It _______ (rain) tomorrow.'", correctAnswer: "will rain", explanation: "Future prediction." },
      { id: "u6-fw-4", category: "Grammar", type: "text", question: "Complete: 'We _______ (help) you.'", correctAnswer: "will help", explanation: "Future offer." },
      { id: "u6-fw-5", category: "Grammar", type: "text", question: "Complete: 'They _______ (arrive) soon.'", correctAnswer: "will arrive", explanation: "Future expectation." },
      { id: "u6-fw-6", category: "Grammar", type: "text", question: "Complete: 'I _______ not (forget).'", correctAnswer: "will not forget", explanation: "Future negative." },
      { id: "u6-fw-7", category: "Grammar", type: "text", question: "Complete: '_______ you (come) to the party?'", correctAnswer: "Will you come", explanation: "Future question." },
      { id: "u6-fw-8", category: "Grammar", type: "text", question: "Complete: 'She _______ (be) happy.'", correctAnswer: "will be", explanation: "Future state." },
      { id: "u6-fw-9", category: "Grammar", type: "text", question: "Complete: 'The sun _______ (rise) at 6 AM.'", correctAnswer: "will rise", explanation: "Future fact." },
      { id: "u6-fw-10", category: "Grammar", type: "text", question: "Complete: 'I _______ (see) you there.'", correctAnswer: "will see", explanation: "Future plan." },
      { id: "u6-fw-11", category: "Grammar", type: "text", question: "Complete: 'We _______ (win) the game.'", correctAnswer: "will win", explanation: "Future prediction." },
      { id: "u6-fw-12", category: "Grammar", type: "text", question: "Complete: 'He _______ (buy) a new car.'", correctAnswer: "will buy", explanation: "Future intention." },
      { id: "u6-fw-13", category: "Grammar", type: "text", question: "Complete: 'It _______ (be) a long day.'", correctAnswer: "will be", explanation: "Future prediction." },
      { id: "u6-fw-14", category: "Grammar", type: "text", question: "Complete: 'They _______ (understand).'", correctAnswer: "will understand", explanation: "Future expectation." },
      { id: "u6-fw-15", category: "Grammar", type: "text", question: "Complete: 'I _______ (try) my best.'", correctAnswer: "will try", explanation: "Future promise." },

      // If Clauses (15 items)
      { id: "u6-ic-1", category: "Conditionals", type: "text", question: "Complete: 'If it rains, we _______ (stay) home.'", correctAnswer: "will stay", explanation: "First conditional." },
      { id: "u6-ic-2", category: "Conditionals", type: "text", question: "Complete: 'If you eat too much, you _______ (feel) sick.'", correctAnswer: "will feel", explanation: "First conditional." },
      { id: "u6-ic-3", category: "Conditionals", type: "text", question: "Complete: 'If she studies, she _______ (pass).'", correctAnswer: "will pass", explanation: "First conditional." },
      { id: "u6-ic-4", category: "Conditionals", type: "text", question: "Complete: 'If they hurry, they _______ (catch) the bus.'", correctAnswer: "will catch", explanation: "First conditional." },
      { id: "u6-ic-5", category: "Conditionals", type: "text", question: "Complete: 'If I have money, I _______ (buy) it.'", correctAnswer: "will buy", explanation: "First conditional." },
      { id: "u6-ic-6", category: "Conditionals", type: "text", question: "Complete: 'If you help me, I _______ (finish) faster.'", correctAnswer: "will finish", explanation: "First conditional." },
      { id: "u6-ic-7", category: "Conditionals", type: "text", question: "Complete: 'If he comes, we _______ (go) out.'", correctAnswer: "will go", explanation: "First conditional." },
      { id: "u6-ic-8", category: "Conditionals", type: "text", question: "Complete: 'If we leave now, we _______ (be) on time.'", correctAnswer: "will be", explanation: "First conditional." },
      { id: "u6-ic-9", category: "Conditionals", type: "text", question: "Complete: 'If you practice, you _______ (improve).'", correctAnswer: "will improve", explanation: "First conditional." },
      { id: "u6-ic-10", category: "Conditionals", type: "text", question: "Complete: 'If it's sunny, we _______ (go) to the beach.'", correctAnswer: "will go", explanation: "First conditional." },
      { id: "u6-ic-11", category: "Conditionals", type: "text", question: "Complete: 'If she calls, I _______ (answer).'", correctAnswer: "will answer", explanation: "First conditional." },
      { id: "u6-ic-12", category: "Conditionals", type: "text", question: "Complete: 'If you try, you _______ (succeed).'", correctAnswer: "will succeed", explanation: "First conditional." },
      { id: "u6-ic-13", category: "Conditionals", type: "text", question: "Complete: 'If they invite us, we _______ (go).'", correctAnswer: "will go", explanation: "First conditional." },
      { id: "u6-ic-14", category: "Conditionals", type: "text", question: "Complete: 'If I see him, I _______ (tell) him.'", correctAnswer: "will tell", explanation: "First conditional." },
      { id: "u6-ic-15", category: "Conditionals", type: "text", question: "Complete: 'If you wait, you _______ (see).'", correctAnswer: "will see", explanation: "First conditional." },

      // Cause/Effect Connectors (15 items)
      { id: "u6-ce-1", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Because of", "Therefore", "As a result"], correctAnswer: "Because of", explanation: "Introduces a reason." },
      { id: "u6-ce-2", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["Due to", "Since", "Consequently"], correctAnswer: "Consequently", explanation: "Introduces a result." },
      { id: "u6-ce-3", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Since", "Thus", "So"], correctAnswer: "Since", explanation: "Can mean 'because'." },
      { id: "u6-ce-4", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["As a result of", "For this reason", "Owing to"], correctAnswer: "For this reason", explanation: "Points to the result." },
      { id: "u6-ce-5", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Because", "So", "Therefore"], correctAnswer: "Because", explanation: "Introduces a reason." },
      { id: "u6-ce-6", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["Due to", "So", "Since"], correctAnswer: "So", explanation: "Common connector for results." },
      { id: "u6-ce-7", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Owing to", "Thus", "Consequently"], correctAnswer: "Owing to", explanation: "Formal way to show cause." },
      { id: "u6-ce-8", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["As a consequence", "Because", "Since"], correctAnswer: "As a consequence", explanation: "Introduces a result." },
      { id: "u6-ce-9", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Due to the fact that", "Therefore", "Hence"], correctAnswer: "Due to the fact that", explanation: "Introduces a reason." },
      { id: "u6-ce-10", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["Hence", "Because of", "Owing to"], correctAnswer: "Hence", explanation: "Formal way to show result." },
      { id: "u6-ce-11", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["As", "So", "Thus"], correctAnswer: "As", explanation: "Can mean 'because'." },
      { id: "u6-ce-12", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["Therefore", "Since", "Because"], correctAnswer: "Therefore", explanation: "Common formal result connector." },
      { id: "u6-ce-13", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Because of", "So", "Consequently"], correctAnswer: "Because of", explanation: "Introduces a reason." },
      { id: "u6-ce-14", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows an effect?", options: ["As a result", "Since", "Owing to"], correctAnswer: "As a result", explanation: "Introduces a result." },
      { id: "u6-ce-15", category: "Cause/Effect Connectors", type: "multiple-choice", question: "Which shows a cause?", options: ["Due to", "Thus", "So"], correctAnswer: "Due to", explanation: "Introduces a reason." },
    ]
  },
  {
    id: "u7",
    title: "Unit 7: Describing People",
    description: "Learn to write vivid descriptions of people using specific vocabulary and complex grammar.",
    writingPrompt: "Write a descriptive paragraph (100-120 words) about a family member. Use the vocabulary and grammar structures provided in the scaffolding below.",
    topicExplanations: {
      "Scaffolding": {
        title: "Paragraph Scaffolding",
        prompt: "Write a descriptive paragraph (100-120 words) about a family member. Follow this structure: 1. Topic sentence (who they are + main trait). 2. Physical details. 3. Personality traits with examples. 4. Concluding sentence (your feeling/impact).",
        content: `
          <div class="space-y-4">
            <p>Use this outline to organize your thoughts. Do not use these exact words; expand them into full sentences.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-decimal ml-5 text-sm text-brand-700 space-y-3">
                <li><strong>Introduction:</strong> [Name/Relation] + [Dominant characteristic] (e.g., My older brother, the most adventurous person I know...)</li>
                <li><strong>Physicality:</strong> [Height/Build] + [Eyes/Hair] + [Distinguishing feature] (e.g., tall and lean, messy dark hair, eyes that sparkle when laughing...)</li>
                <li><strong>Character:</strong> [Key trait] + [Action/Example] (e.g., incredibly patient, spends hours helping with homework, never complains...)</li>
                <li><strong>Conclusion:</strong> [Overall impact] + [Final thought] (e.g., true role model, lucky to have them in my life...)</li>
              </ul>
            </div>
          </div>
        `
      },
      "Vocabulary": {
        title: "Useful Vocabulary for People",
        content: `
          <div class="space-y-4">
            <p>Use these words to describe different aspects of a person without writing full sentences yet.</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Appearance</h6>
                <p class="text-xs text-brand-700">athletic build, wavy chestnut hair, piercing hazel eyes, radiant smile, distinguished features.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Personality</h6>
                <p class="text-xs text-brand-700">compassionate nature, sharp wit, incredibly diligent, adventurous spirit, quiet confidence.</p>
              </div>
              <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
                <h6 class="font-bold text-brand-900 mb-1">Impact</h6>
                <p class="text-xs text-brand-700">source of inspiration, pillar of support, dependable presence, infectious laughter.</p>
              </div>
            </div>
          </div>
        `
      },
      "Grammar": {
        title: "Grammar Structures for Description",
        content: `
          <div class="space-y-4">
            <p>Incorporate these structures to make your description more sophisticated.</p>
            <div class="bg-brand-50 p-4 rounded-xl border border-brand-100">
              <ul class="list-disc ml-5 text-sm text-brand-700 space-y-2">
                <li><strong>Relative Clauses:</strong> "...who always knows how to...", "...whose kindness is..."</li>
                <li><strong>Adverbs of Frequency:</strong> "...constantly seeking...", "...rarely loses patience..."</li>
                <li><strong>Compound Adjectives:</strong> "...kind-hearted...", "...well-respected...", "...middle-aged..."</li>
                <li><strong>Present Simple for Traits:</strong> "...possesses a unique ability...", "...radiates warmth..."</li>
              </ul>
            </div>
          </div>
        `
      }
    },
    exercises: [
      { id: "u7-v-1", category: "Vocabulary", type: "multiple-choice", question: "Which word describes a personality trait?", options: ["hazel", "witty", "slim"], correctAnswer: "witty", explanation: "Witty describes intelligence and humor." },
      { id: "u7-v-2", category: "Vocabulary", type: "multiple-choice", question: "Which describes a physical feature?", options: ["diligent", "freckles", "compassionate"], correctAnswer: "freckles", explanation: "Freckles are small spots on the skin." },
      { id: "u7-g-1", category: "Grammar", type: "text", question: "Complete with a relative clause: 'My mother is a person _______.'", correctAnswer: "who always helps others", explanation: "Use 'who' for people." },
      { id: "u7-g-2", category: "Grammar", type: "text", question: "Turn into a compound adjective: 'a person with a kind heart'", correctAnswer: "a kind-hearted person", explanation: "Use a hyphen for compound adjectives before a noun." },
      { id: "u7-v-3", category: "Vocabulary", type: "multiple-choice", question: "What does 'diligent' mean?", options: ["Lazy", "Hard-working", "Funny"], correctAnswer: "Hard-working", explanation: "Diligent means showing care and effort in work." },
      { id: "u7-v-4", category: "Vocabulary", type: "multiple-choice", question: "Which is a synonym for 'compassionate'?", options: ["Cruel", "Kind", "Strong"], correctAnswer: "Kind", explanation: "Compassionate means showing sympathy and concern for others." },
      { id: "u7-g-3", category: "Grammar", type: "text", question: "Use an adverb of frequency: 'He _______ (always) arrives on time.'", correctAnswer: "always", explanation: "Adverbs of frequency usually go before the main verb." },
      { id: "u7-g-4", category: "Grammar", type: "text", question: "Complete: 'My father, _______ (whose) advice I value, is very wise.'", correctAnswer: "whose", explanation: "Use 'whose' to show possession." },
      { id: "u7-v-5", category: "Vocabulary", type: "multiple-choice", question: "Which describes hair?", options: ["hazel", "wavy", "piercing"], correctAnswer: "wavy", explanation: "Wavy describes the shape/texture of hair." },
      { id: "u7-v-6", category: "Vocabulary", type: "multiple-choice", question: "Which describes eyes?", options: ["radiant", "hazel", "diligent"], correctAnswer: "hazel", explanation: "Hazel is a color often used for eyes." },
      { id: "u7-g-5", category: "Grammar", type: "text", question: "Turn into a compound adjective: 'a man who is well respected'", correctAnswer: "a well-respected man", explanation: "Use a hyphen." },
      { id: "u7-g-6", category: "Grammar", type: "text", question: "Complete: 'She _______ (possess) a great sense of humor.'", correctAnswer: "possesses", explanation: "Use present simple for traits." },
      { id: "u7-v-7", category: "Vocabulary", type: "multiple-choice", question: "What is a 'pillar of support'?", options: ["A tall building", "A dependable person", "A heavy object"], correctAnswer: "A dependable person", explanation: "Idiomatic expression for someone you can rely on." },
      { id: "u7-v-8", category: "Vocabulary", type: "multiple-choice", question: "Which word means 'inspiring'?", options: ["Boring", "Motivating", "Tiring"], correctAnswer: "Motivating", explanation: "Inspiring people motivate others." },
      { id: "u7-g-7", category: "Grammar", type: "text", question: "Use an adverb of frequency: 'They _______ (rarely) argue.'", correctAnswer: "rarely", explanation: "Adverbs of frequency go before the verb." }
    ]
  },
  narrativeEssays
];
