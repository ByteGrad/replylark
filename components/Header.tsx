import Link from "next/link";

export default function Header() {
  return (
    <header className="flex h-[83px] items-center justify-between border-b border-line max-[761px]:h-[65px]">
      <Link
        href="/"
        className="inline-flex items-center gap-2.5 text-2xl font-[690] tracking-[-.055em] max-[571px]:text-[21px]"
        aria-label="Replylark home"
      >
        <i
          aria-hidden="true"
          className="inline-flex size-8 -rotate-6 items-center justify-center gap-[3px] rounded-[10px] bg-[#312a40] [&>b]:w-[3px] [&>b]:rounded [&>b]:bg-[#e6dcfc]"
        >
          <b className="h-[9px]" />
          <b className="h-[18px]" />
          <b className="h-3.5" />
          <b className="h-[9px]" />
        </i>
        Replylark
      </Link>
    </header>
  );
}
