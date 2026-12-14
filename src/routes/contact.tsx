import { createFileRoute } from "@tanstack/react-router";
import { pageHead, phone } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Call or WhatsApp Favvy Enterprises on 09060216385."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <p className="eyebrow">Let's plan it</p><h1 className="mt-3 font-display text-5xl sm:text-7xl">Contact</h1>
      <section className="mt-16 border-y border-divider py-14">
        <p className="text-muted-foreground">WhatsApp/Call</p>
        <a href={`tel:${phone}`} className="mt-4 block break-words font-display text-5xl text-primary sm:text-8xl">{phone}</a>
        <p className="mt-6 max-w-xl text-muted-foreground">Tap the WhatsApp icon at the bottom-right corner to start a chat.</p>
      </section>
    </main>
  );
}
