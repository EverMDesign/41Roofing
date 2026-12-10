import ProjectListCard from "@/components/projects/ProjectListCard";
import { getProjects } from "@/lib/workvo-api";

/**
 * Newest published WorkVo project whose `services` tags match this service
 * page. Renders nothing when no project matches. `match` is a list of
 * lowercase fragments checked against each service tag.
 */
export default async function ServiceProject({
  match,
  label,
}: {
  match: string[];
  label: string;
}) {
  const project = (await getProjects())
    .filter(
      (p) =>
        p.is_published &&
        p.services?.some((tag) =>
          match.some((m) => tag.toLowerCase().includes(m))
        )
    )
    .sort(
      (a, b) =>
        new Date(b.updated_at ?? b.created_at).getTime() -
        new Date(a.updated_at ?? a.created_at).getTime()
    )[0];

  if (!project) return null;

  return (
    <div>
      <h3 className="font-heading font-black text-md md:text-md text-brand-black mb-6 uppercase">
        {label}
      </h3>
      <ProjectListCard project={project} />
    </div>
  );
}
