import { createFileRoute, Outlet, useChildMatches } from "@tanstack/react-router";
import ServicesPage from "../pages/Services";

function ServicesRouteComponent() {
  const childMatches = useChildMatches();
  if (childMatches && childMatches.length > 0) {
    return <Outlet />;
  }
  return <ServicesPage />;
}

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services | JMV Engineering Infra" }] }),
  component: ServicesRouteComponent,
});
