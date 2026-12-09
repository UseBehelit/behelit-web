import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HeroMark } from "@/components/behelit/HeroMark";
import { Mark } from "@/components/behelit/Mark";
import { WorkRail } from "@/components/behelit/WorkRail";
import { product, products, type Product } from "@/content/products";
import { studio, studioCopy, type StudioCopy } from "@/content/studio";
import { defaultLocale, isLocale, localePath, locales, siteUrl, type Locale } from "@/lib/sites";

export async function generateMetadata({ params }: PageProps<"/behelit/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { meta } = studioCopy[lang];
  const url = siteUrl("behelit", "/", lang);
  const image = { url: `${siteUrl("behelit")}behelit/assets/og/${lang}`, width: 1200, height: 630, alt: meta.ogTitle };
  return {
    title: { absolute: meta.title },
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, siteUrl("behelit", "/", l)])), "x-default": siteUrl("behelit") },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Behelit",
      title: meta.title,
      description: meta.description,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [image] },
  };
}

function LangSwitch({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  return (
    <span className="lang" role="group" aria-label={copy.nav.language}>
      {locales.map((l) => (
        <a key={l} href={localePath("/", l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
}

function Header({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  return (
    <header className="site-header">
      <div className="frame header-row">
        <a className="wordmark" href={localePath("/", lang)} aria-label="Behelit">
          <Mark size={22} />
          <span>Behelit</span>
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#work">{copy.nav.work}</a>
          <a href="#contact">{copy.nav.contact}</a>
          <span className="nav-sep" aria-hidden="true" />
          <LangSwitch copy={copy} lang={lang} />
        </nav>
      </div>
    </header>
  );
}

type Vars = CSSProperties & Record<"--p-ground" | "--p-ink" | "--p-accent", string>;
const vars = (p: Product): Vars => ({ "--p-ground": p.colors.ground, "--p-ink": p.colors.ink, "--p-accent": p.colors.accent });
const pad = (n: number) => String(n).padStart(2, "0");
const icon = (id: string) => `/behelit/assets/apps/${id}.webp`;

/** Each poster's artwork, from the product's own screens and art. */
const posterArt: Record<Product["id"], { kind: "cover" | "phone" | "contain" | "icon"; src?: string }> = {
  oneversusone: { kind: "cover", src: "/behelit/assets/work/oneversusone-flick.webp" },
  soulen: { kind: "cover", src: "/soulen/assets/obsidian.webp" },
  evenstate: { kind: "contain", src: "/evenstate/assets/hero-brain-body.webp" },
  kindlydie: { kind: "cover", src: "/behelit/assets/work/kindlydie-run.webp" },
  nox: { kind: "phone", src: "/nox/assets/shots/sky.webp" },
  anchor: { kind: "phone", src: "/anchor/assets/shots/hold.webp" },
  bonfire: { kind: "icon" },
  tether: { kind: "cover", src: "/tether/assets/neural.webp" },
  awaittoken: { kind: "icon" },
};

function StatusChip({ p, copy }: { p: Product; copy: StudioCopy }) {
  return (
    <span className="chip" data-status={p.status}>
      <span className="chip-dot" aria-hidden="true" />
      {copy.status[p.status]}
    </span>
  );
}

function Poster({ p, i, copy, lang }: { p: Product; i: number; copy: StudioCopy; lang: Locale }) {
  const art = posterArt[p.id];
  return (
    <li className="poster" style={vars(p)}>
      <a href={p.url} draggable={false}>
        <span className={`poster-art poster-art-${art.kind}`} aria-hidden="true">
          {art.kind === "icon" ? (
            <Image src={icon(p.id)} alt="" width={256} height={256} draggable={false} />
          ) : art.kind === "phone" ? (
            <span className="poster-phone">
              <Image src={art.src!} alt="" width={720} height={1564} sizes="240px" draggable={false} />
            </span>
          ) : (
            <Image src={art.src!} alt="" fill sizes="(max-width: 700px) 80vw, 420px" draggable={false} />
          )}
        </span>
        <span className="poster-top">
          <Image className="poster-icon" src={icon(p.id)} alt="" width={44} height={44} draggable={false} />
          <StatusChip p={p} copy={copy} />
        </span>
        <span className="poster-foot">
          <span className="poster-no">{pad(i + 1)}</span>
          <span className="poster-name">{p.name}</span>
          <span className="poster-kind">
            {p.kind[lang]} · {p.platform}
          </span>
        </span>
      </a>
    </li>
  );
}

function ChapterHead({ p, line, copy }: { p: Product; line: string; copy: StudioCopy }) {
  const href = p.appStore ?? p.url;
  const label = p.appStore ? copy.cta.appStore : p.platform === "Web" ? copy.cta.play : copy.cta.visit;
  return (
    <div className="chapter-head reveal">
      <p className="chapter-no">{p.name}</p>
      <h2 className="chapter-line">{line}</h2>
      <p className="chapter-actions">
        {p.status === "live" ? (
          <a className="chapter-cta" href={href}>
            {label} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <StatusChip p={p} copy={copy} />
        )}
        <a className="chapter-site" href={p.url}>
          {new URL(p.url).host}
        </a>
      </p>
    </div>
  );
}

function Chapter({ id, layout, children, copy }: { id: Product["id"]; layout: string; children: ReactNode; copy: StudioCopy }) {
  const p = product(id);
  const line = copy.chapters[id as keyof StudioCopy["chapters"]];
  return (
    <section className={`chapter chapter-${layout}`} style={vars(p)} aria-label={p.name}>
      <div className="frame chapter-frame">
        <ChapterHead p={p} line={line} copy={copy} />
        <div className="chapter-visual">{children}</div>
      </div>
    </section>
  );
}

function Phone({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span className={`phone ${className}`}>
      <Image src={src} alt="" width={720} height={1564} sizes="(max-width: 700px) 50vw, 300px" />
    </span>
  );
}

export default async function StudioPage({ params }: PageProps<"/behelit/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = studioCopy[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Behelit",
    url: siteUrl("behelit", "/", defaultLocale),
    email: studio.email,
    logo: `${siteUrl("behelit")}behelit/assets/icon-512.png`,
  };
  const marquee = [...copy.marquee, ...copy.marquee];
  return (
    <>
      <a className="skip" href="#main">{copy.nav.skip}</a>
      <Header copy={copy} lang={lang} />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <HeroMark />
          <h1 id="hero-title" className="hero-word" aria-label="Behelit">
            {[..."Behelit"].map((c, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                {c}
              </span>
            ))}
          </h1>
          <p className="hero-sub">
            {copy.hero.eyebrow} <span aria-hidden="true">·</span> Est. {studio.founded}
          </p>
          <a className="hero-cue" href="#manifesto" aria-label={copy.nav.work}>
            <span />
          </a>
        </section>

        <section className="manifesto frame" id="manifesto" aria-label={copy.manifesto.join(" ")}>
          <p className="reveal">{copy.manifesto[0]}</p>
          <p className="reveal">
            <em>{copy.manifesto[1]}</em>
          </p>
        </section>

        <Chapter id="oneversusone" layout="bleed" copy={copy}>
          <div className="bleed-art">
            <Image src="/behelit/assets/work/oneversusone-blade.webp" alt="" fill sizes="100vw" quality={90} />
          </div>
          <div className="gallery">
            <figure className="reveal">
              <Image src="/behelit/assets/work/oneversusone-lobby.webp" alt="" width={2400} height={1350} sizes="(max-width: 800px) 100vw, 50vw" quality={90} />
            </figure>
            <figure className="reveal">
              <Image src="/behelit/assets/work/oneversusone-parry.webp" alt="" width={2400} height={1350} sizes="(max-width: 800px) 100vw, 50vw" quality={90} />
            </figure>
          </div>
        </Chapter>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="frame work-head">
            <h2 id="work-title">{copy.work.title}</h2>
            <span className="work-count">{pad(products.length)}</span>
          </div>
          <WorkRail label={copy.work.title} previous={copy.cta.previous} next={copy.cta.next} hint={copy.workHint}>
            {products.map((p, i) => (
              <Poster key={p.id} p={p} i={i} copy={copy} lang={lang} />
            ))}
          </WorkRail>
        </section>

        <Chapter id="kindlydie" layout="bleed" copy={copy}>
          <div className="bleed-art">
            <Image src="/behelit/assets/work/kindlydie-run.webp" alt="" fill sizes="100vw" />
          </div>
          <div className="gallery">
            <figure className="reveal">
              <Image src="/behelit/assets/work/kindlydie-title.webp" alt="" width={1600} height={900} sizes="(max-width: 800px) 100vw, 50vw" />
            </figure>
            <figure className="reveal">
              <Image src="/behelit/assets/work/kindlydie-cards.webp" alt="" width={1600} height={900} sizes="(max-width: 800px) 100vw, 50vw" />
            </figure>
          </div>
        </Chapter>

        <Chapter id="evenstate" layout="light" copy={copy}>
          <div className="duo">
            <figure className="reveal">
              <Image src="/evenstate/assets/brain-sculpture.webp" alt="" width={1024} height={1024} sizes="(max-width: 800px) 50vw, 30vw" />
            </figure>
            <figure className="reveal">
              <Image src="/evenstate/assets/body-sculpture.webp" alt="" width={1024} height={1024} sizes="(max-width: 800px) 50vw, 30vw" />
            </figure>
          </div>
        </Chapter>

        <Chapter id="soulen" layout="art" copy={copy}>
          <div className="art-frame reveal">
            <Image src="/soulen/assets/obsidian.webp" alt="" width={1024} height={1024} sizes="(max-width: 800px) 100vw, 50vw" />
          </div>
        </Chapter>

        <Chapter id="nox" layout="phones" copy={copy}>
          <div className="phones">
            <Phone src="/nox/assets/shots/tonight.webp" className="reveal" />
            <Phone src="/nox/assets/shots/sky.webp" className="reveal phone-lead" />
            <Phone src="/nox/assets/shots/moon.webp" className="reveal" />
          </div>
        </Chapter>

        <Chapter id="anchor" layout="phones" copy={copy}>
          <div className="phones">
            <Phone src="/anchor/assets/shots/capture.webp" className="reveal" />
            <Phone src="/anchor/assets/shots/hold.webp" className="reveal phone-lead" />
            <Phone src="/anchor/assets/shots/grounded.webp" className="reveal" />
          </div>
        </Chapter>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {marquee.map((w, i) => (
              <span key={i}>
                {w}
                <Mark size={28} />
              </span>
            ))}
          </div>
        </div>

        <section className="frame contact" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            {copy.contact.eyebrow}
          </h2>
          <a className="contact-mail" href={`mailto:${studio.email}`}>
            {studio.email}
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer className="site-footer">
        <div className="frame footer-row">
          <span className="footer-brand">
            <Mark size={18} />© {studio.founded} Behelit
          </span>
          <LangSwitch copy={copy} lang={lang} />
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
