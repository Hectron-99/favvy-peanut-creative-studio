import { reasons } from "@/lib/site";
export function Reasons() {
  return (
    <section className="mt-24">
      <h2 className="font-display text-4xl sm:text-5xl">Why choose Favvy Peanut</h2>
      <ol className="mt-10 grid gap-x-12 sm:grid-cols-2">
        {reasons.map((r, i) => <li key={r} className="flex gap-5 border-t border-divider py-5"><span className="text-primary">{String(i + 1).padStart(2, "0")}</span><span>{r}</span></li>)}
      </ol>
    </section>
  );
}
