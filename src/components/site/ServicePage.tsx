import { Photo } from "./Photo";
import { MakeupMark, MasksMark } from "./ServiceMarks";
import type { Service } from "@/lib/site";

export function ServicePage({ service }: { service: Service }) {
  const illustration =
    service.to === "/makeup" ? <MakeupMark className="h-full w-full" /> :
    service.to === "/entertainment" ? <MasksMark className="h-full w-full" /> :
    undefined;

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Favvy service</p>
      <h1 className="mt-3 font-display text-5xl leading-tight sm:text-7xl">{service.title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{service.intro}</p>
      <Photo
        caption={service.photo}
        src={service.image}
        illustration={illustration}
        className="mt-12"
        aspectClass={service.to === "/hair" ? "aspect-[3/4]" : "aspect-[16/10] sm:aspect-[21/9]"}
        width={service.imageWidth}
        height={service.imageHeight}
        highPriority={service.to === "/hair"}
      />
      <section className="mt-16 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {service.items.map((item) => (
          <div key={item} className="border-t border-divider py-6">
            <h2 className="font-display text-2xl">{item}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Price coming soon</p>
          </div>
        ))}
      </section>
      {service.extra && (
        <section className="mt-16 border-t border-divider pt-10">
          <h2 className="font-display text-4xl">{service.extraTitle}</h2>
          <p className="mt-5 text-lg text-muted-foreground">{service.extra.join(" · ")}</p>
        </section>
      )}
    </main>
  );
}
