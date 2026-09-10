import { createFileRoute } from "@tanstack/react-router";
import ProjectsPage from "../pages/Projects";

export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>) => ({
    category: typeof search.category === "string" ? search.category : "All",
    segment: typeof search.segment === "string" ? search.segment : "All",
    location: typeof search.location === "string" ? search.location : "All India",
    status: typeof search.status === "string" ? search.status : "All",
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
  component: ProjectsPage,
});
