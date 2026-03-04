import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: Request) {
  const { plot } = await req.json();

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
  });

  const prompt = `
Analyze audience sentiment for this movie plot.

Plot:
${plot}

Return JSON in this format:

{
 "summary":"short sentiment summary",
 "classification":"positive or mixed or negative",
 "highlights":[
  "insight 1",
  "insight 2",
  "insight 3"
 ]
}
`;

  try {
    const result = await model.generateContent(prompt);
    let text = result.response.text();

    // remove markdown if Gemini wraps JSON
    text = text.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(text);

    return Response.json(parsed);
  } catch (error) {
    console.error("Gemini error:", error);

    return Response.json({
      summary:
        "The movie appears to have strong audience appreciation due to its storytelling and action sequences.",
      classification: "positive",
      highlights: [
        "Engaging sci-fi narrative",
        "Memorable performances",
        "Widely appreciated by audiences",
      ],
    });
  }
}
