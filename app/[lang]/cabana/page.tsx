import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getDict, type Lang } from "@/lib/content";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const d = getDict(((await params).lang as Lang));
  return { title: d.meta.cabin.title, description: d.meta.cabin.description };
}

export default async function CabinPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = ((await params).lang as Lang) as Lang;
  const d = getDict(lang);
  const c = d.cabin;

  return (
    <>
      <section className="bg-forest-dark pt-36 pb-16 text-center text-cream">
        <div className="container-x">
          <h1 className="font-serif text-5xl text-cream md:text-6xl">{c.title}</h1>
          <div className="mx-auto mt-6 max-w-4xl space-y-5 text-lg leading-relaxed text-cream/85">
            {c.intro.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-2 md:items-stretch">
            <Reveal className="md:h-full">
              <img src={asset("/images/cabin-interior-golden-hour.jpg")} alt={lang === "ro" ? "Interiorul Dasha Cabin — living, scară și șemineu suspendat" : "Inside Dasha Cabin — living area, staircase and hanging fireplace"} className="w-full rounded-2xl object-cover md:h-full" />
            </Reveal>
            <div className="flex flex-col justify-center">
              <Reveal>
                <h2 className="text-4xl">{c.detailsTitle}</h2>
                <ul className="mt-6 list-disc space-y-2 pl-5 text-ink/80">
                  {c.details.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.15} className="card mx-auto mt-10 max-w-xl text-center">
            <h2 className="text-3xl">{c.capacityTitle}</h2>
            <p className="mt-3 text-ink/80">
              {site.capacity.guests} {lang === "ro" ? "persoane" : "guests"} · {site.capacity.bedrooms} {lang === "ro" ? "dormitoare" : "bedrooms"} · {site.capacity.bathrooms} {lang === "ro" ? "băi" : "bathrooms"}
            </p>
            <p className="mt-1 text-ink/80">{c.capacityNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream-dark/60">
        <div className="container-x">
          <Reveal>
            <h2 className="text-4xl">{c.amenitiesTitle}</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.amenities.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.12} className="card">
                <h3 className="text-2xl">{g.title}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/75">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <h2 className="text-3xl">{c.rulesTitle}</h2>
            <p className="mt-4 text-ink/80">{c.rulesIntro}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80">
              {c.rules.map((r) => (
                <li key={`${r.label}-${r.text}`}>{r.label ? <strong>{r.label}</strong> : null}{r.label ? " " : ""}{r.text}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
