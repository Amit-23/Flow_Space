import { LayoutGrid, Plus } from "lucide-react";
import { useState } from "react";
import CreateWorkspaceModal from "./CreateWorkspaceModal";

const EmptyWorkspace = () => {

    const [isOpen,setIsOpen] = useState(false);
  return (
    <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#d3ded4] bg-white px-6 py-16 text-center">

      <div className="mb-5 flex size-16 items-center justify-center rounded-2xl bg-[#e8f0e7]">
        <LayoutGrid
          size={30}
          strokeWidth={1.8}
          className="text-[#235440]"
        />
      </div>

      <h2 className="text-xl font-semibold text-[#19382d]">
        Create your first workspace
      </h2>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#637269]">
        A workspace is where your projects, tasks and team
        come together.
      </p>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="mt-6 flex cursor-pointer items-center gap-2 rounded-lg bg-[#235440] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#193e30]"
      >
        <Plus size={18} />
        Create workspace
      </button>
      {isOpen && (
  <CreateWorkspaceModal
    onClose={() => setIsOpen(false)}
  />
)}

    </div>
  );
};

export default EmptyWorkspace;