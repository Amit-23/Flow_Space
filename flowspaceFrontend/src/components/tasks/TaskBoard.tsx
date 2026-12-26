import { Plus } from "lucide-react";
import TaskColumn from "./TaskColumn";

import type { Task, TaskStatus } from "../../types";

type TaskBoardProps = {
  tasks: Task[];
  onAddTask: (status: TaskStatus) => void;
  onStatusChange: (
    taskId: number,
    status: TaskStatus
  ) => void;
  updatingTaskIds: number[];
};

const columns: {
  title: string;
  status: TaskStatus;
  color: string;
}[] = [
  {
    title: "To do",
    status: "todo",
    color: "bg-slate-400",
  },
  {
    title: "In progress",
    status: "in_progress",
    color: "bg-amber-400",
  },
  {
    title: "Done",
    status: "done",
    color: "bg-green-500",
  },
];

const TaskBoard = ({
  tasks,
  onAddTask,
  onStatusChange,
  updatingTaskIds,
}: TaskBoardProps) => {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#19382D]">
            Task board
          </h2>

          <p className="mt-1 text-sm text-[#637269]">
            Manage and track your project tasks.
          </p>
        </div>

        <button
          onClick={() => onAddTask("todo")}
          className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#193E30]"
        >
          <Plus size={18} />
          New task
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {columns.map((column) => (
          <TaskColumn
            key={column.status}
            title={column.title}
            status={column.status}
            color={column.color}
            tasks={tasks.filter(
              (task) => task.status === column.status
            )}
            onAddTask={onAddTask}
            onStatusChange={onStatusChange}
            updatingTaskIds={updatingTaskIds}
          />
        ))}
      </div>
    </section>
  );
};

export default TaskBoard;