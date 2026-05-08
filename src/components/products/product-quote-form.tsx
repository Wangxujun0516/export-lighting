"use client";

import * as React from "react";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ProductQuoteForm({
  dict,
  product,
}: {
  dict: Dictionary;
  product: Product;
}) {
  const [submitted, setSubmitted] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold">{dict.product.formTitle}</h3>
        <p className="text-sm text-muted-foreground">{dict.product.formSubtitle}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="qty">{dict.product.quantity}</Label>
          <Input
            id="qty"
            name="qty"
            type="number"
            min={product.moq}
            step={100}
            defaultValue={product.moq}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="color">{dict.product.color}</Label>
          <Input
            id="color"
            name="color"
            placeholder={dict.product.colorPlaceholder}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="msg">{dict.product.message}</Label>
        <Textarea
          id="msg"
          name="msg"
          rows={4}
          defaultValue={`SKU: ${product.sku}\nDestination port / incoterms:`}
        />
      </div>
      <Button type="submit" variant="quote" size="lg" className="w-full">
        {dict.product.submit}
      </Button>
      {submitted && (
        <p className="text-sm text-primary" role="status">
          {dict.product.success}
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        {dict.contact.multiSkuHint}
      </p>
    </form>
  );
}
