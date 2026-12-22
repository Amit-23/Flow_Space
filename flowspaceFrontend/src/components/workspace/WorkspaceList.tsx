import { Plus } from "lucide-react";

import WorkspaceCard from "./WorkspaceCard";
import type { Workspace } from "../../types";

type WorkspaceListProps = {
  workspaces: Workspace[];
  onCreate: () => void;
};

const WorkspaceList = ({
  workspaces,
  onCreate,
}: WorkspaceListProps) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {workspaces.map((workspace) => (
        <WorkspaceCard
          key={workspace.id}
          workspace={workspace}
        />
      ))}

      
      <button
        type="button"
        onClick={onCreate}
        className="flex min-h-[260px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#bfcfc0] transition-colors hover:border-[#235440] hover:bg-[#edf3eb]"
      >
        <div className="flex size-12 items-center justify-center rounded-full bg-[#e8f0e7]">
          <Plus size={24} className="text-[#235440]" />
        </div>

        <span className="text-sm font-medium text-[#235440]">
          New workspace
        </span>
      </button>

    </div>
  );
};

export default WorkspaceList;