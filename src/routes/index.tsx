import { createFileRoute, Link } from "@tanstack/react-router";
import { Photo } from "@/components/site/Photo";
import { Reasons } from "@/components/site/Reasons";
import { pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("Catering, Cakes, Beauty & Entertainment", "Favvy Peanut offers small chops, cakes, hair styling, makeup and entertainment for memorable events."),
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="grid min-h-[72vh] content-center py-16">
        <p className="eyebrow">Food · Cakes · Beauty · Stage</p>
        <h1 className="mt-5 font-display text-6xl font-bold leading-none text-gold sm:text-8xl lg:text-9xl">Favvy Peanut</h1>
        <p className="mt-7 max-w-3xl font-display text-3xl leading-tight sm:text-5xl">Your event, catered, styled and remembered.</p>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Small chops, custom cakes, hair styling, makeup and acting — five creative services from one trusted brand.</p>
      </section>
      <section className="grid gap-x-10 gap-y-16 border-t border-divider pt-16 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.to}>
            <Photo caption={s.photo} src={s.image} />
            <h2 className="mt-6 font-display text-3xl">{s.title}</h2>
            <p className="mt-3 text-muted-foreground">{s.short}</p>
            <Link to={s.to} className="mt-4 inline-block text-primary">See more →</Link>
          </article>
        ))}
      </section>
      <Reasons />
    </main>
  );
}
