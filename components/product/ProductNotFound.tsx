import { lang } from "next/root-params";
import { shellCopy } from "@/content/sites/shell";
import { defaultLocale, isLocale, localePath } from "@/lib/sites";

export async function ProductNotFound({ name }: { name: string }) {
  const current = await lang();
  const locale = isLocale(current) ? current : defaultLocale;
  const copy = shellCopy[locale].notFound;
  return (
    <main className="ps-frame ps-not-found">
      <p className="ps-eyebrow">{name} · 404</p>
      <h1>{copy.title}</h1>
      <p>{copy.body}</p>
      <a href={localePath("/", locale)}>{copy.back} →</a>
    </main>
  );
}
