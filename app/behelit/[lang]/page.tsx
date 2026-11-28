import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Mark } from "@/components/behelit/Mark";
import { products, type Product } from "@/content/products";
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

type Accent = CSSProperties & Record<"--p-ground" | "--p-ink" | "--p-accent", string>;
const accent = (p: Product): Accent => ({
  "--p-ground": p.colors.ground,
  "--p-ink": p.colors.ink,
  "--p-accent": p.colors.accent,
});

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

function Status({ product, copy, lang }: { product: Product; copy: StudioCopy; lang: Locale }) {
  return (
    <span className="status" data-status={product.status}>
      <span className="status-dot" aria-hidden="true" />
      {copy.status[product.status]}
      {product.statusNote ? <span className="status-note">{product.statusNote[lang]}</span> : null}
    </span>
  );
}

function AppIcon({ product, size }: { product: Product; size: number }) {
  return (
    <Image
      className="app-icon"
      src={`/behelit/assets/apps/${product.id}.webp`}
      alt=""
      width={size}
      height={size}
    />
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
          <a href="#approach">{copy.nav.approach}</a>
          <a href="#contact">{copy.nav.contact}</a>
          <span className="nav-sep" aria-hidden="true" />
          <span className="lang" role="group" aria-label={copy.nav.language}>
            {locales.map((l) => (
              <a
                key={l}
                href={localePath("/", l)}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? "true" : undefined}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </span>
        </nav>
      </div>
    </header>
  );
}

function Hero({ copy }: { copy: StudioCopy }) {
  return (
    <section className="hero frame" aria-labelledby="hero-title">
      <p className="eyebrow rise" style={{ "--d": 0 } as CSSProperties}>
        <span className="eyebrow-rule" aria-hidden="true" />
        {copy.hero.eyebrow} — Est. {studio.founded}
      </p>
      <h1 id="hero-title" className="hero-title">
        <span className="rise" style={{ "--d": 1 } as CSSProperties}>{copy.hero.title[0]}</span>
        <em className="rise" style={{ "--d": 2 } as CSSProperties}>{copy.hero.title[1]}</em>
      </h1>
      <div className="hero-foot rise" style={{ "--d": 3 } as CSSProperties}>
        <p className="lede">{copy.hero.lede}</p>
        <dl className="stats">
          {copy.hero.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, id, lede }: { eyebrow: string; title: string; id: string; lede?: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">
        <span className="eyebrow-rule" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </div>
  );
}

function Selected({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  const featured = products.filter((p) => p.featured);
  return (
    <section className="frame section" id="work" aria-labelledby="selected-title">
      <SectionHead eyebrow={copy.selected.eyebrow} title={copy.selected.title} id="selected-title" />
      <ul className="features">
        {featured.map((p) => (
          <li key={p.id}>
            <a className="feature" href={p.url} style={accent(p)}>
              <span className="feature-top">
                <span className="feature-no">{pad(products.indexOf(p) + 1)}</span>
                <Status product={p} copy={copy} lang={lang} />
              </span>
              <AppIcon product={p} size={96} />
              <span className="feature-body">
                <span className="feature-name">{p.name}</span>
                <span className="feature-kind">{p.kind[lang]}</span>
                <span className="feature-summary">{p.summary[lang]}</span>
              </span>
              <span className="feature-foot">
                <span>{p.platform}</span>
                <span className="feature-cta">
                  {copy.selected.visit} <Arrow />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Index({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  return (
    <section className="frame section" aria-labelledby="index-title">
      <SectionHead eyebrow={copy.index.eyebrow} title={copy.index.title} id="index-title" />
      <div className="ledger">
        <div className="ledger-row ledger-head" aria-hidden="true">
          <span>{copy.index.columns.no}</span>
          <span>{copy.index.columns.product}</span>
          <span className="col-platform">{copy.index.columns.platform}</span>
          <span className="col-status">{copy.index.columns.status}</span>
        </div>
        <ol className="ledger-list">
        {products.map((p, i) => (
          <li key={p.id}>
          <a className="ledger-row" href={p.url} style={accent(p)}>
            <span className="col-no">{pad(i + 1)}</span>
            <span className="col-product">
              <AppIcon product={p} size={44} />
              <span className="col-product-text">
                <span className="ledger-name">{p.name}</span>
                <span className="ledger-kind">{p.kind[lang]}</span>
              </span>
            </span>
            <span className="col-platform">{p.platform}</span>
            <span className="col-status">
              <Status product={p} copy={copy} lang={lang} />
              <Arrow />
            </span>
          </a>
          </li>
        ))}
        </ol>
      </div>
    </section>
  );
}

function Shelved({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  const shelved = products.filter((p) => p.status === "shelved");
  return (
    <section className="frame section" aria-labelledby="shelved-title">
      <SectionHead eyebrow={copy.shelved.eyebrow} title={copy.shelved.title} id="shelved-title" lede={copy.shelved.lede} />
      <ul className="shelved">
        {shelved.map((p) => (
          <li key={p.id} style={accent(p)}>
            <a className="shelf" href={p.url}>
              <span className="shelf-head">
                <AppIcon product={p} size={56} />
                <span>
                  <span className="shelf-name">{p.name}</span>
                  <span className="shelf-kind">{p.kind[lang]}</span>
                </span>
                <Arrow />
              </span>
              <span className="shelf-body">{p.summary[lang]}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Approach({ copy }: { copy: StudioCopy }) {
  return (
    <section className="frame section" id="approach" aria-labelledby="approach-title">
      <SectionHead eyebrow={copy.approach.eyebrow} title={copy.approach.title} id="approach-title" />
      <ol className="principles">
        {copy.approach.principles.map((p, i) => (
          <li key={p.name} className="principle">
            <span className="principle-no">{pad(i + 1)}</span>
            <h3>{p.name}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Contact({ copy }: { copy: StudioCopy }) {
  return (
    <section className="frame section contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">
        <span className="eyebrow-rule" aria-hidden="true" />
        {copy.contact.eyebrow}
      </p>
      <h2 id="contact-title" className="contact-title">{copy.contact.title}</h2>
      <a className="contact-mail" href={`mailto:${studio.email}`}>
        {studio.email}
        <Arrow />
      </a>
      <p className="contact-note">{copy.contact.note}</p>
    </section>
  );
}

function Footer({ copy, lang }: { copy: StudioCopy; lang: Locale }) {
  return (
    <footer className="site-footer">
      <div className="frame footer-row">
        <span className="footer-brand">
          <Mark size={18} />© {studio.founded} Behelit. {copy.footer.rights}
        </span>
        <span>{copy.footer.line}</span>
        <span className="lang" role="group" aria-label={copy.nav.language}>
          {locales.map((l) => (
            <a key={l} href={localePath("/", l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
              {l.toUpperCase()}
            </a>
          ))}
        </span>
      </div>
    </footer>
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
  return (
    <>
      <a className="skip" href="#main">{copy.nav.skip}</a>
      <Header copy={copy} lang={lang} />
      <main id="main">
        <Hero copy={copy} />
        <Selected copy={copy} lang={lang} />
        <Index copy={copy} lang={lang} />
        <Shelved copy={copy} lang={lang} />
        <Approach copy={copy} />
        <Contact copy={copy} />
      </main>
      <Footer copy={copy} lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
