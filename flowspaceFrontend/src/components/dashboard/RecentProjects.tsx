import { FolderPlus, Plus } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { useEffect, useState } from "react";
import CreateProjectModal from "../projects/CreateProjectModal";
import type { Project } from "../../types";
import { useParams } from "react-router-dom";

const RecentProjects = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const {workspaceId} = useParams()

 useEffect(() => {
  const fetchProjects = async () => {
    if (!workspaceId) return;

    try {
      const response = await fetch(
        `http://localhost:8000/workspace/${workspaceId}/projects`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data = await response.json();
      setProjects(data);

    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  fetchProjects();
}, [workspaceId]);

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-[#19382D]">
          Projects
        </h2>

        <button
          onClick={() => setIsOpen(true)}
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#193E30]"
        >
          <Plus size={18} />
          New project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D3DED4] bg-white px-6 py-12 text-center">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-[#E8F0E7]">
            <FolderPlus
              size={30}
              strokeWidth={1.8}
              className="text-[#235440]"
            />
          </div>

          <h3 className="mt-5 text-xl font-semibold text-[#19382D]">
            Create your first project
          </h3>

          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#637269]">
            Organize your work, manage tasks and collaborate
            with your team.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="mt-6 flex cursor-pointer items-center gap-2 rounded-lg bg-[#235440] px-5 py-3 text-sm font-medium text-white hover:bg-[#193E30]"
          >
            <Plus size={18} />
            Create project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      )}

      {isOpen && (
        <CreateProjectModal
          onClose={() => setIsOpen(false)}
        />
      )}
    </section>
  );
};

export default RecentProjects;