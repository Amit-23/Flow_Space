import { FolderKanban } from "lucide-react";

type ProjectCardProps = {
  name: string;
  completedTasks: number;
  totalTasks: number;
  progress: number;
  color: string;
};
  
const ProjectCard = ({
  name,
  completedTasks,
  totalTasks,
  progress,
  color,
}: ProjectCardProps) => {
  return (
    <div className="cursor-pointer rounded-xl border border-[#DCE4DD] bg-white p-5 transition-shadow hover:shadow-sm">
      <div
        className="mb-4 flex size-10 items-center justify-center rounded-lg text-[#46665B]"
        style={{ backgroundColor: color }}
      >
        <FolderKanban size={21} />
      </div>

      <h3 className="font-semibold text-[#19382D]">
        {name}
      </h3>

      <div className="mb-2 mt-4 flex justify-between text-xs text-gray-500">
        <span>
          {completedTasks} of {totalTasks} tasks
        </span>

        <span>{progress}%</span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-[#E7EDE8]">
        <div
          className="h-full rounded-full bg-[#548B65]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProjectCard;