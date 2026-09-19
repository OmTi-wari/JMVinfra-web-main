import { createFileRoute, Outlet, useChildMatches } from "@tanstack/react-router";
import ProjectsPage from "../pages/Projects";

function ProjectsRouteComponent() {
  const childMatches = useChildMatches();
  if (childMatches && childMatches.length > 0) {
    return <Outlet />;
  }
  return <ProjectsPage />;
}

export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search["category"] === "string" ? (search["category"] as string) : "All",
    segment: typeof search["segment"] === "string" ? (search["segment"] as string) : "All",
    location: typeof search["location"] === "string" ? (search["location"] as string) : "All India",
    status: typeof search["status"] === "string" ? (search["status"] as string) : "All",
  }),
  head: () => ({
    meta: [
      { title: "Project Portfolio | JMV Engineering Infra" },
      {
        name: "description",
        content:
          "Explore JMV's engineering project showcase across roads, airport EPC, storm water drains, and institutional turnkey superstructures.",
      },
    ],
  }),
  component: ProjectsRouteComponent,
});
