import type { Dictionary } from "@/lib/get-dictionary";

export function SpecTable({
  dict,
  specs,
}: {
  dict: Dictionary;
  specs?: Record<string, string>;
}) {
  if (!specs) return null;

  const rows = Object.entries(specs).map(([key, value]) => {
    // 尝试从字典中获取翻译，如果没有则显示原始 Key
    const label = dict.specLabels[key as keyof typeof dict.specLabels] ?? key;
    return { label, display: String(value) };
  });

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
