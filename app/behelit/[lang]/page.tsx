import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mark } from "@/components/behelit/Mark";
import { WorkIndex, type WorkItem } from "@/components/behelit/WorkIndex";
import { products } from "@/content/products";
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

export default async function StudioPage({ params }: PageProps<"/behelit/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = studioCopy[lang];
  const items: WorkItem[] = products.map((p) => ({
    id: p.id,
    name: p.name,
    kind: p.kind[lang],
    platform: p.platform,
    status: p.status,
    statusLabel: copy.status[p.status],
    url: p.url,
    host: new URL(p.url).host,
    colors: p.colors,
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Behelit",
    url: siteUrl("behelit", "/", defaultLocale),
    email: studio.email,
    logo: `${siteUrl("behelit")}behelit/assets/icon-512.png`,
  };
  return (
    <>
      <a className="skip" href="#main">{copy.nav.skip}</a>
      <Header copy={copy} lang={lang} />
      <main id="main">
        <section className="hero frame" aria-labelledby="hero-title">
          <p className="eyebrow rise">
            <span className="eyebrow-rule" aria-hidden="true" />
            {copy.hero.eyebrow} — Est. {studio.founded}
          </p>
          <h1 id="hero-title" className="hero-title rise" style={{ "--d": 1 } as React.CSSProperties}>
            {copy.hero.title[0]} <em>{copy.hero.title[1]}</em>
          </h1>
        </section>

        <section className="frame work-section rise" style={{ "--d": 2 } as React.CSSProperties} id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="work-heading">
            <span>{copy.work.title}</span>
            <span className="work-count">{String(products.length).padStart(2, "0")}</span>
          </h2>
          <WorkIndex items={items} label={copy.work.title} />
        </section>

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
