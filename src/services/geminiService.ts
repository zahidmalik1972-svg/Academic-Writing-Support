import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, PracticeWritingFeedback, WritingDraftFeedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzePracticeWriting(text: string, topic: string, prompt: string): Promise<PracticeWritingFeedback> {
  const model = "gemini-3-flash-preview";

  const fullPrompt = `
    You are an expert English teacher. A student has written 5 sentences for a practice task.
    
    Topic: ${topic}
    Task Prompt: ${prompt}
    Student's Writing:
    ${text}

    Analyze the writing and provide structured feedback.
    1. Evaluate sentence structure, clarity, and correct usage of the topic.
    2. Provide an overall score (0-100).
    3. Identify specific strengths and weaknesses.
    4. Provide a list of corrections for each sentence if needed.
    5. For each correction, specify the errorType ('Spelling', 'Grammar', 'Punctuation', 'Word Order', 'Vocabulary', or 'Other') and the mistakePart (the exact word or phrase in the student's text that is wrong).
    
    Keep the language simple and encouraging for an elementary-level Arab student.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: fullPrompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            corrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  corrected: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  errorType: { type: Type.STRING, enum: ['Spelling', 'Grammar', 'Punctuation', 'Word Order', 'Vocabulary', 'Other'] },
                  mistakePart: { type: Type.STRING },
                },
                required: ["original", "corrected", "explanation", "errorType", "mistakePart"],
              },
            },
          },
          required: ["overallScore", "feedback", "strengths", "weaknesses", "corrections"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");
    return JSON.parse(resultText) as PracticeWritingFeedback;
  } catch (error: any) {
    console.error("Gemini API Error (Practice Writing):", error);
    throw error;
  }
}

export async function analyzeSpeakingSession(transcript: string, level: string, topic: string): Promise<any> {
  const model = "gemini-3-flash-preview";

  const prompt = `
    You are an expert English speaking coach. A student at the ${level} level has practiced speaking about the topic: "${topic}".
    
    Transcript of their speech:
    "${transcript}"

    Analyze their performance and provide structured feedback in JSON format.
    1. Score their Fluency (0-100).
    2. Score their Vocabulary (0-100).
    3. Score their Grammar (0-100).
    4. Provide an overall assessment (2-3 encouraging sentences).
    5. Provide 3 specific suggestions for improvement.

    Keep the feedback simple, encouraging, and tailored to an elementary-level Arab student.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            fluency: { type: Type.NUMBER },
            vocabulary: { type: Type.NUMBER },
            grammar: { type: Type.NUMBER },
            overall: { type: Type.STRING },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["fluency", "vocabulary", "grammar", "overall", "suggestions"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");
    return JSON.parse(resultText);
  } catch (error: any) {
    console.error("Gemini API Error (Speaking):", error);
    throw error;
  }
}

export async function analyzeWritingDraft(text: string): Promise<WritingDraftFeedback['analysis']> {
  const model = "gemini-3-flash-preview";

  const prompt = `
    You are an academic writing tutor for ELPR 220 (Academic Writing). Analyze the following student essay/draft. 
    
    Student Draft:
    "${text}"

    Analyze the draft and provide structured feedback in JSON format covering:
    1. Structure (introduction, body, conclusion)
    2. Thesis statement clarity
    3. Topic sentences and support
    4. Cohesion (transitions, pronouns)
    5. Grammar and word choice
    6. Three specific suggestions for improvement
    7. A brief overall assessment

    Keep the language clear, constructive, and tailored for a student moving from elementary to academic writing.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            structure: { type: Type.STRING },
            thesisClarity: { type: Type.STRING },
            topicSentences: { type: Type.STRING },
            cohesion: { type: Type.STRING },
            grammarWordChoice: { type: Type.STRING },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            overallAssessment: { type: Type.STRING },
          },
          required: ["structure", "thesisClarity", "topicSentences", "cohesion", "grammarWordChoice", "suggestions", "overallAssessment"],
        },
      },
    });

    const resultText = response.text;
    if (!resultText) throw new Error("No response from AI");
    return JSON.parse(resultText);
  } catch (error: any) {
    console.error("Gemini API Error (Writing Draft):", error);
    throw error;
  }
}

export async function analyzeWritingBooklet(fileBase64: string, mimeType: string, fileName: string): Promise<AnalysisResult> {
  const model = "gemini-3-flash-preview";

  const prompt = `
    You are a teacher assistant. A student has completed a writing booklet with several short activities. 
    Your job is to analyze EVERY activity in the booklet. Do not skip any.
    
    Follow this exact structure:
    1. Identify the student's name if written on the booklet. If not found, use "Unknown Student".
    2. Go through the booklet page by page, activity by activity.
    2. For each activity:
       - Identify the activity number.
       - Categorize the activity as one of: 'Sentence', 'Paragraph', 'Fill-in-the-blank', 'Vocabulary', 'Punctuation', or 'Other'.
       - Copy the student's answer exactly.
       - Write the corrected version.
       - Classify the main error type as one of: 'Spelling', 'Grammar', 'Punctuation', 'Word Order', 'Vocabulary', or 'None' (if correct).
       - Provide a granular errorSubtype (e.g., 'Verb Tense', 'Subject-Verb Agreement', 'Article Usage', 'Preposition', 'Capitalization', 'Missing Word').
       - Identify the specific mistakePart (the exact word or phrase that is wrong).
       - Assign a short errorCode symbol:
         - SP (Spelling)
         - VT (Verb Tense)
         - SVA (Subject-Verb Agreement)
         - P (Punctuation)
         - WO (Word Order)
         - V (Vocabulary)
         - ART (Articles)
         - PREP (Prepositions)
         - CAP (Capitalization)
         - MW (Missing Word)
       - Give a very brief, simple explanation of the error (one short sentence, suitable for an elementary-level Arab student).
       - If the student's answer is already correct, set isCorrect to true, errorType to 'None', errorCode to '', mistakePart to '', and explanation to "No errors. Good work!".
    3. After analyzing all activities, provide a final summary that includes:
       - What the student did well (one or two positive points).
       - The most common mistake (the error that appears most often).
       - One specific recommendation for improvement.
       - An overall assessment (e.g., "Needs more practice with capital letters" or "Good effort, focus on verb tenses").
       - A check on whether the student completed the 'First Draft' of their paragraph. Set isFirstDraftCompleted to true if they wrote a full paragraph (at least 3-4 sentences) in the designated writing area, and false if they left it blank or only wrote a few words.
       - A brief comment (firstDraftComment) about the draft completion (e.g., "Paragraph is fully completed" or "Student only wrote one sentence, draft is incomplete").

    Keep your language simple and clear. Do not write long paragraphs.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: fileBase64,
                mimeType: mimeType,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            studentName: { type: Type.STRING },
            activities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  activityNumber: { type: Type.NUMBER },
                  category: { type: Type.STRING, enum: ['Sentence', 'Paragraph', 'Fill-in-the-blank', 'Vocabulary', 'Punctuation', 'Other'] },
                  studentText: { type: Type.STRING },
                  correction: { type: Type.STRING },
                  errorType: { type: Type.STRING, enum: ['Spelling', 'Grammar', 'Punctuation', 'Word Order', 'Vocabulary', 'None'] },
                  errorSubtype: { type: Type.STRING },
                  mistakePart: { type: Type.STRING },
                  errorCode: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                  isCorrect: { type: Type.BOOLEAN },
                },
                required: ["activityNumber", "category", "studentText", "correction", "errorType", "errorSubtype", "mistakePart", "errorCode", "explanation", "isCorrect"],
              },
            },
            summary: {
              type: Type.OBJECT,
              properties: {
                wellDone: { type: Type.ARRAY, items: { type: Type.STRING } },
                commonMistake: { type: Type.STRING },
                recommendation: { type: Type.STRING },
                overallAssessment: { type: Type.STRING },
                isFirstDraftCompleted: { type: Type.BOOLEAN },
                firstDraftComment: { type: Type.STRING },
              },
              required: ["wellDone", "commonMistake", "recommendation", "overallAssessment", "isFirstDraftCompleted", "firstDraftComment"],
            },
          },
          required: ["activities", "summary", "studentName"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    const result = JSON.parse(text);
    return {
      ...result,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      fileName: fileName,
      studentName: result.studentName || "Unknown Student"
    } as AnalysisResult;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error.message?.includes("429") || error.message?.includes("Too Many Requests")) {
      throw new Error("QUOTA_EXCEEDED: You have reached the rate limit for the AI model. Please wait a minute and try again.");
    }
    if (error.message?.includes("403") || error.message?.includes("Permission Denied")) {
      throw new Error("QUOTA_EXCEEDED: The AI model quota has been reached for this project.");
    }
    throw error;
  }
}
