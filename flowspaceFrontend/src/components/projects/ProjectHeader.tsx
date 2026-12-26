import { ArrowLeft, FolderKanban } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Project } from "../../types";

type ProjectHeaderProps = {
  project: Project;
};

const ProjectHeader = ({ project }: ProjectHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div>
      <button
        onClick={() =>
          navigate(`/workspaces/${project.workspace_id}`)
        }
        className="mb-5 flex cursor-pointer items-center gap-2 text-sm text-[#637269] hover:text-[#235440]"
      >
        <ArrowLeft size={16} />
        Back to projects
      </button>

      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0E7]">
          <FolderKanban
            size={28}
            className="text-[#235440]"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#19382D]">
            {project.name}
          </h1>

          <p className="mt-1 text-sm text-[#637269]">
            {project.description || "No description provided"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;