import Link from "next/link";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/lib/i18n-config";
import { Separator } from "@/components/ui/separator";

export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const base = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-semibold">{dict.meta.siteName}</p>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {dict.footer.tagline}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border bg-background px-3 py-1 text-xs font-medium">
                Factory Direct
              </span>
              <span className="rounded-full border bg-background px-3 py-1 text-xs font-medium">
                OEM / ODM
              </span>
              <span className="rounded-full border bg-background px-3 py-1 text-xs font-medium">
                CE · RoHS · ETL runs
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">{dict.nav.products}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={`${base}/products/`} className="hover:text-foreground">
                  {dict.products.categories["desk-lamp"]}
                </Link>
              </li>
              <li>
                <Link href={`${base}/products/`} className="hover:text-foreground">
                  {dict.products.categories.ambient}
                </Link>
              </li>
              <li>
                <Link href={`${base}/contact/`} className="hover:text-foreground">
                  {dict.cta.requestQuote}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">{dict.nav.about}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={`${base}/about/`} className="hover:text-foreground">
                  {dict.about.title}
                </Link>
              </li>
              <li>
                <Link href={`${base}/blog/`} className="hover:text-foreground">
                  {dict.nav.blog}
                </Link>
              </li>
              <li>
                <span>{dict.contact.email}: export@exportlighting.example</span>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            {dict.footer.rights.replace("{year}", String(year))}
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>{dict.footer.oem}</span>
            <span>{dict.footer.privacy}</span>
            <span>{dict.footer.terms}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
