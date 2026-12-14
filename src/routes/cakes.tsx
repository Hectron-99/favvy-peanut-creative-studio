import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, pageHead } from "@/lib/site";

export const Route = createFileRoute("/cakes")({
  head: () => pageHead("Cakes", "Celebration and customized cakes in delicious flavors."),
  component: CakesPage,
});

function CakesPage() {
  return <ServicePage service={getService("/cakes")} />;
}
