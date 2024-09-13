"use server";

import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

export type ExplanationResult = {
    plainEnglish: string;
    redFlags: string[];
    error?: string;
};

export async function explainLegalClause(legalese: string): Promise<ExplanationResult> {
    if (!legalese || legalese.trim().length === 0) {
        return { plainEnglish: "", redFlags: [], error: "Please provide a legal clause to analyze." };
    }

    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        // Mock response
        return {
            plainEnglish: "This clause states that for 2 years after you leave the company, you cannot work for any competitor anywhere in the world.",
            redFlags: [
                "Overly broad geographic scope (global).",
                "2-year duration may be considered excessively long depending on jurisdiction."
            ]
        };
    }

    const systemPrompt = \`You are an expert contract lawyer.
    The user will provide a complex legal clause.
    
    You must do two things:
    1. Translate the legalese into clear, simple "Plain English" that a 10th grader can understand.
    2. Identify any "Red Flags" (potential traps, overly broad restrictions, unbalanced liabilities).
    
    Output MUST be strictly valid JSON:
    {
      "plainEnglish": "string",
      "redFlags": ["string", "string"] // Array of red flags. Empty array if none found.
    }\`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo-1106',
            response_format: { type: "json_object" },
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: legalese }
            ],
            temperature: 0.1, // Keep it highly factual
        });

        const content = response.choices[0].message.content || '{}';
        const parsed = JSON.parse(content);
        
        return {
            plainEnglish: parsed.plainEnglish || "Could not generate translation.",
            redFlags: parsed.redFlags || [],
        };
    } catch (error: any) {
        console.error("AI Error:", error);
        return { plainEnglish: "", redFlags: [], error: "Failed to connect to the AI model." };
    }
}
