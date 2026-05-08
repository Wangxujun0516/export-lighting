import type { Dictionary } from "@/lib/get-dictionary";
import type { ProductSpecs } from "@/lib/products";

const order: Array<keyof ProductSpecs> = [
  "material",
  "power",
  "voltage",
  "cct",
  "cri",
  "lifespan",
  "lumens",
  "dimensions",
  "weight",
  "beamAngle",
  "ipRating",
  "connectivity",
  "moq",
  "warranty",
  "certificates",
];

export function SpecTable({
  dict,
  specs,
}: {
  dict: Dictionary;
  specs: ProductSpecs;
}) {
  const rows = order
    .map((key) => {
      const value = specs[key];
      if (value === undefined || value === null || value === "") return null;
      const label =
        dict.specLabels[key as keyof typeof dict.specLabels] ??
        String(key);
      const display =
        key === "certificates" && Array.isArray(value)
          ? value.join(" · ")
          : String(value);
      return { label, display };
    })
    .filter(Boolean) as { label: string; display: string }[];

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className="border-b last:border-0 odd:bg-muted/40"
            >
              <th className="w-1/3 px-4 py-3 font-medium text-muted-foreground">
                {row.label}
              </th>
              <td className="px-4 py-3 font-medium">{row.display}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
