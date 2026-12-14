import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, pageHead } from "@/lib/site";

export const Route = createFileRoute("/hair")({
  head: () => pageHead("Hair", "Braids, wigs, natural styling and hair care."),
  component: HairPage,
});

function HairPage() {
  return <ServicePage service={getService("/hair")} />;
}
