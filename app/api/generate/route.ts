import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { sport, position, experience, gymAccess, trainingDays, currentMaxes, weakPoints, injuryLimitations, equipment } = await req.json();

    if (!sport || !trainingDays) {
      return NextResponse.json({ error: "Sport and training days are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert strength and conditioning coach with deep knowledge of periodized resistance training, energy system development, and sport-specific physical preparation.";

    const userPrompt = `Create a comprehensive sport-specific strength and conditioning program based on:

- **Sport**: ${sport}
- **Primary Position**: ${position || "Not specified"}
- **Training Experience**: ${experience || "Not specified"}
- **Gym Access**: ${gymAccess || "Not specified"}
- **Training Days per Week**: ${trainingDays}
- **Current Maxes / Performance**: ${currentMaxes || "Not provided"}
- **Weak Points to Address**: ${weakPoints || "General development"}
- **Injury Limitations**: ${injuryLimitations || "None"}
- **Equipment Available**: ${equipment || "Standard gym"}

Please provide:

1. **Program Overview** — Recommended program duration (4-8 weeks), training split, and overall philosophy for ${sport} with position: ${position || "general"}.
2. **Exercise Selection with Sets/Reps** — Complete exercise library organized by training day, including primary lifts, accessory work, and corrective exercises. Specify sets, reps, tempo, and rest periods.
3. **RPE / Intensity Targets** — Target RPE (Rate of Perceived Exertion) or %1RM progression for each mesocycle, adjusted for current maxes: ${currentMaxes || "estimate based on experience"}.
4. **Deload Week Protocol** — When and how to implement deload weeks (reduced volume/intensity) to promote supercompensation and prevent overtraining.
5. **Mobility Work** — Sport-specific mobility exercises integrated into warm-ups and cool-downs, targeting areas most relevant to ${sport}.
6. **Energy System Training Integration** — How to balance strength work with conditioning/endurance work for ${sport}, including recommended cardio/conditioning sessions.
7. **Progress Benchmarks** — Specific strength and performance benchmarks to hit at 4-week intervals, with suggested testing protocols.
8. **Exercise Technique Notes** — Key coaching cues for the most technically demanding exercises in the program, especially for ${sport}-specific movements.
9. **Injury-Modified Alternatives** — Modifications for any injury limitations: ${injuryLimitations || "None"} to maintain training continuity safely.

Use tables for weekly layouts. Be specific with weights, volumes, and progression timelines.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("API error:", error?.message || error);
    return NextResponse.json({ error: "Failed to generate program. Please try again." }, { status: 500 });
  }
}
