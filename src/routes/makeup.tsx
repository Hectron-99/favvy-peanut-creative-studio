import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, pageHead } from "@/lib/site";

export const Route = createFileRoute("/makeup")({
  head: () => pageHead("Makeup", "Bridal, glam, natural and special occasion makeup."),
  component: MakeupPage,
});

function MakeupPage() {
  return <ServicePage service={getService("/makeup")} />;
}
