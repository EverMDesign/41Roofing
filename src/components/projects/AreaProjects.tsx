import ProjectListCard from "@/components/projects/ProjectListCard";
import { getProjects } from "@/lib/workvo-api";

const MAX_PROJECTS = 3;

/**
 * Newest published WorkVo projects in a service-area city (up to three).
 * Renders nothing when the city has no projects.
 */
export default async function AreaProjects({ city }: { city: string }) {
  const projects = (await getProjects())
    .filter(
      (p) =>
        p.is_published &&
        p.address.city.toLowerCase() === city.toLowerCase()
    )
    .sort(
      (a, b) =>
        new Date(b.updated_at ?? b.created_at).getTime() -
        new Date(a.updated_at ?? a.created_at).getTime()
    )
    .slice(0, MAX_PROJECTS);

  if (projects.length === 0) return null;

  return (
    <section className="py-16 md:py-20 bg-brand-white border-t border-brand-border">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <h2 className="font-heading font-black text-md md:text-xl text-brand-black uppercase mb-8 text-center">
          Related Projects in {city}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectListCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
