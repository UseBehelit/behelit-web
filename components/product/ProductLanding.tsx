import type { ReactNode } from "react";
import Image from "next/image";
import { Mark } from "@/components/behelit/Mark";
import { product as productById, type Product } from "@/content/products";
import { shellCopy, type ShellCopy } from "@/content/sites/shell";
import type { SiteCopy } from "@/content/sites/types";
import { siteRoute, localePath, siteUrl, type Locale, type ProductId } from "@/lib/sites";

/*
 * The shared shape of every product site. Each site brings its own copy,
 * theme (fonts and colour tokens in its theme.css) and hero visual; the
 * structure, accessibility and footer stay identical.
 */

export type LegalDoc = "privacy" | "terms" | "account-deletion";

const legalLabel = (shell: ShellCopy, doc: LegalDoc) =>
  doc === "privacy" ? shell.legal.privacy : doc === "terms" ? shell.legal.terms : shell.legal.accountDeletion;

export function AppStoreBadge({ href, shell }: { href: string; shell: ShellCopy }) {
  return (
    <a className="ps-store" href={href}>
      <svg width="20" height="24" viewBox="0 0 17 20" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM11.6 3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z"
        />
      </svg>
      <span>
        <small>{shell.appStore.small}</small>
        {shell.appStore.big}
      </span>
    </a>
  );
}

export function Phone({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <figure className="ps-phone">
      <Image src={src} alt={alt} width={720} height={1564} sizes="(max-width: 720px) 70vw, 320px" priority={priority} />
    </figure>
  );
}

function StatusLine({ product, shell, lang }: { product: Product; shell: ShellCopy; lang: Locale }) {
  return (
    <p className="ps-status" data-status={product.status}>
      <span className="ps-status-dot" aria-hidden="true" />
      {shell.status[product.status]}
      {product.statusNote ? <span className="ps-status-note"> · {product.statusNote[lang]}</span> : null}
    </p>
  );
}

function Cta({ product, shell, lang }: { product: Product; shell: ShellCopy; lang: Locale }) {
  return (
    <div className="ps-cta">
      {product.appStore ? <AppStoreBadge href={product.appStore} shell={shell} /> : null}
      <StatusLine product={product} shell={shell} lang={lang} />
    </div>
  );
}

function LangSwitch({ id, lang, shell }: { id: ProductId; lang: Locale; shell: ShellCopy }) {
  const available = siteRoute(id).locales;
  if (available.length < 2) return null;
  return (
    <span className="ps-lang" role="group" aria-label={shell.language}>
      {available.map((l) => (
        <a key={l} href={localePath("/", l)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
}

export function ProductHeader({ id, lang }: { id: ProductId; lang: Locale }) {
  const product = productById(id);
  const shell = shellCopy[lang];
  return (
    <header className="ps-header">
      <div className="ps-frame ps-header-row">
        <a className="ps-brand" href={localePath("/", lang)}>
          <Image src={`/${id}/assets/icon-180.png`} alt="" width={32} height={32} />
          <span className="ps-brand-name">{product.name}</span>
        </a>
        <nav className="ps-header-nav" aria-label={product.name}>
          <LangSwitch id={id} lang={lang} shell={shell} />
          <a className="ps-by" href={siteUrl("behelit", "/", lang)}>
            <Mark size={16} core="currentColor" />
            <span>{shell.by}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function ProductFooter({ id, lang, legal }: { id: ProductId; lang: Locale; legal: readonly LegalDoc[] }) {
  const product = productById(id);
  const shell = shellCopy[lang];
  return (
    <footer className="ps-footer">
      <div className="ps-frame ps-footer-row">
        <a className="ps-footer-studio" href={siteUrl("behelit", "/", lang)}>
          <Mark size={18} core="var(--accent)" />
          <span>{shell.product}</span>
        </a>
        <nav className="ps-footer-links" aria-label={shell.contact}>
          {legal.map((doc) => (
            <a key={doc} href={`/${doc}`}>
              {legalLabel(shell, doc)}
            </a>
          ))}
          <a href="mailto:app@behelit.dev">{shell.contact}</a>
        </nav>
        <span className="ps-footer-copy">
          © {product.year} Behelit. {shell.rights}
        </span>
      </div>
    </footer>
  );
}

export function ProductLanding({
  id,
  lang,
  copy,
  legal,
  visual,
  featureVisual,
}: {
  id: ProductId;
  lang: Locale;
  copy: SiteCopy;
  legal: readonly LegalDoc[];
  /** The hero's right-hand side. */
  visual: ReactNode;
  /** Optional custom visual per feature, when it has no screenshot. */
  featureVisual?: (index: number) => ReactNode;
}) {
  const product = productById(id);
  const shell = shellCopy[lang];
  return (
    <>
      <a className="ps-skip" href="#main">{shell.skip}</a>
      <ProductHeader id={id} lang={lang} />
      <main id="main">
        <section className="ps-hero ps-frame" aria-labelledby="ps-hero-title">
          <div className="ps-hero-text">
            <p className="ps-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="ps-hero-title" className="ps-hero-title">{copy.hero.title}</h1>
            <p className="ps-lede">{copy.hero.lede}</p>
            <Cta product={product} shell={shell} lang={lang} />
          </div>
          <div className="ps-hero-visual">{visual}</div>
        </section>

        <ul className="ps-facts ps-frame" aria-label={copy.features.eyebrow}>
          {copy.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>

        <section className="ps-features ps-frame" aria-labelledby="ps-features-title">
          <div className="ps-section-head">
            <p className="ps-eyebrow">{copy.features.eyebrow}</p>
            <h2 id="ps-features-title">{copy.features.title}</h2>
          </div>
          <ol className="ps-feature-list">
            {copy.features.items.map((f, i) => {
              const custom = featureVisual?.(i);
              return (
                <li key={f.title} className="ps-feature" data-has-visual={f.shot || custom ? "true" : undefined}>
                  <div className="ps-feature-text">
                    <span className="ps-feature-no">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                  {f.shot ? (
                    <div className="ps-feature-visual">
                      <Phone src={`/${id}/assets/shots/${f.shot}.webp`} alt={f.shotAlt ?? ""} />
                    </div>
                  ) : custom ? (
                    <div className="ps-feature-visual">{custom}</div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>

        {copy.standing ? (
          <section className="ps-standing ps-frame" aria-labelledby="ps-standing-title">
            <p className="ps-eyebrow">{copy.standing.eyebrow}</p>
            <h2 id="ps-standing-title">{copy.standing.title}</h2>
            <div className="ps-standing-body">
              {copy.standing.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ) : null}

        <section className="ps-closing ps-frame" aria-label={product.name}>
          <p className="ps-closing-line">{copy.closing}</p>
          <Cta product={product} shell={shell} lang={lang} />
        </section>
      </main>
      <ProductFooter id={id} lang={lang} legal={legal} />
    </>
  );
}
