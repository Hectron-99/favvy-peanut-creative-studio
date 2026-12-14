import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";
import { pages, whatsappUrl } from "@/lib/site";

describe("Favvy site", () => {
  it("has a page for every menu item", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(pages).toHaveLength(10);
    for (const page of pages) expect(router.matchRoutes(page.to).at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("uses the supplied WhatsApp number", () => expect(whatsappUrl).toBe("https://wa.me/2349060216385"));
});
