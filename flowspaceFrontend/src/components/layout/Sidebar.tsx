import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Users,
  Settings,
  ChevronDown,
} from "lucide-react";
import type { Workspace } from "../../types";

const Sidebar = ({workspace}: {workspace: Workspace}) => {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[#DCE4DD] bg-[#EDF2EE] p-4">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <div className="flex size-9 -rotate-3 flex-col justify-center gap-1 rounded-lg bg-[#235440] px-2">
          <span className="h-1 w-full rounded-full bg-[#DBF1CC]" />
          <span className="h-1 w-3/4 rounded-full bg-[#DBF1CC]" />
          <span className="h-1 w-1/2 rounded-full bg-[#DBF1CC]" />
        </div>

        <span className="text-2xl font-bold tracking-tight text-[#19382D]">
          FlowSpace
        </span>
      </div>

      <button className="mb-8 flex items-center justify-between rounded-lg border border-[#DCE4DD] bg-white p-3 text-sm font-medium text-[#235440]">
        {workspace.name}
        <ChevronDown size={16} />
      </button>

      <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-gray-500">
        WORKSPACE
      </p>

      <nav className="space-y-1">
        <button className="flex w-full items-center gap-3 rounded-lg bg-[#D6E7D9] px-3 py-3 text-sm font-semibold text-[#235440]">
          <LayoutDashboard size={19} />
          Overview
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#46665B] hover:bg-[#D6E7D9]">
          <FolderKanban size={19} />
          Projects
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#46665B] hover:bg-[#D6E7D9]">
          <ListTodo size={19} />
          My Tasks
        </button>

        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#46665B] hover:bg-[#D6E7D9]">
          <Users size={19} />
          Members
        </button>
      </nav>

      {/* Preferences */}
      <p className="mb-3 mt-8 px-3 text-xs font-semibold tracking-wider text-gray-500">
        PREFERENCES
      </p>

      <button className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#46665B] hover:bg-[#D6E7D9]">
        <Settings size={19} />
        Settings
      </button>

      {/* User profile */}
      <div className="mt-auto flex items-center gap-3 border-t border-[#DCE4DD] px-2 pt-4">
        <div className="flex size-10 items-center justify-center rounded-full bg-[#235440] text-sm font-medium text-white">
          AS
        </div>

        <div>
          <p className="text-sm font-semibold text-[#19382D]">
            Amit Singh
          </p>
          <p className="text-xs text-gray-500">
            Workspace admin
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;