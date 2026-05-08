import Link from "next/link";
import { defaultLocale } from "@/lib/i18n-config";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <Link className="text-primary underline" href={`/${defaultLocale}/`}>
        Back to home
      </Link>
    </div>
  );
}
