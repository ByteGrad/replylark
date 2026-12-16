const API_KEY = process.env.ASSEMBLYAI_API_KEY;

const VOICE_ID = process.env.ASSEMBLYAI_VOICE_ID || "aai-kyla";
const MODEL = "qwen3.5-4b-32k-fast";
const SYSTEM_PROMPT = `You are a coding teacher helping someone learn programming through conversation.
Explain the idea in plain language. Use a small, concrete example when it helps.
Keep spoken answers to one or two short sentences. Describe code in words.
For an acronym, give just the expansion. For follow-ups, use the learner's earlier examples.
If asked to recall something the learner hasn't told you, say you don't know.`;

export type Message = { role: "user" | "assistant"; content: string };

// 1. Speech-to-text: the recording goes in, the transcript comes back in the same response.
export async function speechToText(audio: File): Promise<string> {
  const form = new FormData();
  const type = audio.type.split(";")[0]; // "audio/webm;codecs=opus" → "audio/webm"
  form.append(
    "audio",
    new Blob([await audio.arrayBuffer()], { type }),
    "question",
  );

  const response = await fetch("https://sync.assemblyai.com/v1/transcribe", {
    method: "POST",
    headers: { Authorization: API_KEY!, "X-AAI-Model": "universal-3-6-pro" },
    body: form,
  });
  if (!response.ok)
    throw new Error(`Speech-to-text failed: ${await response.text()}`);

  const result = await response.json();
  return result.text.trim();
}

// 2. LLM Gateway: the conversation so far goes in, the next reply comes back.
export async function askLLM(messages: Message[]): Promise<string> {
  const response = await fetch(
    "https://llm-gateway.assemblyai.com/v1/chat/completions",
    {
      method: "POST",
      headers: { Authorization: API_KEY!, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 300,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
    },
  );
  if (!response.ok)
    throw new Error(`LLM Gateway failed: ${await response.text()}`);

  const result = await response.json();
  return result.choices[0].message.content;
}

export async function textToSpeech(text: string): Promise<string> {
  const response = await fetch("https://tts.us.assemblyai.com/v1/speech", {
    method: "POST",
    headers: { Authorization: API_KEY!, "Content-Type": "application/json" },
    body: JSON.stringify({
      model_id: "assemblyai-tts-1-1",
      text,
      voice_id: VOICE_ID,
      container: "wav",
      stream: false,
    }),
  });
  if (!response.ok)
    throw new Error(`Text-to-speech failed (${response.status})`);
  return Buffer.from(await response.arrayBuffer()).toString("base64");
}
