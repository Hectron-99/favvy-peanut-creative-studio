import { createFileRoute } from "@tanstack/react-router";
import { Photo } from "@/components/site/Photo";
import { hairPhotos, pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => pageHead("Gallery", "A gallery of Favvy Enterprises' food, cakes, beauty and entertainment work."),
  component: GalleryPage,
});

const extras: Record<string, Array<{ caption: string; image?: string }>> = {
  "/small-chops": [{ caption: "Photo — puff-puff" }, { caption: "Photo — party food tray" }],
  "/cakes": [
    { caption: "Chocolate celebration cake", image: "/images/chocolate-cake.jpg" },
    { caption: "Red rose birthday cake", image: "/images/birthday-cake.jpg" },
  ],
  "/makeup": [{ caption: "Photo — glam makeup" }, { caption: "Photo — natural makeup" }],
  "/entertainment": [{ caption: "Photo — film set" }, { caption: "Photo — character performance" }],
};

function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Moments</p><h1 className="mt-3 font-display text-5xl sm:text-7xl">Gallery</h1>
      {services.map((s) => (
        <section key={s.to} className="mt-16 border-t border-divider pt-8">
          <h2 className="font-display text-3xl">{s.title}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {(s.to === "/hair" ? hairPhotos : [
              { caption: s.photo, image: s.image },
              ...(extras[s.to] ?? []),
            ]).map((photo) => (
              <Photo
                key={photo.caption}
                caption={photo.caption}
                src={photo.image}
                {...(s.to === "/hair" ? { aspectClass: "aspect-[3/4]" } : {})}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
