"use client";

import ConversationPanel from "@/components/ConversationPanel";
import Header from "@/components/Header";
import MicrophonePanel from "@/components/MicrophonePanel";
import { useVoiceConversation } from "@/hooks/useVoiceConversation";

export default function HomePage() {
  const { status, messages, error, startListening, stopListening } =
    useVoiceConversation();

  return (
    <div className="mx-auto w-[calc(100%-88px)] max-w-[1120px] max-[761px]:w-[calc(100%-32px)]">
      <Header />
      <main>
        <div className="mt-[clamp(32px,5.2vh,60px)] mb-[25px] max-[761px]:mt-[26px] max-[761px]:mb-[18px]">
          <h1 className="text-[clamp(40px,4.9vw,65px)] leading-[1.03] font-[560] tracking-[-.065em]">
            Voice studio
          </h1>
          <p className="mt-3 text-[17px] text-muted max-[761px]:text-[15px]">
            Ask your coding teacher a question.
          </p>
        </div>
        <div className="grid items-start gap-5 min-[761px]:grid-cols-[minmax(0,1.26fr)_minmax(0,1fr)] max-[761px]:gap-3">
          <MicrophonePanel
            status={status}
            error={error}
            onToggle={status === "listening" ? stopListening : startListening}
          />
          <ConversationPanel messages={messages} />
        </div>
      </main>
    </div>
  );
}
