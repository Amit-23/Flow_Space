import {
  FolderKanban,
  ArrowUpRight,
  ListTodo,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import type { Project } from "../../types";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(
      `/workspaces/${project.workspace_id}/projects/${project.id}`
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full cursor-pointer flex-col rounded-2xl border border-[#DCE4DD] bg-white p-5 text-left transition-all hover:border-[#235440]/40 hover:shadow-md"
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[#E8F0E7]">
          <FolderKanban
            size={24}
            className="text-[#235440]"
          />
        </div>

        <ArrowUpRight
          size={20}
          className="text-[#637269]"
        />
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-semibold text-[#19382D]">
          {project.name}
        </h3>

        <p className="mt-2 min-h-10 line-clamp-2 text-sm text-[#637269]">
          {project.description || "No description provided"}
        </p>
      </div>

      <div className="mt-5 flex w-full items-center gap-2 border-t border-[#DCE4DD] pt-4 text-sm text-[#637269]">
        <ListTodo size={16} />
        <span>View project tasks</span>
      </div>
    </button>
  );
};

export default ProjectCard;