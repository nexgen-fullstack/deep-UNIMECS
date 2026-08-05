import FabricRipple from "@/components/FabricRipple";
import StitchedReveal from "@/components/StitchedReveal";
import { courseSchema, faqSchema } from "@/lib/schema";

const courses = [
  {
    name: "Базовий крій та конструювання",
    level: "Beginner",
    weeks: 8,
    priceUAH: 6200,
    slug: "base-construction",
    seats: 4,
  },
  {
    name: "Складне моделювання: драпірування",
    level: "Advanced",
    weeks: 6,
    priceUAH: 8900,
    slug: "draping-advanced",
    seats: 2,
  },
  {
    name: "Пошиття верхнього одягу",
    level: "Intermediate",
    weeks: 10,
    priceUAH: 7400,
    slug: "outerwear",
    seats: 6,
  },
] as const;

const faqs = [
  {
    question: "Чи потрібен власний швейний інструмент на перше заняття?",
    answer:
      "Ні. Студія надає машини, оверлоки та базові інструменти на весь курс — свій інструмент знадобиться лише на індивідуальну практику вдома.",
  },
  {
    question: "Чи можна поєднувати офлайн та онлайн формат?",
    answer:
      "Так, більшість курсів мають змішаний формат: лекції з побудови викрійки доступні онлайн, а практика пошиття проходить у студії.",
  },
];

export default function HomePage() {
  const faqJsonLd = faqSchema(faqs);

  return (
    <main className="bg-ink text-parchment">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden border-b border-thread/20">
        <FabricRipple
          src="/images/hero-fabric.jpg"
          alt="Draped cotton fabric on a cutting table"
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-brass">
            Studio &amp; academy · Kyiv &amp; online
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] text-parchment md:text-7xl">
            Learn to cut, drape, and construct — taught by hand, not by template.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-parchment/80">
            Small cohorts, real fabric from week one, and pattern blocks you
            keep for life. Beginner through advanced.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="rounded-full bg-brass px-6 py-3 font-body text-sm font-semibold text-ink transition hover:bg-parchment"
            >
              View course dates
            </a>
            <a
              href="#patterns"
              className="rounded-full border border-parchment/30 px-6 py-3 font-body text-sm font-semibold text-parchment transition hover:border-brass hover:text-brass"
            >
              Browse pattern library
            </a>
          </div>
        </div>
      </section>

      {/* ── Courses ──────────────────────────────────────────── */}
      <section id="courses" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Courses &amp; programs
          </h2>
          <p className="max-w-sm text-sm text-parchment/60">
            Every course includes a JSON-LD <code>Course</code> block with
            live seat counts and start dates for search visibility.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {courses.map((c) => (
            <StitchedReveal key={c.slug} className="rounded-2xl">
              <article className="flex h-full flex-col justify-between rounded-2xl bg-char p-7">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-thread">
                    {c.level} · {c.weeks} weeks
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    {c.name}
                  </h3>
                  <p className="mt-4 font-mono text-sm text-brass">
                    {c.seats} seats left
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-mono text-lg">{c.priceUAH} ₴</span>
                  <a
                    href={`/courses/${c.slug}`}
                    className="text-sm font-semibold text-brass underline-offset-4 hover:underline"
                  >
                    Details →
                  </a>
                </div>
                {/* Per-course schema — rendered server-side, one block per card */}
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                      courseSchema({
                        name: c.name,
                        description: `${c.level} sewing course, ${c.weeks} weeks, in Kyiv and online.`,
                        slug: c.slug,
                        level: c.level,
                        priceUAH: c.priceUAH,
                        startDate: "2026-09-01",
                        city: "Kyiv",
                      })
                    ),
                  }}
                />
              </article>
            </StitchedReveal>
          ))}
        </div>
      </section>

      {/* ── Pattern library teaser ───────────────────────────── */}
      <section id="patterns" className="border-t border-thread/20 bg-char/40 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Pattern library
          </h2>
          <p className="mt-4 max-w-xl text-parchment/70">
            Downloadable, size-graded patterns — filter by garment type,
            size range, and skill level. Full <code>Product</code> schema
            ships with each listing for shopping-tab visibility.
          </p>
          <div className="mt-8 flex gap-3 font-mono text-xs">
            {["XS–S", "M–L", "XL–2XL", "Custom grading"].map((f) => (
              <span
                key={f}
                className="rounded-full border border-thread/40 px-4 py-2 text-parchment/70"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
