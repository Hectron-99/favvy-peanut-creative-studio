import { createFileRoute } from "@tanstack/react-router";
import { Photo } from "@/components/site/Photo";
import { pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "A gallery of Favvy Enterprises' food, cakes, beauty and entertainment work."),
  component: GalleryPage,
});

const extras: Record<string, string[]> = {
  "/small-chops": ["Photo — puff-puff", "Photo — party food tray"],
  "/cakes": ["Photo — wedding cake", "Photo — birthday cake"],
  "/hair": ["Photo — knotless braids", "Photo — wig styling"],
  "/makeup": ["Photo — glam makeup", "Photo — natural makeup"],
  "/entertainment": ["Photo — film set", "Photo — character performance"],
};

function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Moments</p><h1 className="mt-3 font-display text-5xl sm:text-7xl">Gallery</h1>
      {services.map((s) => (
        <section key={s.to} className="mt-16 border-t border-divider pt-8">
          <h2 className="font-display text-3xl">{s.title}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">{[s.photo, ...(extras[s.to] ?? [])].map((c) => <Photo key={c} caption={c} />)}</div>
        </section>
      ))}
    </main>
  );
}
