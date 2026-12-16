import {
  askLLM,
  speechToText,
  textToSpeech,
  type Message,
} from "@/lib/assemblyai";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const audio = form.get("audio");
    if (!(audio instanceof File)) {
      return Response.json(
        { error: "Record a question first." },
        { status: 400 },
      );
    }

    const question = await speechToText(audio);
    if (!question)
      return Response.json({ error: "Try speaking again." }, { status: 400 });

    const history: Message[] = JSON.parse(String(form.get("history") ?? "[]"));
    const answer = await askLLM([
      ...history,
      { role: "user", content: question },
    ]);
    const speech = await textToSpeech(answer);
    return Response.json({ question, answer, speech });
  } catch (error) {
    console.error(error);
    const message = "Could not generate a reply. Please try again.";
    return Response.json({ error: message }, { status: 502 });
  }
}
