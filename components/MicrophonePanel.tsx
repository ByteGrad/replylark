import type { Status } from "@/hooks/useVoiceConversation";

type MicrophonePanelProps = {
  status: Status;
  error: string;
  onToggle: () => void;
};

const LABELS = {
  idle: "Click to talk",
  listening: "Listening… click when you're done",
  thinking: "Thinking…",
  speaking: "Speaking… click to interrupt",
};

export default function MicrophonePanel({
  status,
  error,
  onToggle,
}: MicrophonePanelProps) {
  return (
    <section
      className="group overflow-hidden rounded-[21px] border border-line bg-panel"
      aria-label="Microphone"
      data-status={status}
    >
      <div className="signal-grid relative isolate h-[clamp(236px,34vh,360px)] overflow-hidden bg-[#222131] max-[761px]:h-[210px]">
        <div className="absolute inset-x-[21px] top-5 z-1 flex items-center justify-between font-mono text-xs leading-normal text-[#efebf5]">
          <span>Microphone</span>
          <span className="flex items-center gap-[7px] rounded-full border border-white/20 px-[9px] py-[5px] capitalize before:size-1.5 before:rounded-full before:bg-[#c9c1ef] group-data-[status=listening]:before:bg-[#ff9a79] group-data-[status=speaking]:before:bg-[#b6dfba]">
            {status === "idle" ? "Ready" : status}
          </span>
        </div>
        <div
          className="absolute inset-x-[-2%] top-[16%] bottom-[10%] bg-[url('/voice-wave.png')] bg-size-[100%_100%] bg-center bg-no-repeat motion-safe:group-data-[status=listening]:animate-breathe motion-safe:group-data-[status=speaking]:animate-breathe"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-[22px] bottom-[17px] h-1 bg-[repeating-linear-gradient(90deg,#ffffff42_0_1px,transparent_1px_14px)]"
          aria-hidden="true"
        />
      </div>
      <div className="flex min-h-[86px] items-center justify-between gap-3.5 px-[22px] py-[19px] max-[761px]:min-h-[70px] max-[761px]:px-[17px] max-[761px]:py-[15px]">
        <p className="text-sm leading-normal text-muted" aria-live="polite">
          {status === "idle"
            ? "Click again to finish recording."
            : LABELS[status]}
        </p>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-full bg-accent px-5 py-[13px] font-semibold whitespace-nowrap text-on-accent hover:bg-[#e5dbff] disabled:cursor-wait disabled:opacity-70 group-data-[status=listening]:bg-[#ffa98d]"
          onClick={onToggle}
          disabled={status === "thinking"}
          aria-label={LABELS[status]}
        >
          <svg
            className="size-5"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="9" y="2.5" width="6" height="12" rx="3" />
            <path
              d="M5 10.5a7 7 0 0 0 14 0M12 18v3M9 21h6"
              strokeLinecap="round"
            />
          </svg>
          {status === "idle"
            ? "Click to talk"
            : status === "listening"
              ? "Finish recording"
              : status === "thinking"
                ? "Thinking…"
                : "Interrupt"}
        </button>
      </div>
      {error && (
        <p className="px-5 pt-1 pb-3.5 text-[#ffb0a7]" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
