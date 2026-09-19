import { ProjectCard } from "@/components/ProjectCard";
import { type ProjectItem } from "@/data/projectsData";

interface MachineryCardProps {
  project: ProjectItem;
  className?: string;
  isPriority?: boolean;
}

export function MachineryCard({
  project,
  className = "",
  isPriority = false,
}: MachineryCardProps) {
  return (
    <ProjectCard
      project={project}
      className={className}
      isPriority={isPriority}
      ctaText="VIEW DETAILS"
    />
  );
}
