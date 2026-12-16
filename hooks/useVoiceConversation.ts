"use client";

import { useRef, useState } from "react";

export type Message = { role: "user" | "assistant"; content: string };
export type Status = "idle" | "listening" | "thinking" | "speaking";

export function useVoiceConversation() {
  const [status, setStatus] = useState<Status>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");

  const recorder = useRef<MediaRecorder | null>(null);
  const player = useRef<HTMLAudioElement | null>(null);

  // Record the microphone until the button is clicked again.
  async function startListening() {
    player.current?.pause();
    setError("");

    const stream = await navigator.mediaDevices
      .getUserMedia({ audio: true })
      .catch(() => null);
    if (!stream)
      return setError("Allow microphone access for this page, then try again.");

    const chunks: Blob[] = [];
    const mic = new MediaRecorder(stream);

    mic.ondataavailable = (event) => chunks.push(event.data);
    mic.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      sendToAgent(new Blob(chunks, { type: mic.mimeType }));
    };

    mic.start();
    recorder.current = mic;
    setStatus("listening");
  }

  function stopListening() {
    recorder.current?.stop();
    setStatus("thinking");
  }

  // Send the recording + the conversation so far, then play the spoken reply.
  async function sendToAgent(audio: Blob) {
    const form = new FormData();
    form.append("audio", audio);
    form.append("history", JSON.stringify(messages));

    try {
      const response = await fetch("/api/talk", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      const turn: Message[] = [{ role: "user", content: data.question }];
      if (data.answer) turn.push({ role: "assistant", content: data.answer });
      setMessages((previous) => [...previous, ...turn]);

      if (!data.speech) {
        setStatus("idle");
        return;
      }

      player.current = new Audio(`data:audio/wav;base64,${data.speech}`);
      player.current.onended = () => setStatus("idle");
      await player.current.play();
      setStatus("speaking");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Try recording again.");
      setStatus("idle");
    }
  }

  return { status, messages, error, startListening, stopListening };
}
