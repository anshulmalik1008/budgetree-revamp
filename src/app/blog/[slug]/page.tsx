import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight, Clock3 } from "lucide-react";
import { POSTS, getPost } from "@/data/blog";
import BODY from "@/data/blogBody.json";
import { CtaBand } from "@/components/PageBits";
import { Reveal } from "@/components/ui";

/* Server-rendered article page: the full original article text from
   budgetree.in is rendered in the HTML (good for SEO and fast on phones). */

type Block =
  | { t: "h2" | "h3" | "quote"; text: string }
  | { t: "p"; text: string; links?: [string, string][] }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] };

const BODIES = BODY as unknown as Record<string, { words: number; blocks: Block[] }>;

const cleanTitle = (t: string) => t.replace(/\s*\|\s*Budgetree\s*$/i, "");
const anchor = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

/** paragraph text with its original inline links restored */
function Linked({ text, links }: { text: string; links?: [string, string][] }) {
  if (!links?.length) return <>{text}</>;
  const parts: Array<string | { a: string; href: string }> = [text];
  for (const [a, href] of links) {
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (typeof p !== "string") continue;
      const at = p.indexOf(a);
      if (at === -1) continue;
      parts.splice(i, 1, p.slice(0, at), { a, href }, p.slice(at + a.length));
      break;
    }
  }
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : (
          <a
            key={i}
            href={p.href}
            {...(/^https?:/.test(p.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="font-medium text-electric underline decoration-electric/30 underline-offset-4 transition hover:decoration-electric"
          >
            {p.a}
          </a>
        )
      )}
    </>
  );
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6 text-base leading-[1.9] text-fg/80 sm:text-[17px]">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2 key={i} id={anchor(b.text)} className="bt-anchor-plain pt-6 font-display text-2xl font-bold leading-tight tracking-tight text-fg sm:text-[1.85rem]">
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 font-display text-xl font-semibold leading-snug text-fg">
                {b.text}
              </h3>
            );
          case "quote":
            return (
              <blockquote key={i} className="border-l-[3px] border-electric pl-5 text-lg italic text-fg/75">
                {b.text}
              </blockquote>
            );
          case "ul":
          case "ol": {
            const List = b.t === "ul" ? "ul" : "ol";
            return (
              <List key={i} className={b.t === "ul" ? "space-y-2.5 pl-1" : "list-decimal space-y-2.5 pl-6"}>
                {b.items.map((it, k) => (
                  <li key={k} className={b.t === "ul" ? "flex gap-3" : "pl-1"}>
                    {b.t === "ul" && <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-electric to-cyan" />}
                    <span>{it}</span>
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-line/10">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <tbody>
                    {b.rows.map((r, k) => (
                      <tr key={k} className={k === 0 ? "bg-sunken/60 font-semibold text-fg" : "border-t border-line/10"}>
                        {r.map((c, j) => (
                          <td key={j} className="px-4 py-3 align-top leading-relaxed">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return (
              <p key={i}>
                <Linked text={b.text} links={b.links} />
              </p>
            );
        }
      })}
    </div>
  );
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const full = BODIES[post.slug];
  const title = cleanTitle(post.title);
  let blocks: Block[] = full?.blocks?.length ? full.blocks : post.content.flatMap((c) => [...(c.h ? [{ t: "h2" as const, text: c.h }] : []), { t: "p" as const, text: c.p }]);
  // the original article repeated its own title as the first heading; the page h1 already shows it
  const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 24);
  if (blocks[0] && blocks[0].t === "h2" && (norm(blocks[0].text) === norm(title) || norm(title).startsWith(norm(blocks[0].text)))) blocks = blocks.slice(1);
  const words = full?.words ?? 0;
  const read = words ? `${Math.max(2, Math.round(words / 220))} min read` : post.read;
  const toc = blocks.filter((b): b is { t: "h2"; text: string } => b.t === "h2");
  const related = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <main className="overflow-x-clip">
      <article className="relative pb-20 pt-36 sm:pt-40">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <nav className="flex items-center gap-1.5 text-sm text-fg/65">
              <a href="/" className="transition hover:text-fg">Home</a>
              <ChevronRight className="h-3.5 w-3.5" />
              <a href="/blog" className="transition hover:text-fg">Blog</a>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="truncate font-semibold text-fg">{post.category}</span>
            </nav>
            <Reveal>
              <span className="bt-pill mt-8">
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {post.category}
              </span>
              <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.02em] text-fg sm:text-5xl">{title}</h1>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-fg/65">
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" /> {read}
                </span>
                <span>Budgetree Editorial</span>
              </p>
              <p className="mt-7 border-l-[3px] border-electric pl-5 text-lg leading-[1.8] text-fg/75">{post.excerpt}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <figure className="mx-auto mt-12 w-full max-w-5xl overflow-hidden rounded-[1.5rem] border border-line/15 bg-sunken/25 p-3 shadow-card sm:rounded-[2rem] sm:p-4">
              <img src={post.image} alt={title} loading="eager" decoding="async" className="block h-auto w-full rounded-xl object-contain" />
            </figure>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-5xl items-start gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14">
            <aside className="rounded-2xl border border-line/10 bg-raise/80 p-5 lg:sticky bt-sticky-side">
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-electric">In this article</p>
              {toc.length > 0 ? (
                <>
                  <nav aria-label="Article sections" className="mt-4 hidden max-h-[50vh] space-y-3 overflow-y-auto pr-1 lg:block">
                    {toc.map((h) => (
                      <a key={h.text} href={`#${anchor(h.text)}`} className="block text-sm leading-snug text-fg/70 transition hover:text-fg">
                        {h.text}
                      </a>
                    ))}
                  </nav>
                  <details className="group mt-3 lg:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-fg [&::-webkit-details-marker]:hidden">
                      {toc.length} sections
                      <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
                    </summary>
                    <nav aria-label="Article sections" className="mt-3 space-y-3">
                      {toc.map((h) => (
                        <a key={h.text} href={`#${anchor(h.text)}`} className="block text-sm leading-snug text-fg/70">
                          {h.text}
                        </a>
                      ))}
                    </nav>
                  </details>
                </>
              ) : (
                <p className="mt-3 text-sm text-fg/60">{read}</p>
              )}
              <div className="mt-5 border-t border-line/10 pt-4 text-xs leading-relaxed text-fg/70">
                <span className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-electric" /> {read}
                </span>
                <a href="/blog" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-fg/80 hover:text-fg">
                  <ArrowLeft className="h-3.5 w-3.5" /> All articles
                </a>
              </div>
            </aside>

            <div className="min-w-0">
              <Body blocks={blocks} />
              <div className="mt-12 rounded-[1.5rem] border border-electric/20 bg-electric/[0.06] p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-electric">Put it to work</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-fg">Turn these ideas into a live programme.</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/65">
                  See how Budgetree runs loyalty, rewards, gifting and payouts for businesses across India.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="/demo" className="inline-flex items-center gap-2 rounded-full bg-volt px-5 py-2.5 text-sm font-bold text-coal">
                    Book a demo <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href="/solutions" className="inline-flex items-center gap-2 rounded-full border border-line/20 px-5 py-2.5 text-sm font-semibold text-fg">
                    Solutions by industry
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-line/10 bg-raise/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <Reveal>
              <h2 className="font-display text-3xl font-bold text-fg sm:text-4xl">
                Keep <span className="bt-grad-text">reading.</span>
              </h2>
            </Reveal>
            <a href="/blog" className="inline-flex items-center gap-1.5 text-sm font-bold text-fg/70 hover:text-fg">
              All articles <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.08}>
                <a href={`/blog/${r.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/10 bg-base transition duration-300 hover:-translate-y-1.5 hover:border-line/25">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-line/10 bg-sunken/30 p-3">
                    <img src={r.image} alt={cleanTitle(r.title)} loading="lazy" className="h-full w-full rounded-xl object-contain transition-transform duration-700 group-hover:scale-[1.025]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-electric">{r.category}</span>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-fg">{cleanTitle(r.title)}</h3>
                    <p className="mt-auto pt-4 text-xs font-semibold text-fg/65">{r.date}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
