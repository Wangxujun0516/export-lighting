"use client";

import { defaultLocale } from "@/lib/i18n-config";
import { useEffect } from "react";

export default function RootRedirectPage() {
  useEffect(() => {
    const path = window.location.pathname;
    if (path === "/" || path === "") {
      window.location.replace(`/${defaultLocale}/`);
    }
  }, []);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8">
      <p className="text-muted-foreground">Loading ExportLighting…</p>
      <a className="text-primary underline" href={`/${defaultLocale}/`}>
        Continue to {defaultLocale.toUpperCase()} site
      </a>
    </div>
  );
}
