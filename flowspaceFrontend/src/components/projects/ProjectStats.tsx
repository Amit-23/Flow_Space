import {
  ListTodo,
  Circle,
  Clock,
  CircleCheck,
} from "lucide-react";

import type { Task } from "../../types";

type ProjectStatsProps = {
  tasks: Task[];
};

const ProjectStats = ({ tasks }: ProjectStatsProps) => {
  const total = tasks.length;

  const todo = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "in_progress"
  ).length;

  const completed = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    { title: "Total tasks", value: total, icon: ListTodo },
    { title: "To do", value: todo, icon: Circle },
    { title: "In progress", value: inProgress, icon: Clock },
    { title: "Completed", value: completed, icon: CircleCheck },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-[#DCE4DD] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#637269]">
                {title}
              </p>

              <Icon
                size={18}
                className="text-[#235440]"
              />
            </div>

            <p className="mt-3 text-3xl font-bold text-[#19382D]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#DCE4DD] bg-white p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-[#19382D]">
            Project progress
          </h3>

          <span className="text-sm font-semibold text-[#235440]">
            {progress}%
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E8F0E7]">
          <div
            className="h-full rounded-full bg-[#235440] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-xs text-[#637269]">
          {completed} of {total} tasks completed
        </p>
      </div>
    </div>
  );
};

export default ProjectStats;