"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@once-ui-system/core";
import s from "./AiHowItWorks.module.scss";
import { EngineIcon, type I } from "./aiEngines";

const STEP_MS = 9000;

const STEPS = [
  {
    t: "Вижте къде сте",
    d: "Задавам въпросите на клиентите ви във всяка AI търсачка и показвам кого назовава отговорът, защо и какви търсения е направил AI, преди да отговори.",
  },
  {
    t: "Напишете липсващото",
    d: "За всеки изгубен отговор подготвям страницата, която би го спечелила: с вашия глас и с фактите, които AI търси.",
  },
  {
    t: "Публикувайте и проверете отново",
    d: "Публикувате страницата. Следващата проверка показва дали отговорът се е променил.",
  },
];

type E = keyof typeof I;
const RUNS: { when: string; e: E; pos: string }[] = [
  { when: "Днес", e: "chatgpt", pos: "#2" },
  { when: "Днес", e: "claude", pos: "#1" },
  { when: "Днес", e: "gemini", pos: "#3" },
  { when: "Днес", e: "perplexity", pos: "—" },
  { when: "Вчера", e: "chatgpt", pos: "#3" },
  { when: "Вчера", e: "claude", pos: "#2" },
  { when: "Вчера", e: "gemini", pos: "#3" },
  { when: "Вчера", e: "perplexity", pos: "—" },
  { when: "Преди 2 дни", e: "chatgpt", pos: "#4" },
];
const NAMES: Record<E, string> = { chatgpt: "ChatGPT", claude: "Claude", gemini: "Gemini", perplexity: "Perplexity", google: "Google" };

function StepSee() {
  return (
    <div className={s.v1}>
      <div className={s.win}>
        <div className={s.winSearch}>
          <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.3" /></svg>
          най-добър онлайн магазин за кафе
        </div>
        <div className={s.muted} style={{ padding: "14px 16px 6px" }}>История на проверките (126)</div>
        {RUNS.map((r, i) => (
          <div key={i} className={`${s.run} ${i === 0 ? s.runOn : ""}`} style={{ animationDelay: `${i * 70}ms` }}>
            <span className={s.muted}>{r.when}</span>
            <span className={s.eng}>
              <EngineIcon e={r.e} size={20} />
              {i < 4 ? NAMES[r.e] : <i className={s.sk} />}
            </span>
            <b>{r.pos}</b>
          </div>
        ))}
      </div>
      <div className={`${s.win} ${s.float}`}>
        <div className={s.winHead}>
          <span className={s.eng}><EngineIcon e="chatgpt" size={20} /><b>ChatGPT · най-добър онлайн…</b></span>
          <span className={s.muted}>Днес в 9:00</span>
        </div>
        <div style={{ padding: "12px 14px" }}>
          <div className={s.muted}>Марки в този отговор</div>
          {[
            ["Вашата Марка", "Прясно изпечено кафе и доставка до 24 часа", true],
            ["Конкурент А", "Силен избор за офиси"],
            ["Конкурент Б", "По-евтин, но с малък избор"],
          ].map(([n, d, me]) => (
            <div key={n as string} className={`${s.brand} ${me ? s.brandMe : ""}`}>
              <b>{n} {me && <span className={s.you}>Вие</span>}</b>
              <span className={s.muted}>{d}</span>
            </div>
          ))}
          <div className={s.muted} style={{ margin: "12px 0 8px" }}>Търсения, които AI направи (3)</div>
          <div className={s.chips}>
            {["кафе на зърна онлайн", "вашата марка мнения", "кафе абонамент офис"].map((c) => (
              <span key={c} className={s.chip}>
                <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.3" /></svg>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepWrite() {
  return (
    <div className={s.v2}>
      <div className={s.page}>
        <h4>Вашата Марка или Конкурент А: кое кафе да изберете</h4>
        <p>
          И двата магазина доставят кафе на зърна. Вашата Марка изпича кафето всяка седмица и доставя до 24 часа. Конкурент А е с 2 € по-евтин, но предлага по-малко видове.
        </p>
        <table>
          <thead><tr><th /><th>Вашата Марка</th><th>Конкурент А</th></tr></thead>
          <tbody>
            <tr><td>Прясно изпечено</td><td>Да</td><td>Не</td></tr>
            <tr><td>Доставка до 24 ч</td><td>Да</td><td>Да</td></tr>
            <tr><td>Цена от</td><td>18 €</td><td>16 €</td></tr>
          </tbody>
        </table>
        <i className={s.sk} style={{ width: "92%" }} />
        <i className={s.sk} style={{ width: "70%" }} />
        <i className={s.sk} style={{ width: "80%" }} />
      </div>
      <div className={`${s.win} ${s.checks}`}>
        <div className={s.muted} style={{ marginBottom: 10 }}>Какво търси AI</div>
        {["Цени в обикновен текст", "Таблица за сравнение", "Отговор за плащане с карта"].map((c, i) => (
          <div key={c} className={s.check} style={{ animationDelay: `${600 + i * 500}ms` }}>
            <span className={s.ok}><svg viewBox="0 0 16 16"><path d="m4 8.5 2.5 2.5L12 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></span>
            {c}
          </div>
        ))}
      </div>
    </div>
  );
}

function StepPublish() {
  return (
    <div className={s.v3}>
      <div className={s.timeline}>
        {[
          ["Публикувано", "вт 10:12", "vashatamarka.bg/sravnenie"],
          ["Проверено", "ср 9:00", "ChatGPT, Claude, Gemini, Perplexity"],
        ].map(([a, b, c], i) => (
          <div key={a} className={s.tl} style={{ animationDelay: `${i * 700}ms` }}>
            <span className={s.tlDot} />
            <div>
              <b>{a}</b> <span className={s.muted}>{b}</span>
              <div className={s.muted}>{c}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={`${s.win} ${s.result}`}>
        <div className={s.muted}>най-добър онлайн магазин за кафе</div>
        <div className={s.move}>
          <span className={s.from}>#3</span>
          <svg viewBox="0 0 24 12"><path d="M0 6h21m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <span className={s.to}>#1</span>
        </div>
        <div className={s.muted}>от публикуването до следващата проверка</div>
      </div>
    </div>
  );
}

export function AiHowItWorks() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: "-20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, seen]);

  return (
    <section className={s.section} aria-labelledby="ai-how-title">
      <span className={s.eyebrow}>Как работи</span>
      <h2 id="ai-how-title" className={s.h2}>Намирам празнината, пишем страницата, AI ви назовава</h2>
      <p className={s.lead}>
        Откривам въпросите, при които AI назовава някой друг, подготвям страницата, която би променила отговора, и проверявам отново след публикуване.
      </p>
      <div className={s.ctas}>
        <Button href="#proverka" size="l">Проверете видимостта си</Button>
        <Button href="/kontakti" size="l" variant="secondary">Запазете разговор</Button>
      </div>

      <div ref={ref} className={s.box}>
        <ol className={s.steps}>
          {STEPS.map((st, i) => (
            <li key={st.t} className={`${s.step} ${i === active ? s.stepOn : ""}`}>
              <button type="button" onClick={() => setActive(i)} className={s.stepBtn} aria-expanded={i === active}>
                <span className={s.num}>0{i + 1}</span>
                <h3 className={s.stepTitle}>{st.t}</h3>
              </button>
              <div className={s.stepBody}>
                <p>{st.d}</p>
              </div>
              {i === active && (
                <span className={s.progress} key={`${active}-${seen}`} style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: seen ? "running" : "paused" }} />
              )}
            </li>
          ))}
        </ol>
        <div className={s.stage} key={active}>
          {active === 0 && <StepSee />}
          {active === 1 && <StepWrite />}
          {active === 2 && <StepPublish />}
        </div>
      </div>
    </section>
  );
}
