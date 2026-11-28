import { lang } from "next/root-params";
import { studioCopy } from "@/content/studio";
import { defaultLocale, isLocale, localePath } from "@/lib/sites";

export default async function StudioNotFound() {
  const current = await lang();
  const locale = isLocale(current) ? current : defaultLocale;
  const copy = studioCopy[locale].notFound;
  return (
    <main className="frame not-found">
      <p className="eyebrow">
        <span className="eyebrow-rule" aria-hidden="true" />
        Behelit · 404
      </p>
      <h1>{copy.title}</h1>
      <p>{copy.body}</p>
      <a href={localePath("/", locale)}>{copy.back} →</a>
    </main>
  );
}
