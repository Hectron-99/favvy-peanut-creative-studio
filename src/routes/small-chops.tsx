import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, pageHead } from "@/lib/site";

export const Route = createFileRoute("/small-chops")({
  head: () => pageHead("Small Chops", "Nigerian small chops, snacks and food trays for every event."),
  component: SmallChopsPage,
});

function SmallChopsPage() {
  return <ServicePage service={getService("/small-chops")} />;
}
