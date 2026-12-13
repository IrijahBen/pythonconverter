export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-full bg-brand shadow-[0_8px_18px_-8px_rgba(47,91,234,0.9)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 4h5a3 3 0 0 1 3 3v3H9a3 3 0 0 0-3 3v1H5a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3h2z" fill="#fff" />
          <path d="M16 20h-5a3 3 0 0 1-3-3v-3h7a3 3 0 0 0 3-3v-1h1a2 2 0 0 1 2 2v5a3 3 0 0 1-3 3h-2z" fill="#bcd0ff" />
        </svg>
      </span>
      <span className={`text-[19px] font-semibold tracking-[-0.5px] ${light ? "text-white" : "text-ink"}`}>
        Python<span className={light ? "text-[#9db4ff]" : "text-brand"}>Converter</span>
      </span>
    </span>
  );
}
