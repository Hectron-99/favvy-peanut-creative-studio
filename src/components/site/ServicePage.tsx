import { Photo } from "./Photo";
import { MakeupMark, MasksMark } from "./ServiceMarks";
import type { Service } from "@/lib/site";

export function ServicePage({ service }: { service: Service }) {
  const illustration =
    service.to === "/makeup" ? <MakeupMark className="h-full w-full" /> :
    service.to === "/entertainment" ? <MasksMark className="h-full w-full" /> :
    undefined;
  const portraitHeader = service.to === "/makeup" || service.to === "/entertainment";
  const photoAspect =
    service.to === "/hair" || service.to === "/makeup" ? "aspect-[3/4]" :
    service.to === "/entertainment" ? "aspect-square" :
    "aspect-[16/10] sm:aspect-[21/9]";
  const photoClassName = portraitHeader ? "mt-2 w-full max-w-[24rem] md:ml-auto" : "mt-12";
  const photoPriority = service.to === "/hair" || portraitHeader;

  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Favvy service</p>
      {portraitHeader ? (
        <section className="mt-4 grid items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] md:gap-12">
          <div className="max-w-2xl">
            <div className="mb-5 h-16 w-16 text-primary sm:h-20 sm:w-20">{illustration}</div>
            <h1 className="font-display text-5xl leading-tight sm:text-7xl">{service.title}</h1>
            <p className="mt-6 text-lg text-muted-foreground">{service.intro}</p>
          </div>
          <Photo
            caption={service.photo}
            src={service.image}
            className={photoClassName}
            aspectClass={photoAspect}
            width={service.imageWidth}
            height={service.imageHeight}
            highPriority={photoPriority}
          />
        </section>
      ) : (
        <>
          <h1 className="mt-3 font-display text-5xl leading-tight sm:text-7xl">{service.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{service.intro}</p>
          <Photo
            caption={service.photo}
            src={service.image}
            illustration={illustration}
            className={photoClassName}
            aspectClass={photoAspect}
            width={service.imageWidth}
            height={service.imageHeight}
            highPriority={photoPriority}
          />
        </>
      )}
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
