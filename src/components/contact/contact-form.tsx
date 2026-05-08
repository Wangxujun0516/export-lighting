"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/lib/get-dictionary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const params = useSearchParams();
  const sku = params.get("sku");
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (!sku) return;
    const el = document.getElementById("products-field") as HTMLTextAreaElement | null;
    if (el && !el.value) {
      el.value = `${sku} × `;
    }
  }, [sku]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border bg-card p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">{dict.contact.form.company}</Label>
          <Input id="company" name="company" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">{dict.contact.form.name}</Label>
          <Input id="name" name="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{dict.contact.email}</Label>
          <Input id="email" name="email" type="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="region">{dict.contact.form.region}</Label>
          <Input id="region" name="region" placeholder="EU / US / UK…" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="channel">{dict.contact.form.channel}</Label>
        <Input
          id="channel"
          name="channel"
          placeholder={dict.contact.form.channelPlaceholder}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="products-field">{dict.contact.form.products}</Label>
        <Textarea
          id="products-field"
          name="products"
          rows={5}
          placeholder={dict.contact.form.productsPlaceholder}
          defaultValue={sku ? `${sku} × ` : ""}
        />
      </div>
      <Button type="submit" variant="quote" size="lg" className="w-full">
        {dict.contact.form.submit}
      </Button>
      {submitted && (
        <p className="text-sm text-primary" role="status">
          {dict.product.success}
        </p>
      )}
    </form>
  );
}
