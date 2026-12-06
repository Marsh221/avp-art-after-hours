import { createFileRoute, redirect } from "@tanstack/react-router";
// Old on-site product pages now forward to the Payhip shop page.
export const Route = createFileRoute("/shop_/$slug")({
  beforeLoad: () => {
    throw redirect({ to: "/shop", statusCode: 301 });
  },
});
