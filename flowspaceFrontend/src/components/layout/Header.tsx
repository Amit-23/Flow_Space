import { ChevronRight } from "lucide-react";
import type { Workspace } from "../../types";

const Header = ({workspace}:{workspace:Workspace}) => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#DCE4DD] bg-white px-8">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <span>{workspace.name}</span>
        <ChevronRight size={15} />
        <span className="font-medium text-[#19382D]">
          Overview
        </span>
      </div>

      <div className="flex size-9 items-center justify-center rounded-full bg-[#D6E7D9] text-sm font-semibold text-[#235440]">
        AS
      </div>
    </header>
  );
};

export default Header;