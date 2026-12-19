import { Circle } from "lucide-react";
import { tasks } from "../../data/mockData";

const statusColors: Record<string, string> = {
  "To do": "bg-gray-100 text-gray-600",
  "In progress": "bg-amber-100 text-amber-800",
  Review: "bg-purple-100 text-purple-700",
  Done: "bg-green-100 text-green-700",
};

const UpcomingTasks = () => {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-[#19382D]">
        My upcoming tasks
      </h2>

      <div className="overflow-x-auto rounded-xl border border-[#DCE4DD] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DCE4DD] bg-[#F8FAF8] text-xs text-gray-500">
            <tr>
              <th className="px-5 py-3 font-medium">Task</th>
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Deadline</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EDF2EE]">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-[#F8FAF8]">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3 text-[#19382D]">
                    <Circle size={17} className="shrink-0 text-gray-400" />
                    {task.name}
                  </div>
                </td>

                <td className="px-5 py-4 text-gray-500">
                  {task.project}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                  {task.deadline}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ${statusColors[task.status]}`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default UpcomingTasks;