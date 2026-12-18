import type { Metadata } from "next";
import Link from "next/link";
import { getChapter, type Chapter } from "@/lib/curriculum";
import { learningPath } from "@/lib/learning-path";
import { getReadingMinutes } from "@/lib/reading-time";
import { PRODUCTION_URL } from "@/lib/site-url";
import { EducatorSignup } from "@/components/feedback/EducatorSignup";

const TITLE = "Для преподавателей";
const DESCRIPTION =
  "Как использовать курс «Изучаем ИИ слой за слоем» на занятиях: кому он подходит, как встроить главы в программу и как выдавать задания. Бесплатно и без аккаунтов.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/educators" },
  openGraph: { title: TITLE, description: DESCRIPTION, images: ["/og/site.png"] },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og/site.png"],
  },
};

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`;
  const hours = Math.round(minutes / 30) / 2;
  return `около ${hours} ч`;
}

export default function EducatorsPage() {
  const parts = learningPath.map((part) => {
    const chapters = part.slugs
      .map((slug) => getChapter(slug))
      .filter((c): c is Chapter => !!c?.ready);
    const minutes = chapters.reduce((sum, c) => sum + getReadingMinutes(c.slug), 0);
    return { part, chapters, minutes };
  });
  const chapterCount = parts.reduce((sum, p) => sum + p.chapters.length, 0);
  const totalMinutes = parts.reduce((sum, p) => sum + p.minutes, 0);

  return (
    <main className="mx-auto max-w-3xl px-6 pb-24">
      <div className="py-12 sm:py-14">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">Для преподавателей</h1>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
          <p>
            Курс «Изучаем ИИ слой за слоем» объясняет, как работает современный
            ИИ, начиная с самых базовых принципов. Он написан для
            любознательных читателей примерно от 12 лет и до взрослых, а из
            подготовки предполагает только знание арифметики.
          </p>
          <p>
            Он полностью бесплатный, без рекламы и аккаунтов. Ученикам не нужно
            регистрироваться или передавать личные данные. На сайте используется
            стандартная аналитика (Google Analytics) для подсчёта посещений и
            понимания того, какие главы работают лучше всего.
          </p>
        </div>
        <a
          href="#tell-me"
          className="mt-6 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark"
        >
          Используете курс на занятиях? Расскажите мне
        </a>
      </div>

      <section aria-labelledby="course" className="scroll-mt-20">
        <h2 id="course" className="text-2xl font-bold text-foreground">
          Как встроить в учебный курс
        </h2>
        <p className="mt-2 leading-relaxed text-muted">
          Каждая глава опирается на предыдущие, поэтому ученикам лучше проходить
          их по порядку. Все {chapterCount} глав разбиты на {parts.length} частей,
          которые образуют естественные учебные модули. Если отводить по одной
          главе на занятие или домашнее задание, получится {chapterCount} занятий —
          около 6–8 недель при двух занятиях в неделю — и всего{" "}
          {formatMinutes(totalMinutes)} учебного времени. Ниже приведены оценки
          для одного ученика на чтение и эксперименты с виджетами.
        </p>
        <ol className="mt-6 space-y-6">
          {parts.map(({ part, chapters, minutes }, i) => (
            <li key={part.title} className="rounded-xl border border-border bg-white p-5">
              <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: part.accent }} />
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold text-foreground">
                  <span style={{ color: part.ink }}>Часть {i + 1}:</span> {part.title}
                </h3>
                <span className="text-sm text-muted">{formatMinutes(minutes)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{part.promise}</p>
              <ul className="mt-4 divide-y divide-border">
                {chapters.map((c) => (
                  <li key={c.slug} className="flex items-baseline justify-between gap-4 py-2">
                    <span className="min-w-0">
                      <span className="mr-2 font-mono text-xs text-muted">{c.id}</span>
                      <Link href={`/${c.slug}`} className="font-medium text-foreground hover:text-accent-dark">
                        {c.title}
                      </Link>
                      <span className="block text-sm text-muted sm:inline sm:before:content-['_—_']">
                        {c.subtitle}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm text-muted">
                      {getReadingMinutes(c.slug)} мин
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          <Link href="/introduction" className="text-accent hover:text-accent-dark">Введение</Link>{" "}
          читается за пару минут и рассказывает, зачем я написал этот курс; его можно пропустить.
        </p>
      </section>

      <section aria-labelledby="tips" className="mt-14">
        <h2 id="tips" className="text-2xl font-bold text-foreground">Советы по преподаванию</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
          <li>
            <strong className="text-foreground">Сначала пройдите каждую главу сами.</strong>{" "}
            Так вы сразу увидите, где у учеников могут возникнуть сложности и
            сколько времени занимают виджеты — те, кто любит экспериментировать,
            проводят в них больше времени, чем указано в оценке.
          </li>
          <li>
            <strong className="text-foreground">Посадите учеников парами за одно устройство.</strong>{" "}
            Виджеты — это песочницы, а не просто демонстрации: обсуждение того,
            что происходит при изменении параметров, даёт большую часть понимания.
          </li>
          <li>
            <strong className="text-foreground">Используйте тест в конце главы для проверки.</strong>{" "}
            Каждая глава завершается коротким тестом по ключевым идеям — он отлично
            подходит для быстрой проверки в конце урока или как домашнее задание.
          </li>
          <li>
            <strong className="text-foreground">Дайте дополнительное задание тем, кто программирует.</strong>{" "}
            В каждой главе есть ссылка на блокнот Python в Google Colab, где те же
            идеи реализованы на настоящем коде PyTorch.
          </li>
        </ul>
      </section>

      <section aria-labelledby="assign" className="mt-14">
        <h2 id="assign" className="text-2xl font-bold text-foreground">Как выдавать задания</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-muted">
          <li>
            У каждой главы есть постоянная ссылка, например{" "}
            <a href={`${PRODUCTION_URL}/attention`} className="break-all text-accent hover:text-accent-dark">
              {PRODUCTION_URL.replace(/^https:\/\//, "")}/attention
            </a>
            , которую можно вставить в Google Класс, Canvas или любую другую
            учебную платформу.
          </li>
          <li>
            Регистрация не требуется, поэтому ученики могут переходить сразу по ссылке.
          </li>
          <li>
            Ответы на тесты сохраняются локально в браузере ученика. Они остаются
            при возвращении на том же устройстве, но не переносятся на другое
            устройство, и у меня нет к ним доступа.
          </li>
        </ul>
      </section>

      <section id="tell-me" aria-labelledby="tell-me-heading" className="mt-14 scroll-mt-20 rounded-xl border border-accent/30 bg-accent/5 p-5 sm:p-6">
        <h2 id="tell-me-heading" className="text-2xl font-bold text-foreground">
          Используете курс на занятиях? Расскажите мне
        </h2>
        <p className="mt-2 mb-5 leading-relaxed text-muted">
          Мне очень помогает понимание того, кто преподаёт по этому курсу — это
          влияет на то, что я буду писать дальше. Заполнение займёт всего минуту.
        </p>
        <EducatorSignup />
      </section>

      <section aria-labelledby="contact" className="mt-14">
        <h2 id="contact" className="text-2xl font-bold text-foreground">Остались вопросы?</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Если вам нужна помощь с интеграцией курса в вашу программу или есть
          другие вопросы, напишите мне на{" "}
          <a href="mailto:rob.ennals@gmail.com" className="text-accent hover:text-accent-dark">
            rob.ennals@gmail.com
          </a>
          . Обычно я отвечаю.
        </p>
      </section>
    </main>
  );
}
