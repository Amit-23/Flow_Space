import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";

import type { Task, TaskStatus } from "../../types";

type TaskColumnProps = {
  title: string;
  status: TaskStatus;
  color: string;
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onStatusChange: (
    taskId: number,
    status: TaskStatus
  ) => void;
  updatingTaskIds: number[];
};

const TaskColumn = ({
  title,
  status,
  color,
  tasks,
  onAddTask,
  onStatusChange,
  updatingTaskIds,
}: TaskColumnProps) => {
  return (
    <div className="flex min-h-[420px] flex-col rounded-2xl border border-[#DCE4DD] bg-[#EDF2EE] p-3">
      <div className="mb-4 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <span
            className={`size-2.5 rounded-full ${color}`}
          />

          <h3 className="text-sm font-semibold text-[#19382D]">
            {title}
          </h3>

          <span className="rounded-md bg-white px-2 py-0.5 text-xs text-[#637269]">
            {tasks.length}
          </span>
        </div>

        <button
          onClick={() => onAddTask(status)}
          className="cursor-pointer rounded-md p-1 text-[#637269] hover:bg-white hover:text-[#235440]"
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            isUpdating={updatingTaskIds.includes(task.id)}
          />
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="rounded-xl border border-dashed border-[#CBD8CC] px-4 py-10 text-center">
          <p className="text-sm text-[#637269]">
            No tasks yet
          </p>
        </div>
      )}

      <button
        onClick={() => onAddTask(status)}
        className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-3 text-sm text-[#637269] transition-colors hover:bg-white hover:text-[#235440]"
      >
        <Plus size={16} />
        Add task
      </button>
    </div>
  );
};

export default TaskColumn;