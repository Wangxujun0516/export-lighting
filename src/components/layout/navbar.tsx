"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/lib/i18n-config";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { ThemeToggle } from "@/components/theme-provider";

const navKeys = ["home", "products", "about", "contact", "blog"] as const;

export function Navbar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const base = `/${locale}`;

  const items = navKeys.map((key) => ({
    key,
    href: key === "home" ? `${base}/` : `${base}/${key}/`,
    label: dict.nav[key],
  }));

  const isActive = (href: string) =>
    href === `${base}/`
      ? pathname === `${base}` || pathname === `${base}/`
      : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={`${base}/`} className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden />
          </span>
          <span className="hidden sm:inline">{dict.meta.siteName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                isActive(item.href) && "bg-accent text-accent-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher current={locale} className="hidden sm:flex" />
          <ThemeToggle className="relative" />
          <Button asChild variant="quote" size="sm" className="hidden md:inline-flex">
            <Link href={`${base}/contact/`}>{dict.cta.wholesale}</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>{dict.meta.siteName}</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-2">
                {items.map((item) => (
                  <Button key={item.key} asChild variant="ghost" className="justify-start">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
                <LocaleSwitcher current={locale} className="mt-4 w-full justify-between" />
                <Button asChild variant="quote" className="mt-2 w-full">
                  <Link href={`${base}/contact/`}>{dict.cta.wholesale}</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="border-t bg-primary/5 py-2 md:hidden">
        <div className="mx-auto flex max-w-7xl justify-center px-4">
          <Button asChild variant="quote" size="sm" className="w-full max-w-md">
            <Link href={`${base}/contact/`}>{dict.cta.quote}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
