import {
  FolderKanban,
  ArrowUpRight,
  ListTodo,
} from "lucide-react";

import type { Project } from "../../types";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="flex cursor-pointer flex-col rounded-2xl border border-[#DCE4DD] bg-white p-5 transition-all hover:border-[#235440]/40 hover:shadow-md">

      <div className="flex items-center justify-between">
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

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-[#637269]">
            Progress
          </span>

          <span className="text-sm font-medium text-[#235440]">
            0%
          </span>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[#E8F0E7]" />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#DCE4DD] pt-4">

        <div className="flex items-center gap-2 text-sm text-[#637269]">
          <ListTodo size={16} />
          <span>0 tasks</span>
        </div>

        <div className="flex size-8 items-center justify-center rounded-full bg-[#DCE8DE] text-xs font-medium text-[#235440]">
          AS
        </div>

      </div>
    </div>
  );
};

export default ProjectCard;