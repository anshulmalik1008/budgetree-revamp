import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ChevronRight, Globe2, Mail } from "lucide-react";
import { ALL_RELEASES, PRESS_EMAIL, getRelease } from "@/data/news";
import BODY from "@/data/newsBody.json";
import { CtaBand } from "@/components/PageBits";
import { Reveal } from "@/components/ui";

/* Full press releases, kept at their original budgetree.in URLs. */
const BODIES = BODY as Record<string, string[]>;

export function generateStaticParams() {
  return ALL_RELEASES.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getRelease(params.slug);
  if (!r) return {};
  return {
    title: `${r.title} - Press Release`,
    description: r.summary,
    alternates: { canonical: `/news-page/${r.slug}` },
    openGraph: { type: "article", title: r.title, description: r.summary, url: `/news-page/${r.slug}`, images: [r.image] },
  };
}

export default function ReleasePage({ params }: { params: { slug: string } }) {
  const r = getRelease(params.slug);
  if (!r) notFound();
  const blocks = BODIES[r.slug] ?? [];
  const more = ALL_RELEASES.filter((x) => x.slug !== r.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: r.title,
    description: r.summary,
    image: [`https://budgetree.in${r.image}`],
    datePublished: new Date(r.date).toISOString(),
    publisher: { "@type": "Organization", name: "Budgetree Technology Pvt. Ltd.", url: "https://budgetree.in" },
  };

  const out: JSX.Element[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) {
      out.push(
        <ul key={`ul${out.length}`} className="space-y-2.5">
          {list.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-electric to-cyan" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      );
      list = [];
    }
  };
  blocks.forEach((b, i) => {
    const [t, ...rest] = b.split("|");
    const text = rest.join("|");
    if (t === "LI") return void list.push(text);
    flush();
    out.push(
      t === "H2" ? (
        <h2 key={i} className="pt-4 font-display text-2xl font-bold tracking-tight text-fg">
          {text}
        </h2>
      ) : (
        <p key={i}>{text}</p>
      )
    );
  });
  flush();

  return (
    <main className="overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="relative pb-20 pt-36 sm:pt-40">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[480px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="flex items-center gap-1.5 text-sm text-fg/50">
            <a href="/" className="hover:text-fg">Home</a>
            <ChevronRight className="h-3.5 w-3.5" />
            <a href="/news-page" className="hover:text-fg">Newsroom</a>
          </nav>
          <Reveal>
            <span className="bt-pill mt-8">
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> {r.tag}
            </span>
            <h1 className="mt-5 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-fg sm:text-[2.8rem]">{r.title}</h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-fg/50">
              <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> {r.date}</span>
              <span className="flex items-center gap-1.5"><Globe2 className="h-4 w-4" /> {r.place}</span>
              <span>Budgetree Technology Pvt. Ltd.</span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <figure className="mx-auto mt-10 max-w-4xl px-4 sm:px-6">
            <img src={r.image} alt={r.title} className="aspect-[16/8] w-full rounded-[1.5rem] object-cover" />
          </figure>
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl space-y-6 px-4 text-base leading-[1.9] text-fg/80 sm:px-6 sm:text-[17px]">
          <p className="border-l-[3px] border-electric pl-5 text-lg text-fg/75">{r.summary}</p>
          {out}
          <div className="mt-10 flex flex-col gap-4 rounded-[1.5rem] border border-line/10 bg-raise p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">Media contact</p>
              <p className="mt-1 text-sm text-fg/65">Budgetree Technology Pvt. Ltd. · Greater Noida, India</p>
            </div>
            <a href={`mailto:${PRESS_EMAIL}`} className="inline-flex items-center gap-2 rounded-full border border-line/20 px-5 py-2.5 text-sm font-semibold text-fg hover:border-line/40">
              <Mail className="h-4 w-4" /> {PRESS_EMAIL}
            </a>
          </div>
        </div>
      </article>

      <section className="border-t border-line/10 bg-raise/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">More press releases</h2>
            <a href="/news-page" className="inline-flex items-center gap-1.5 text-sm font-bold text-fg/70 hover:text-fg">
              <ArrowLeft className="h-4 w-4" /> Newsroom
            </a>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((m) => (
              <a key={m.slug} href={`/news-page/${m.slug}`} className="group overflow-hidden rounded-3xl border border-line/10 bg-base transition hover:-translate-y-1 hover:border-line/25">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={m.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-electric">{m.tag}</p>
                  <p className="mt-1.5 font-display font-bold leading-snug text-fg">{m.title}</p>
                  <p className="mt-2 text-xs text-fg/45">{m.date}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
