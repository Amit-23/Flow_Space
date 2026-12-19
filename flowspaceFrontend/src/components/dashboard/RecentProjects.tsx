import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/mockData";

const RecentProjects = () => {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#19382D]">
          Recent projects
        </h2>

        <button className="flex items-center gap-1 text-sm font-medium text-[#235440]">
          View all
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;