import { createFileRoute } from "@tanstack/react-router";
import { Reasons } from "@/components/site/Reasons";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "Learn about Favvy Enterprises' mission, vision and creative services."),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Our story</p>
      <h1 className="mt-3 font-display text-5xl sm:text-7xl">About Favvy</h1>
      <div className="mt-16 grid gap-x-12 sm:grid-cols-2">
        <section className="border-t border-divider py-10"><h2 className="font-display text-4xl">Mission</h2><p className="mt-5 text-lg text-muted-foreground">Provide quality services in food production, cake making, hairdressing, makeup and entertainment while building a creative and trusted brand.</p></section>
        <section className="border-t border-divider py-10"><h2 className="font-display text-4xl">Vision</h2><p className="mt-5 text-lg text-muted-foreground">To become a recognised brand known for creativity, delicious products, excellent beauty services and outstanding entertainment.</p></section>
      </div>
      <Reasons />
    </main>
  );
}
