"use client";

import { useEffect, useRef, useState } from "react";
import s from "./AiFeatures.module.scss";
import { EngineIcon, type I } from "./aiEngines";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: "-15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* 1. Lens that scans an AI answer and catches a wrong claim */
function LensVisual() {
  const text =
    "Вашата Марка е онлайн магазин за прясно изпечено кафе на зърна. Доставя до 24 часа в цялата страна и има абонамент за офиси. За разлика от Конкурент А, предлага над 40 вида кафе от отделни ферми. ";
  const wrong = "Не приема плащане с карта,";
  const tail = " затова поръчките се плащат само с наложен платеж. Цените започват от 18 € за 500 г.";
  return (
    <div className={s.lensWrap}>
      <div className={s.lensTrack}>
        {[0, 1].map((k) => (
          <p key={k} className={s.lensText} aria-hidden={k === 1}>
            {text}
            <span className={s.wrong}>{wrong}</span>
            {tail}
          </p>
        ))}
      </div>
      <div className={s.lens}>
        <span className={s.lensGlass} />
        <span className={s.lensHandle} />
      </div>
    </div>
  );
}

/* 2. Daily check across engines */
const ENGINES: { e: keyof typeof I; n: string }[] = [
  { e: "chatgpt", n: "ChatGPT" },
  { e: "claude", n: "Claude" },
  { e: "gemini", n: "Gemini" },
  { e: "google", n: "Google AI Overviews" },
  { e: "perplexity", n: "Perplexity" },
];

function CheckVisual({ run }: { run: boolean }) {
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setDone((d) => (d >= ENGINES.length ? 0 : d + 1)), 1100);
    return () => clearInterval(t);
  }, [run]);
  return (
    <div className={s.panel}>
      <div className={s.panelHead}>
        <span><b>Ежедневна проверка</b> <span className={s.muted}>9:00</span></span>
        <b>{done} от {ENGINES.length}</b>
      </div>
      {ENGINES.map((x, i) => (
        <div key={x.n} className={s.engRow}>
          <span className={s.engName}><EngineIcon e={x.e} size={26} />{x.n}</span>
          {i < done ? (
            <span className={s.ok}>
              <svg viewBox="0 0 16 16"><path d="m4 8.5 2.5 2.5L12 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </span>
          ) : (
            <i className={`${s.bar} ${i === done ? s.barLoad : ""}`} />
          )}
        </div>
      ))}
      <div className={s.engRow}><span className={s.engName}><i className={s.skSq} /><i className={s.bar} style={{ width: 100 }} /></span></div>
    </div>
  );
}

/* 3. Fix being written into a page */
const FIX = "Приемате ли плащане с карта? Да. Вашата Марка приема Visa, Mastercard, Apple Pay и наложен платеж.";

function FixVisual({ run }: { run: boolean }) {
  const [n, setN] = useState(0);
  const [applied, setApplied] = useState(false);
  useEffect(() => {
    if (!run) return;
    let t: ReturnType<typeof setInterval>;
    const loop = () => {
      setN(0);
      setApplied(true);
      t = setInterval(() => setN((v) => (v >= FIX.length ? v : v + 1)), 40);
    };
    const first = setTimeout(loop, 900);
    const again = setInterval(() => {
      clearInterval(t);
      setApplied(false);
      setTimeout(loop, 900);
    }, 9000);
    return () => {
      clearTimeout(first);
      clearInterval(again);
      clearInterval(t);
    };
  }, [run]);
  const q = FIX.indexOf("?") + 1;
  return (
    <div className={s.panel}>
      <div className={s.panelHead}>
        <span className={s.url}>
          <svg viewBox="0 0 16 16"><path d="M4 2h5l3 3v9H4zM9 2v3h3" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
          <b>vashatamarka.bg/plashtane</b>
        </span>
        <span className={`${s.apply} ${applied ? s.applyOn : ""}`}>Приложи</span>
      </div>
      <div className={s.doc}>
        <i className={s.bar} style={{ width: "36%" }} />
        <i className={s.bar} style={{ width: "82%" }} />
        <i className={s.bar} style={{ width: "66%" }} />
        {applied && (
          <div className={s.insert}>
            <b>{FIX.slice(0, Math.min(n, q))}</b>
            {n > q && <span>{FIX.slice(q, n)}</span>}
          </div>
        )}
        <i className={s.bar} style={{ width: "74%" }} />
        <i className={s.bar} style={{ width: "58%" }} />
      </div>
    </div>
  );
}

/* 4. Share of voice */
function VoiceVisual({ run }: { run: boolean }) {
  const [v, setV] = useState(22);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 2400);
      setV(Math.round(22 + 9 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const d = setTimeout(() => (raf = requestAnimationFrame(tick)), 500);
    return () => {
      clearTimeout(d);
      cancelAnimationFrame(raf);
    };
  }, [run]);
  const segs = [
    { n: "Вие", p: v, on: true },
    { n: "Конкурент А", p: 24 },
    { n: "Конкурент Б", p: 18 },
    { n: "Други", p: 100 - v - 24 - 18 },
  ];
  return (
    <div className={s.voice}>
      <div className={s.muted}>Дял на споменаванията, въпроси за кафе</div>
      <div className={s.big}>{v}%</div>
      <div className={s.segs}>
        {segs.map((x) => (
          <i key={x.n} className={x.on ? s.segOn : s.seg} style={{ flexBasis: `${x.p}%` }} />
        ))}
      </div>
      <div className={s.legend}>
        {segs.map((x) => (
          <span key={x.n} className={x.on ? s.legOn : undefined}>
            <i className={s.ldot} />
            {x.n}
            <b>{x.p}%</b>
          </span>
        ))}
      </div>
    </div>
  );
}

const CARDS = [
  { t: "Хващам грешните отговори", d: "Чета какво казват AI асистентите за вас и отбелязвам твърденията, които са грешни или остарели, заедно със страницата, която ги причинява.", v: "lens" },
  { t: "Всяка AI платформа", d: "ChatGPT, Claude, Gemini, Perplexity и Google AI Overviews, проверени с въпросите, които клиентите ви реално задават.", v: "check" },
  { t: "Поправки, а не само отчети", d: "За всеки изгубен отговор получавате страницата, която трябва да се промени, и готов текст. Следващата проверка показва резултата.", v: "fix" },
  { t: "Спечелете краткия списък", d: "Вижте колко често AI ви споменава до конкурентите и кои източници ги поставят в отговора.", v: "voice" },
] as const;

export function AiFeatures() {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section ref={ref} className={s.section} aria-labelledby="ai-features-title">
      <span className={s.eyebrow}>Какво включва</span>
      <h2 id="ai-features-title" className={s.h2}>Вижте какво казва AI на клиентите ви</h2>
      <p className={s.lead}>
        Задавам въпросите, които клиентите ви задават, във всяка основна AI търсачка. После ви показвам какво да поправите, за да ви назове отговорът.
      </p>
      <div className={s.grid}>
        {CARDS.map((c) => (
          <article key={c.t} className={s.card}>
            <div className={s.visual}>
              {c.v === "lens" && <LensVisual />}
              {c.v === "check" && <CheckVisual run={seen} />}
              {c.v === "fix" && <FixVisual run={seen} />}
              {c.v === "voice" && <VoiceVisual run={seen} />}
            </div>
            <h3 className={s.h3}>{c.t}</h3>
            <hr className={s.rule} />
            <p className={s.text}>{c.d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
