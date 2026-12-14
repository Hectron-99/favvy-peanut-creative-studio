import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { getService, pageHead } from "@/lib/site";

export const Route = createFileRoute("/entertainment")({
  head: () => pageHead("Entertainment", "Acting, drama, storytelling and creative entertainment."),
  component: EntertainmentPage,
});

function EntertainmentPage() {
  return <ServicePage service={getService("/entertainment")} />;
}
