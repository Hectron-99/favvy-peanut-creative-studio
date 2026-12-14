import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead, services } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => pageHead("Services", "Explore Favvy Enterprises' catering, cake, hair, makeup and entertainment services."),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">What we do</p>
      <h1 className="mt-3 font-display text-5xl sm:text-7xl">Services</h1>
      <div className="mt-14">
        {services.map((s, i) => (
          <section key={s.to} className="grid gap-4 border-t border-divider py-10 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-end">
            <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0"><h2 className="font-display text-4xl">{s.title}</h2><p className="mt-3 max-w-2xl text-muted-foreground">{s.intro}</p></div>
            <Link to={s.to} className="text-primary">View service →</Link>
          </section>
        ))}
      </div>
    </main>
  );
}
