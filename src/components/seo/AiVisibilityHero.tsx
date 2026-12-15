"use client";

import type { CSSProperties } from "react";
import { AiDashboard } from "./AiDashboard";
import { Button } from "@once-ui-system/core";
import s from "./AiVisibilityHero.module.scss";
import { I, type Icon } from "./aiEngines";

const LINES: (string | Icon)[][] = [
  ["AI SEO оптимизация за ", I.google, "Google,"],
  [I.chatgpt, "ChatGPT, ", I.gemini, "Gemini, ", I.claude, "Claude"],
  ["и ", I.perplexity, "всеки AI отговор"],
];

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function AiVisibilityHero() {
  return (
    <section className={s.hero}>
      <div className={s.bg} aria-hidden>
        <div className={s.glow} />
      </div>

      <div className={s.inner}>
        <h1 className={s.title}>
          {LINES.map((line, li) => (
            <span key={li} className={`${s.line} ${s.fadeUp}`} style={delay((li * 120) * 1.8)}>
              {line.map((part, pi) =>
                typeof part === "string" ? (
                  <span key={pi}>{part}</span>
                ) : (
                  <span key={pi} className={s.iconSlot} style={delay((li * 120 + 220 + pi * 90) * 1.8)} aria-hidden>
                    <span className={s.iconPop} style={delay((li * 120 + 300 + pi * 90) * 1.8)}>
                      <span className={s.tile} style={{ background: part.bg, color: part.fg }}>{part.svg}</span>
                    </span>
                  </span>
                ),
              )}
            </span>
          ))}
        </h1>

        <p className={`${s.lead} ${s.fadeUp}`} style={delay((420) * 1.8)}>
          Оптимизация на търсачките с AI: проверявам какво казват Google AI Overviews, ChatGPT и Gemini за вашата
          марка и подготвям страниците ви така, че AI да ги намира, разбира и цитира по-често.
        </p>

        <div className={`${s.ctas} ${s.fadeUp}`} style={delay((540) * 1.8)}>
          <Button href="/kontakti" size="l" arrowIcon>Поискайте GEO преглед</Button>
          <Button href="#proverka" size="l" variant="secondary">Проверете сайта си</Button>
        </div>

        <div className={`${s.dashWrap} ${s.fadeUp}`} style={delay(1260)}>
          <AiDashboard />
        </div>

        <div className={`${s.trust} ${s.fadeUp}`} style={delay((900) * 1.8)}>
          <span className={s.trustLabel}>Оптимизирам за видимост в</span>
          <div className={s.marquee}>
            <div className={s.track}>
              {[0, 1].flatMap((r) =>
                ["Google AI Overviews", "ChatGPT", "Gemini", "Claude", "Perplexity", "Copilot", "AI Mode"].map((l) => (
                  <span key={`${r}-${l}`} className={s.logo} aria-hidden={r === 1}>{l}</span>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
