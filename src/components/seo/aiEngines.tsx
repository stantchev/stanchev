import type { ReactNode } from "react";

export type Icon = { bg: string; fg: string; svg: ReactNode };

export const I = {
  google: {
    bg: "linear-gradient(#f4f4f5,#e4e4e7)",
    fg: "#000",
    svg: (
      <svg viewBox="0 0 24 24" width="62%" height="62%">
        <path fill="#4285F4" d="M22.5 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8.1z" />
        <path fill="#34A853" d="M12 23c3 0 5.4-1 7.2-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2v2.8A11 11 0 0 0 12 23z" />
        <path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.2a11 11 0 0 0 0 9.9l3.6-2.8z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7.1l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z" />
      </svg>
    ),
  },
  chatgpt: {
    bg: "#111111",
    fg: "#fff",
    svg: (
      <svg viewBox="0 0 24 24" width="60%" height="60%" fill="none" stroke="currentColor" strokeWidth="1.4">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="12" cy="8" rx="3.4" ry="5.2" transform={`rotate(${r} 12 12)`} />
        ))}
      </svg>
    ),
  },
  gemini: {
    bg: "linear-gradient(#f4f4f5,#e4e4e7)",
    fg: "#000",
    svg: (
      <svg viewBox="0 0 24 24" width="62%" height="62%">
        <defs>
          <linearGradient id="gmn-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4796E3" />
            <stop offset="1" stopColor="#9168C0" />
          </linearGradient>
        </defs>
        <path fill="url(#gmn-grad)" d="M12 1c.6 6 5 10.4 11 11-6 .6-10.4 5-11 11-.6-6-5-10.4-11-11 6-.6 10.4-5 11-11z" />
      </svg>
    ),
  },
  claude: {
    bg: "#D97757",
    fg: "#fff",
    svg: (
      <svg viewBox="0 0 24 24" width="60%" height="60%" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        {[0, 30, 60, 90, 120, 150].map((r) => (
          <line key={r} x1="12" y1="2.5" x2="12" y2="21.5" transform={`rotate(${r} 12 12)`} />
        ))}
      </svg>
    ),
  },
  perplexity: {
    bg: "#1F7A80",
    fg: "#fff",
    svg: (
      <svg viewBox="0 0 24 24" width="58%" height="58%" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M12 2v20M5 6l7 6 7-6M5 6v11l7-5 7 5V6M3 9h18v7H3z" />
      </svg>
    ),
  },
} satisfies Record<string, Icon>;


export function EngineIcon({ e, size = 20 }: { e: keyof typeof I; size?: number }) {
  const ic = I[e];
  return (
    <span
      aria-hidden
      style={{ display: "inline-grid", placeItems: "center", width: size, height: size, borderRadius: size * 0.25, background: ic.bg, color: ic.fg, flexShrink: 0, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.08)" }}
    >
      {ic.svg}
    </span>
  );
}
