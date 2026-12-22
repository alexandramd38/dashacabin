import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { getDict, type Lang } from "@/lib/content";
import { asset } from "@/lib/asset";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const d = getDict(((await params).lang as Lang));
  return { title: d.meta.story.title, description: d.meta.story.description };
}

export default async function StoryPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = ((await params).lang as Lang) as Lang;
  const d = getDict(lang);
  const s = d.story;
  return (
    <>
      <section className="bg-forest-dark pt-36 pb-6 text-center text-cream">
        <div className="container-x">
          <h1 className="font-serif text-5xl text-cream md:text-6xl">{s.title}</h1>
        </div>
      </section>
      <section className="section !pt-6">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <img src={asset("/images/logo.png")} alt={lang === "ro" ? "Dasha, cățelușa albă care a dat numele cabanei" : "Dasha, the little white dog who gave the cabin its name"} className="mx-auto w-full max-w-md rounded-3xl" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="kicker">{s.kicker}</p>
            <h2 className="mt-3 text-4xl">Dasha</h2>
            {s.paragraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 48)} className={`${index === 0 ? "mt-5" : "mt-4"} text-base leading-relaxed text-ink/75`}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
