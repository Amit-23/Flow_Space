import { ArrowUpRight, Folder, Users } from "lucide-react";
import type { Workspace } from "../../types";
import { useNavigate } from "react-router-dom";


type WorkspaceCardProps = {
  workspace: Workspace;
};

const WorkspaceCard = ({ workspace }: WorkspaceCardProps) => {

    const navigate = useNavigate();
  return (
    <div onClick={() => navigate(`/workspaces/${workspace.id}`)} className="flex cursor-pointer flex-col rounded-2xl border border-[#dce5dc] bg-white p-5 transition-all hover:border-[#235440]/40 hover:shadow-md">

      
      <div className="flex items-center justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl bg-[#e0ecdc] text-xl font-semibold text-[#235440]">
          {workspace.name.charAt(0).toUpperCase()}
        </div>

        <ArrowUpRight
          size={20}
          className="text-[#637269]"
        />
      </div>

    
      <div className="mt-5">
        <h2 className="text-lg font-semibold text-[#19382d]">
          {workspace.name}
        </h2>

        <p className="mt-2 min-h-[40px] line-clamp-2 text-sm leading-relaxed text-[#637269]">
          {workspace.description || "No description provided"}
        </p>
      </div>

    
      <div className="mt-5 flex items-center justify-between border-t border-[#e1e8e1] pt-4">

        <div className="flex items-center gap-2 text-sm text-[#637269]">
          <Folder size={16} />
          <span>0 projects</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#637269]">
          <Users size={16} />
          <span>1 member</span>
        </div>

      </div>

      <div className="mt-4">
        <span className="rounded-md bg-[#e8f0e7] px-2.5 py-1 text-xs font-medium text-[#235440]">
          Owner
        </span>
      </div>

    </div>
  );
};

export default WorkspaceCard;