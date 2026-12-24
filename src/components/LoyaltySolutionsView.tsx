import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, Check, ChevronRight, Gift,
  Layers3, Megaphone, ScanLine, Store, UsersRound, Workflow,
} from "lucide-react";
import {
  getLoyaltyGroup, LOYALTY_GROUPS, LOYALTY_PAGES, loyaltyHref,
  type LoyaltyGroup, type LoyaltyPage,
} from "@/data/loyaltySolutions";

const GROUP_ICONS = {
  "consumer-promotions": Megaphone,
  "store-activations": Store,
  "rewards-incentives": Gift,
  "loyalty-solutions": UsersRound,
};

function Breadcrumb({ group, page }: { group?: LoyaltyGroup; page?: string }) {
  const g = group ? getLoyaltyGroup(group) : undefined;
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-fg/65 sm:text-sm">
      <Link href="/" className="hover:text-fg">Home</Link>
      <ChevronRight className="h-3.5 w-3.5" />
      {g ? <Link href="/loyalty" className="hover:text-fg">Loyalty &amp; Promotions</Link> : <span>Loyalty &amp; Promotions</span>}
      {g && <><ChevronRight className="h-3.5 w-3.5" />{page ? <Link href={loyaltyHref(g.id)} className="hover:text-fg">{g.name}</Link> : <span>{g.name}</span>}</>}
      {page && <><ChevronRight className="h-3.5 w-3.5" /><span className="text-fg">{page}</span></>}
    </nav>
  );
}

function JourneyPreview({ page }: { page: LoyaltyPage }) {
  const group = getLoyaltyGroup(page.group)!;
  const Icon = GROUP_ICONS[group.id];
  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] border border-line/15 bg-raise p-5 shadow-card sm:p-8" style={{ backgroundImage: `radial-gradient(ellipse at 85% 5%, ${group.color}33, transparent 58%)` }}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full border border-line/10">
        <div className="absolute inset-5 rounded-full border border-line/10" />
        <div className="absolute inset-10 rounded-full border border-line/10" />
        <div className="absolute inset-16 rounded-full border border-line/10" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full border border-line/15 bg-base/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-fg/70">Journey preview</span>
        <Icon className="h-6 w-6" style={{ color: group.color }} />
      </div>
      <h2 className="mt-9 font-display text-2xl font-bold text-fg sm:text-3xl">{page.preview.title}</h2>
      <p className="mt-1 text-sm text-fg/60">Illustrative campaign flow</p>
      <div className="mt-6 space-y-3">
        {[{ icon: ScanLine, label: page.preview.event }, { icon: BadgeCheck, label: page.preview.result }].map(({ icon: StepIcon, label }, i) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-line/10 bg-base/75 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ color: group.color, backgroundColor: group.color + "20" }}><StepIcon className="h-5 w-5" /></span>
            <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-widest text-fg/55">{i ? "Outcome" : "Activity"}</p><p className="text-sm font-semibold text-fg">{label}</p></div>
            <Check className="ml-auto h-4 w-4 shrink-0 text-jade" />
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 text-xs text-fg/60"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: group.color }} /> Budgetree solution preview</div>
    </div>
  );
}

export function LoyaltyDetail({ page }: { page: LoyaltyPage }) {
  const group = getLoyaltyGroup(page.group)!;
  const related = LOYALTY_PAGES.filter((p) => p.group === page.group && p.slug !== page.slug);
  const icons = [Layers3, Workflow, BarChart3, BadgeCheck];
  return (
    <main className="overflow-x-clip">
      <section className="relative pb-14 pt-32 sm:pt-36">
        <div className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[620px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_10%,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumb group={group.id} page={page.name} />
          <div className="mt-9 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="inline-flex rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-widest" style={{ color: group.color, borderColor: group.color + "55", background: group.color + "12" }}>{page.name}</p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-fg sm:text-6xl">{page.headline}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-fg/70 sm:text-lg">{page.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={"/demo?product=" + encodeURIComponent(page.name)} className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 text-sm font-bold text-coal">Book a demo <ArrowUpRight className="h-4 w-4" /></Link>
                <a href="#how-it-works" className="rounded-full border border-line/20 px-6 py-3 text-sm font-semibold text-fg hover:border-line/40">How it works</a>
              </div>
            </div>
            <JourneyPreview page={page} />
          </div>
        </div>
      </section>
      <section className="border-y border-line/10 bg-raise/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-fg/60">Capabilities</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-fg sm:text-4xl">What you can manage</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {page.capabilities.map((item, i) => {
              const Icon = icons[i];
              return <article key={item.title} className="rounded-3xl border border-line/10 bg-base p-6 sm:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ color: group.color, background: group.color + "18" }}><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-display text-xl font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/70">{item.description}</p>
              </article>;
            })}
          </div>
        </div>
      </section>
      <section className="border-y border-line/10 bg-raise/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-fg/60">Why this matters</p>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-fg/80">{page.why}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {page.benefits.map((benefit, i) => (
              <article key={benefit.title} className="rounded-2xl border border-line/10 bg-base p-5">
                <span className="grid h-8 w-8 place-items-center rounded-full" style={{ color: group.color, background: group.color + "18" }}>
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <h2 className="mt-4 font-semibold text-fg">{benefit.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-fg/70">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-24 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-fg/60">Process</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-fg sm:text-4xl">How the journey works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {page.journey.map((step, i) => <li key={step} className="rounded-2xl border border-line/10 p-5">
              <span className="font-display text-sm font-bold" style={{ color: group.color }}>0{i + 1}</span>
              <p className="mt-3 font-semibold text-fg">{step}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <section className="border-t border-line/10 bg-raise/40 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-fg">Explore {group.name}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link href={loyaltyHref(group.id)} className="flex items-center justify-between rounded-2xl border border-line/15 p-4 text-sm font-semibold text-fg hover:border-line/40">{group.name} overview <ArrowRight className="h-4 w-4" /></Link>
            {related.map((p) => <Link key={p.slug} href={loyaltyHref(p.slug)} className="flex items-center justify-between gap-3 rounded-2xl border border-line/15 p-4 text-sm font-semibold text-fg hover:border-line/40">{p.name} <ArrowRight className="h-4 w-4 shrink-0" /></Link>)}
          </div>
          <Link href="/loyalty" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-fg hover:underline">All loyalty solutions <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}

export function LoyaltyIndex({ group }: { group?: LoyaltyGroup }) {
  const active = group ? getLoyaltyGroup(group) : undefined;
  const groups = active ? [active] : LOYALTY_GROUPS;
  return (
    <main className="overflow-x-clip pb-16 pt-32 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumb group={group} />
        <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-line/10 bg-raise px-6 py-10 sm:px-10 sm:py-14" style={{ backgroundImage: `radial-gradient(ellipse at 85% 0%, ${active?.color ?? "#8b5cf6"}30, transparent 60%)` }}>
          <p className="text-xs font-bold uppercase tracking-widest text-fg/65">Budgetree solutions</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-fg sm:text-6xl">{active?.name ?? "Loyalty, promotions & rewards"}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg/70 sm:text-lg">{active?.description ?? "Explore campaign and loyalty tools for consumer promotions, store engagement, rewards and channel partners."}</p>
        </div>
        {groups.map((g) => {
          const Icon = GROUP_ICONS[g.id];
          return <section key={g.id} className="mt-12">
            {!active && <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3"><Icon className="h-6 w-6" style={{ color: g.color }} /><h2 className="font-display text-2xl font-bold text-fg">{g.name}</h2></div>
              <Link href={loyaltyHref(g.id)} className="inline-flex items-center gap-1 text-sm font-semibold text-fg hover:underline">View overview <ArrowRight className="h-4 w-4" /></Link>
            </div>}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {LOYALTY_PAGES.filter((p) => p.group === g.id).map((p) => <Link key={p.slug} href={loyaltyHref(p.slug)} className="group rounded-3xl border border-line/10 bg-raise/50 p-6 transition hover:border-line/35 hover:bg-raise">
                <div className="flex items-center justify-between"><Icon className="h-5 w-5" style={{ color: g.color }} /><ArrowUpRight className="h-4 w-4 text-fg/60 transition group-hover:text-fg" /></div>
                <h3 className="mt-5 font-display text-lg font-semibold text-fg">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/65">{p.description}</p>
              </Link>)}
            </div>
          </section>;
        })}
        {active && <Link href="/loyalty" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-fg hover:underline">All loyalty solutions <ArrowRight className="h-4 w-4" /></Link>}
      </div>
    </main>
  );
}
