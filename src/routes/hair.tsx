import { createFileRoute } from "@tanstack/react-router";
import { Photo } from "@/components/site/Photo";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, hairPhotos, pageHead } from "@/lib/site";

export const Route = createFileRoute("/hair")({
  head: () => pageHead("Hair", "Braids, wigs, natural styling and hair care."),
  component: HairPage,
});

function HairPage() {
  const service = getService("/hair");

  return (
    <>
      <ServicePage service={service} />
      <section className="mx-auto mt-16 max-w-6xl border-t border-divider px-5 pt-10 sm:px-8">
        <p className="eyebrow">Hair portfolio</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl">Hair styles</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hairPhotos.slice(1).map((photo) => (
            <Photo
              key={photo.caption}
              caption={photo.caption}
              src={photo.image}
              width={photo.width}
              height={photo.height}
              aspectClass="aspect-[3/4]"
            />
          ))}
        </div>
      </section>
    </>
  );
}
