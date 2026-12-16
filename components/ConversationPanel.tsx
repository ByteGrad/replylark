import { useEffect, useRef } from "react";
import type { Message } from "@/hooks/useVoiceConversation";

export default function ConversationPanel({
  messages,
}: {
  messages: Message[];
}) {
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  return (
    <section
      className="flex h-[calc(clamp(236px,34vh,360px)+88px)] flex-col overflow-hidden rounded-[21px] border border-line bg-panel max-[761px]:h-[280px]"
      aria-label="Conversation"
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-line px-6 py-5 max-[761px]:px-[17px] max-[761px]:py-[15px]">
        <h2 className="text-[21px] font-[570] tracking-[-.045em]">
          Conversation
        </h2>
        <span className="font-mono text-xs text-muted">
          {messages.length} {messages.length === 1 ? "message" : "messages"}
        </span>
      </div>
      <div
        className="min-h-0 flex-1 overflow-y-auto px-[22px] py-4 wrap-anywhere"
        ref={transcript}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.length === 0 && (
          <div className="grid min-h-full content-center justify-items-center gap-[11px] text-center text-[15px] text-muted">
            <span
              className="grid size-[41px] place-items-center rounded-[13px] bg-[#332a42] pt-1.5 font-serif text-[44px] leading-none text-[#d5bbf0]"
              aria-hidden="true"
            >
              “
            </span>
            <p>Click to talk. You’ll see your question and the reply here.</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div
            className="mb-[9px] rounded-[11px] bg-[#28282f] px-3.5 py-2.5 data-[role=assistant]:bg-[#322b40]"
            data-role={message.role}
            key={index}
          >
            <span className="mb-1 block font-mono text-[11px] text-muted">
              {message.role === "user" ? "You" : "Assistant"}
            </span>
            <p className="leading-[1.47]">{message.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
