"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n-config";
import { locales } from "@/lib/i18n-config";

function normalizeRest(pathname: string) {
  const stripped = pathname.replace(/^\/(en|zh)(?=\/|$)/, "");
  if (!stripped || stripped === "/") return "/";
  const withSlash = stripped.endsWith("/") ? stripped : `${stripped}/`;
  return withSlash.startsWith("/") ? withSlash : `/${withSlash}/`;
}

export function LocaleSwitcher({
  className,
  current,
}: {
  className?: string;
  current: Locale;
}) {
  const pathname = usePathname();
  const rest = normalizeRest(pathname);

  return (
    <div className={cn("flex items-center gap-1 rounded-md border bg-card p-0.5", className)}>
      <Globe className="ml-2 h-4 w-4 text-muted-foreground" aria-hidden />
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${rest === "/" ? "/" : rest}`}
          className={cn(
            "rounded-sm px-2 py-1 text-xs font-medium transition-colors",
            locale === current
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
