import { Button, Column, Grid, Heading, Row, Table, Text } from "@once-ui-system/core";
import { AiReadiness } from "@/components/seo/AiReadiness";

import { AiVisibilityHero } from "@/components/seo/AiVisibilityHero";
import { AiFeatures } from "@/components/seo/AiFeatures";
import { AiHowItWorks } from "@/components/seo/AiHowItWorks";
import { GeoBackground } from "@/components/seo/GeoBackground";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealOnView } from "@/components/seo/RevealOnView";
import { serviceMetadata } from "@/components/seo/metadata";
import { Checklist, Faq, SectionTitle, Trail } from "@/components/seo/blocks";
import { baseURL } from "@/resources";
import { getService, servicePath } from "@/resources/services";

export const metadata = serviceMetadata("llm-seo");

const s = getService("llm-seo")!;
const url = `${baseURL}${servicePath(s)}`;

const versus: [string, string, string][] = [
  ["Цел", "Позиция в списък с резултати", "Присъствие и цитиране в генериран отговор"],
  ["Как работи", "Индексира и подрежда страници", "Извлича пасажи и ги съставя в отговор"],
  ["Пример за заявка", "seo консултант българия", "Кой е добър SEO консултант за онлайн магазин и защо?"],
  ["Какво се оптимизира", "Страници, ключови думи, линкове", "Пасажи, факти, entity сигнали, достъп за ботове"],
  ["Как се измерва", "Позиции, импресии, кликове", "Споменавания, цитирания, реферален трафик"],
];

const faq = [
  ...s.faq,
  { q: "Какво е оптимизация на търсачките с AI?", a: "Има две значения. Първото е оптимизация за AI търсачки: съдържанието ви да се появява и цитира в Google AI Overviews, ChatGPT, Gemini и Perplexity. Второто е използване на AI инструменти в самата SEO работа. Тази услуга е за първото, а AI инструментите използвам за анализ, не за масово генериране на текстове." },
  { q: "Какво е генеративно SEO?", a: "Генеративно SEO е друго име за GEO: оптимизация за генеративни системи, които съставят отговор от няколко източника. Целта е вашата страница да е сред тези източници." },
  { q: "Как работи SEO за ChatGPT?", a: "ChatGPT търси в мрежата със собствения си бот OAI-SearchBot. Първо проверявам дали ботът има достъп, след това дали страниците отговарят ясно и конкретно на въпросите от вашата ниша и дали марката ви се описва еднакво навсякъде." },
  { q: "Какво е LLM SEO?", a: "LLM SEO е оптимизация на съдържанието за големи езикови модели като ChatGPT, Gemini и Claude, така че да го намират, разбират и цитират в отговорите си. На практика е част от GEO и се основава на същите принципи: достъп, ясна структура, надеждност и сигнали за автора и марката." },
  { q: "Каква е разликата между GEO, AEO и AI SEO?", a: "Термините се използват почти взаимозаменяемо. GEO е оптимизация за генеративни системи, AEO е оптимизация за отговори, а AI SEO е общото название. Целта е една: съдържанието ви да бъде част от AI отговорите." },
  { q: "Какво казва Google за AI Overviews?", a: "Google заявява, че няма допълнителни технически изисквания за AI Overviews и AI Mode и не са нужни специални оптимизации. Страницата трябва да е индексирана и да има право да се показва с откъс. Затова доброто класическо SEO е основата, а GEO добавя яснота и структура." },
  { q: "Нужна ли е специална schema за AI Overviews?", a: "Не. Google не изисква специален markup. Структурираните данни са полезни, ако съвпадат с видимото съдържание, но сами по себе си не гарантират цитиране." },
  { q: "Трябва ли да блокирам GPTBot?", a: "Решението е ваше. Блокирането на GPTBot ограничава обучението на модели, но не пречи на търсенето на ChatGPT през OAI-SearchBot. Ако искате да се появявате в отговорите, не блокирайте ботовете за търсене." },
  { q: "Как да разбера дали AI ме цитира?", a: "Тествам реални въпроси от вашата ниша в основните AI платформи, записвам кои източници са цитирани и следя реферален трафик в Analytics. За Google AI Overviews трафикът се вижда в отчета за ефективност в Search Console." },
  { q: "Колко време отнема да се видят резултати?", a: "Зависи от сайта и конкуренцията. Техническите поправки могат да имат ефект по-бързо, а авторитетът и споменаванията се градят месеци. Не обещавам срок и позиция." },
  { q: "Подходящо ли е GEO за онлайн магазини?", a: "Да, когато категориите и продуктите са структурирани ясно: сравнения, критерии за избор, въпроси и отговори и валидни продуктови данни. Основата остава добрата индексация." },
  { q: "Колко струва GEO оптимизацията?", a: "Цената зависи от състоянието на SEO основата, размера на сайта, конкуренцията, броя езици и колко съдържание подготвяте сами. Проверката за готовност към AI влиза в SEO одита (от 330 €), а продължителната работа се оферира след кратък преглед." },
];

export default function LlmSeoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: s.metaTitle, description: s.metaDescription, inLanguage: "bg-BG", breadcrumb: { "@id": `${url}#breadcrumb` }, mainEntity: { "@id": `${url}#service` } },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "GEO и LLM SEO оптимизация",
        serviceType: "Оптимизация за AI търсачки и генеративни отговори",
        description: s.metaDescription,
        url,
        areaServed: { "@type": "Country", name: "България" },
        provider: { "@type": "ProfessionalService", name: "Stanchev Digital", url: baseURL },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Начало", item: baseURL },
          { "@type": "ListItem", position: 2, name: "Уеб услуги", item: `${baseURL}/web` },
          { "@type": "ListItem", position: 3, name: s.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <Column fillWidth horizontal="center" paddingBottom="64" gap="48" s={{ paddingBottom: "40", gap: "32" }}>
      <JsonLd data={schema} />

      <Column fillWidth horizontal="center" paddingTop="8" paddingBottom="16">
        <Column maxWidth="l" fillWidth gap="16">
          <Trail items={[{ label: "Начало", href: "/" }, { label: "Уеб услуги", href: "/web" }, { label: "GEO и LLM SEO" }]} />
          <AiVisibilityHero />
        </Column>
      </Column>

      <Column fillWidth horizontal="center" gap="64" s={{ gap: "40" }}>
        <Column maxWidth="l" fillWidth gap="64" s={{ gap: "40" }}>
          <RevealOnView>
            <Column fillWidth gap="12" paddingLeft="24" style={{ borderLeft: "3px solid var(--brand-solid-medium)" }}>
              <Heading as="h2" variant="heading-strong-xl" wrap="balance">Какво е AI SEO оптимизация (GEO)?</Heading>
              <Text variant="body-default-l" onBackground="neutral-medium">
                AI SEO оптимизацията, наричана още GEO (Generative Engine Optimization), генеративна оптимизация или генеративно SEO, е оптимизация на съдържанието и марката така, че ChatGPT, Gemini, Perplexity и Google AI Overviews да го намират, разбират и цитират в генерираните си отговори. Тя не замества класическото SEO, а го надгражда: без индексирана и достъпна страница няма какво да бъде цитирано.
              </Text>
              <Text variant="body-default-s" onBackground="neutral-weak">
                Google официално заявява, че за AI Overviews и AI Mode няма допълнителни технически изисквания и не са нужни специални оптимизации. Затова отправната точка са добрите SEO основи, а GEO добавя яснота на отговорите и сигнали за автора и марката.
              </Text>
            </Column>
          </RevealOnView>

          <AiFeatures />

          <AiHowItWorks />

          <Column gap="24">
            <SectionTitle eyebrow="LLM оптимизация" title="AI оптимизация за Google, ChatGPT, Gemini и Perplexity" lead="Всяка платформа намира източници по различен начин. Google AI Overviews и AI Mode цитират само индексирани страници и не изискват специален markup." />
            <Grid fillWidth columns={3} m={{ columns: 2 }} s={{ columns: 1 }} gap="16">
              {[
                { t: "ChatGPT", d: "Търсенето в ChatGPT използва собствен бот (OAI-SearchBot) и партньорски индекси. Достъпът за бота и ясните факти са основата." },
                { t: "Gemini", d: "Стъпва на индекса на Google. Добрата позиция в Google и структурираното съдържание са най-силният сигнал." },
                { t: "Claude", d: "Търси в мрежата при нужда и цитира източници. Ценят се точни, проверими пасажи с ясен автор." },
                { t: "Perplexity", d: "Винаги показва източници. PerplexityBot трябва да има достъп, а страницата да отговаря директно на въпроса." },
                { t: "Microsoft Copilot", d: "Използва индекса на Bing. Bing Webmaster Tools и IndexNow ускоряват откриването на нови страници." },
                { t: "AI Overviews и AI Mode", d: "Цитират индексирани страници от Google. Класическото SEO е входът, а яснотата решава дали ще ви цитират." },
              ].map((c) => (
                <Column key={c.t} padding="20" gap="8" radius="l" border="neutral-alpha-weak" background="surface">
                  <Heading as="h3" variant="heading-strong-s">{c.t}</Heading>
                  <Text variant="body-default-s" onBackground="neutral-weak">{c.d}</Text>
                </Column>
              ))}
            </Grid>
          </Column>

          <Column gap="24">
            <SectionTitle eyebrow="Разлика" title="GEO срещу класическо SEO" lead="Двете работят заедно, но целите и измерването са различни." />
            <Table
              data={{
                headers: [
                  { content: "", key: "k" },
                  { content: "Класическо SEO", key: "s" },
                  { content: "GEO и LLM SEO", key: "g" },
                ],
                rows: versus.map(([k, a, b]) => [k, a, b]),
              }}
            />
          </Column>

          <Column gap="24" id="proverka">
            <SectionTitle eyebrow="Проверете се сами" title="Колко е готов сайтът ви за AI търсене" lead="Десет въпроса. Отговорете честно и вижте откъде да започнете." />
            <AiReadiness />
          </Column>

          <Column gap="24" id="ceni">
            <SectionTitle eyebrow="Обхват и цена" title="Какво включва услугата и как се формира цената" lead="Проверката за готовност към AI влиза в SEO одита от 330 €. Продължителната работа се оферира писмено." />
            <Row fillWidth gap="16" s={{ direction: "column" }} vertical="stretch">
              <Column flex={1} fillWidth padding="24" gap="12" radius="l" border="neutral-alpha-weak" background="surface">
                <Heading as="h3" variant="heading-strong-m">Включено</Heading>
                <Checklist items={s.includes.map((i) => `${i.title}: ${i.text}`)} />
              </Column>
              <Column flex={1} fillWidth padding="24" gap="12" radius="l" border="neutral-alpha-weak" background="surface">
                <Heading as="h3" variant="heading-strong-m">От какво зависи цената</Heading>
                <Checklist
                  items={[
                    "Състояние на SEO основата и индексирането.",
                    "Размер на сайта: няколко страници или хиляди.",
                    "Конкуренция в нишата.",
                    "Брой езици и пазари.",
                    "Колко съдържание подготвяте сами.",
                  ]}
                />
                <Row paddingTop="8" gap="8" wrap>
                  <Button href="/seo-uslugi/seo-odit" variant="secondary" size="s" arrowIcon>SEO одит</Button>
                  <Button href="/kontakti" size="s" arrowIcon>Запитване</Button>
                </Row>
              </Column>
            </Row>
          </Column>

          <Column gap="24">
            <SectionTitle eyebrow="Прочетете още" title="Ръководства за GEO" />
            <Grid fillWidth columns={3} m={{ columns: 1 }} gap="16">
              {[
                { href: "/blog/generative-engine-optimization-geo", title: "GEO оптимизация - пълно ръководство", text: "Как работи генеративната оптимизация." },
                { href: "/blog/google-ai-optimization-guide-kakvo-ima-znachenie-2026", title: "Насоки на Google за AI оптимизация", text: "Какво има значение според Google." },
                { href: "/blog/google-search-console-ai-performance-report-2026", title: "Search Console и AI трафик", text: "Как се вижда ефективността в AI." },
              ].map((r) => (
                <Button key={r.href} href={r.href} variant="secondary" size="l" fillWidth arrowIcon style={{ height: "auto", padding: 16, justifyContent: "flex-start", textAlign: "left" }}>
                  <Column gap="4" horizontal="start">
                    <Text variant="label-strong-m">{r.title}</Text>
                    <Text variant="body-default-xs" onBackground="neutral-weak">{r.text}</Text>
                  </Column>
                </Button>
              ))}
            </Grid>
          </Column>

          <Column gap="32" fillWidth horizontal="center" align="center">
            <SectionTitle eyebrow="Въпроси" title="Често задавани въпроси за GEO и LLM SEO" />
            <Column fillWidth maxWidth="m" style={{ textAlign: "left" }}>
              <Faq items={faq} />
            </Column>
          </Column>
        </Column>
      </Column>

      <Column fillWidth horizontal="center" paddingY="56" theme="dark" s={{ paddingY: "32" }}>
        <GeoBackground style={{ left: "50%", width: "100vw", transform: "translateX(-50%)" }} />
        <Column zIndex={1} maxWidth="m" fillWidth paddingX="24" gap="20" horizontal="center" align="center">
          <Heading as="h2" variant="display-strong-xs" wrap="balance">Нека проверим как AI вижда вашия сайт</Heading>
          <Text variant="body-default-l" onBackground="neutral-weak" wrap="balance">
            Опишете сайта и нишата си. Първоначалният разговор до 30 минути е безплатен и без ангажимент.
          </Text>
          <Row gap="12" wrap horizontal="center">
            <Button href="/kontakti" size="l" arrowIcon>Поискайте GEO преглед</Button>
            <Button href="/seo-konsultant" size="l" variant="secondary">SEO консултант</Button>
          </Row>
        </Column>
      </Column>
    </Column>
  );
}
