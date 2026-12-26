import { CalendarDays, UserRound } from "lucide-react";

import type {
  Task,
  TaskPriority,
  TaskStatus,
} from "../../types";

type TaskCardProps = {
  task: Task;
  onStatusChange: (
    taskId: number,
    status: TaskStatus
  ) => void;
  isUpdating: boolean;
};

const priorityStyles: Record<TaskPriority, string> = {
  low: "bg-gray-100 text-gray-600",
  medium: "bg-blue-50 text-blue-700",
  high: "bg-orange-50 text-orange-700",
  urgent: "bg-red-50 text-red-700",
};

const TaskCard = ({
  task,
  onStatusChange,
  isUpdating,
}: TaskCardProps) => {
  return (
    <div className="rounded-xl border border-[#DCE4DD] bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        <span
          className={`rounded-md px-2 py-1 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
        >
          {task.priority} priority
        </span>

        <span className="text-xs text-gray-400">
          #{task.id}
        </span>
      </div>

      <h3 className="mt-3 font-semibold text-[#19382D]">
        {task.title}
      </h3>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-sm text-[#637269]">
          {task.description}
        </p>
      )}

      {task.due_date && (
        <div className="mt-4 flex items-center gap-2 text-xs text-[#637269]">
          <CalendarDays size={14} />

          {new Date(
            `${task.due_date}T00:00:00`
          ).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EDE8] pt-3">
        <div className="flex items-center gap-1.5 text-xs text-[#637269]">
          <UserRound size={15} />

          {task.assignee_id
            ? `User #${task.assignee_id}`
            : "Unassigned"}
        </div>

        <select
          value={task.status}
          disabled={isUpdating}
          onChange={(e) =>
            onStatusChange(
              task.id,
              e.target.value as TaskStatus
            )
          }
          className="cursor-pointer rounded-md border border-[#DCE4DD] bg-[#F8FAF8] px-2 py-1.5 text-xs text-[#235440] outline-none disabled:opacity-50"
        >
          <option value="todo">To do</option>
          <option value="in_progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;