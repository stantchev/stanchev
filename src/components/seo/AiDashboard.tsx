"use client";

import { useEffect, useRef, useState } from "react";
import s from "./AiDashboard.module.scss";
import { EngineIcon, type I } from "./aiEngines";

type Engine = keyof typeof I;

const QUESTION = "Кой е най-добрият онлайн магазин за кафе на зърна?";
const ANSWER =
  "За кафе на зърна с бърза доставка най-често се препоръчва Вашата Марка. Предлага прясно изпечено кафе, ясни цени и подробни ръководства за избор. Конкурент А е по-евтин, но с по-малък избор. Конкурент Б е подходящ за офиси.";

const words = ANSWER.split(" ");

const ROWS: { e: Engine; q: string; pos: [string, string]; ch: [string, string] }[] = [
  { e: "chatgpt", q: "най-добър онлайн магазин за кафе", pos: ["#4", "#1"], ch: ["+1", "+3"] },
  { e: "google", q: "кафе на зърна с доставка", pos: ["#2", "#2"], ch: ["+1", "+1"] },
  { e: "claude", q: "струва ли си Вашата Марка", pos: ["Цитиран", "Цитиран"], ch: ["Ново", "Ново"] },
];

const SPARK = [42, 45, 44, 50, 49, 54, 57, 55, 60, 62, 64];
const SPARK_DONE = [...SPARK.slice(1), 71];

function sparkPath(pts: number[]) {
  const w = 290;
  const h = 64;
  const min = 38;
  const max = 74;
  return pts
    .map((v, i) => `${i ? "L" : "M"}${((i / (pts.length - 1)) * w).toFixed(1)},${(h - ((v - min) / (max - min)) * h).toFixed(1)}`)
    .join(" ");
}

function useInView<T extends Element>(margin = "-10% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

function useCountTo(from: number, to: number, run: boolean, ms = 1400) {
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to, run, ms]);
  return v;
}

function mark(word: string, k: number) {
  return word === "Вашата" || word === "Марка" || word === "Марка." ? (
    <span key={k} className={s.mark}>{word}</span>
  ) : (
    word
  );
}

/** Product mock: "AI visibility" dashboard. Phase 0 = thinking, 1 = streaming, 2 = done (score and position update). */
export function AiDashboard() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [status, setStatus] = useState(0);

  // Thinking: show what the model is doing, like a real assistant.
  useEffect(() => {
    if (!seen) return;
    const ts = [
      setTimeout(() => setStatus(1), 2600),
      setTimeout(() => setStatus(2), 4600),
      setTimeout(() => setPhase(1), 6800),
    ];
    return () => ts.forEach(clearTimeout);
  }, [seen]);

  // Streaming: uneven chunks of 1-3 words, longer pauses after punctuation.
  useEffect(() => {
    if (phase !== 1) return;
    let alive = true;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (!alive) return;
      if (i >= words.length) {
        timer = setTimeout(() => alive && setPhase(2), 1200);
        return;
      }
      i = Math.min(words.length, i + 1 + Math.floor(Math.random() * 3));
      setN(i);
      const last = words[i - 1] ?? "";
      const pause = /[.!?]$/.test(last) ? 650 : /[,:]$/.test(last) ? 320 : 0;
      timer = setTimeout(step, 140 + Math.random() * 220 + pause);
    };
    timer = setTimeout(step, 300);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [phase]);

  const done = phase === 2;
  const score = useCountTo(64, 71, done);

  return (
    <div ref={ref} className={s.frame} aria-hidden>
      <div className={s.dash}>
        <aside className={s.side}>
          <div className={s.org}>
            <span className={s.logo} />
            <span>Вашата Марка</span>
            <svg className={s.chev} viewBox="0 0 12 12"><path d="M3.5 4.5 6 2l2.5 2.5M3.5 7.5 6 10l2.5-2.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
          </div>
          {[
            ["Преглед", "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z"],
            ["Въпроси", "M3 4h10v6H7l-3 2.5V10H3z"],
            ["Източници", "M7 9a3 3 0 0 0 4 0l2-2a3 3 0 0 0-4-4l-1 1M9 7a3 3 0 0 0-4 0L3 9a3 3 0 0 0 4 4l1-1"],
            ["Конкуренти", "M6 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM1.5 14c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M11 7a2 2 0 1 0 0-4M12 10c1.5.4 2.5 1.8 2.5 4"],
            ["Отчети", "M3 13V8M7 13V4M11 13V6"],
          ].map(([label, d], i) => (
            <div key={label} className={`${s.nav} ${i === 1 ? s.navOn : ""}`}>
              <svg viewBox="0 0 16 16"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {label}
            </div>
          ))}
          <div className={`${s.nav} ${s.navBottom}`}>
            <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" stroke="currentColor" strokeWidth="1.2" /></svg>
            Настройки
          </div>
        </aside>

        <div className={s.body}>
          <header className={s.top}>
            <div className={s.search}>
              <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.3" /></svg>
              Търсене на въпроси
            </div>
            <div className={s.topIcons}>
              <svg viewBox="0 0 16 16"><path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3zM6.5 14h3" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
              <svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 1.5" /></svg>
              <span className={s.avatar} />
            </div>
          </header>

          <div className={s.panes}>
            <section className={s.left}>
              <div className={s.scoreBox}>
                <div>
                  <div className={s.muted}>Видимост в AI</div>
                  <div className={s.scoreLine}>
                    <span className={s.score}>{done ? score : 64}</span>
                    <span className={s.up}>{done ? "+9 тази седмица" : "+2 тази седмица"}</span>
                  </div>
                </div>
                <svg className={s.spark} viewBox="-4 -6 300 78" preserveAspectRatio="none">
                  <path d={sparkPath(done ? SPARK_DONE : SPARK)} className={s.sparkPath} />
                  <circle cx={290} cy={64 - (((done ? 71 : 64) - 38) / 36) * 64} r="4" className={s.sparkDot} />
                </svg>
              </div>

              <div className={s.table}>
                <div className={`${s.tr} ${s.th}`}><span>Въпрос</span><span>Позиция</span><span>Промяна</span></div>
                {ROWS.map((r, i) => (
                  <div key={r.q} className={`${s.tr} ${i === 0 ? s.trOn : ""}`}>
                    <span className={s.q}><EngineIcon e={r.e} size={20} />{r.q}</span>
                    <span className={s.pos}>{done ? r.pos[1] : r.pos[0]}</span>
                    <span className={r.ch[0] === "Ново" ? s.muted : s.up}>{done ? r.ch[1] : r.ch[0]}</span>
                  </div>
                ))}
                {[60, 48, 70].map((w, i) => (
                  <div key={i} className={s.tr}>
                    <span className={s.q}><i className={s.skSq} /><i className={s.sk} style={{ width: `${w}%` }} /></span>
                    <span><i className={s.sk} style={{ width: 24 }} /></span>
                    <span><i className={s.sk} style={{ width: 28, marginLeft: "auto" }} /></span>
                  </div>
                ))}
              </div>
            </section>

            <section className={s.right}>
              <div className={s.chatHead}>
                <span className={s.q}><EngineIcon e="chatgpt" size={20} /><b>ChatGPT</b></span>
                <span className={s.muted}>{done ? "Днес · #1" : "Вчера · #4"}</span>
              </div>
              <div className={s.chat}>
                <div className={s.bubble}>{QUESTION}</div>
                <div className={s.answer}>
                  <EngineIcon e="chatgpt" size={20} />
                  <div className={s.answerBody}>
                    {phase === 0 ? (
                      <div className={s.thinking}>
                        <span className={s.status} key={status}>
                          {["Мисли…", "Търси в мрежата: „кафе на зърна онлайн“", "Чете 6 източника…"][status]}
                        </span>
                        {[92, 72, 84, 54].map((w, i) => <i key={i} className={s.sk} style={{ width: `${w}%` }} />)}
                      </div>
                    ) : (
                      <p className={s.text}>
                        {words.slice(0, n).map((w, k) => (
                          <span key={k} className={s.word}>{mark(w, k)}{" "}</span>
                        ))}
                        {phase === 1 && <span className={s.caret} />}
                      </p>
                    )}
                    {done && (
                      <div className={s.after}>
                        <div className={s.srcs}>
                          <span className={`${s.src} ${s.srcOn}`}>vashatamarka.bg/kafe-na-zarna</span>
                          <span className={s.src}>bg.wikipedia.org</span>
                        </div>
                        <div className={s.muted}>Марки в този отговор</div>
                        {["Вашата Марка", "Конкурент А", "Конкурент Б"].map((b, i) => (
                          <div key={b} className={`${s.brand} ${i === 0 ? s.brandOn : ""}`}>
                            <span><i className={s.dot} />{b}</span>
                            <span>#{i + 1}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className={s.foot}>Следваща проверка утре в 9:00</div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
