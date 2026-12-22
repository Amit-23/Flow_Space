import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import WorkspaceHeader from "../components/workspace/WorkspaceHeader";
import EmptyWorkspace from "../components/workspace/EmptyWorkspace";
import WorkspaceList from "../components/workspace/WorkspaceList";
import CreateWorkspaceModal from "../components/workspace/CreateWorkspaceModal";
import type { Workspace } from "../types";


const Workspaces = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const handleWorkspaceCreated = (workspace: Workspace) => {
    setWorkspaces((prev) => [...prev, workspace]);
  };

  useEffect(() => {
    
    const fetchWorkspaces = async () => {
      const response = await fetch("http://localhost:8000/workspace/get",{
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`
        },
      });
      const data = await response.json();
      console.log(data)
      setWorkspaces(data);
    };

    fetchWorkspaces();
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9f6]">

      <WorkspaceHeader />

      <main className="mx-auto max-w-6xl px-6 py-10 md:px-10">

       
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#19382d]">
              Your workspaces
            </h1>

            <p className="mt-2 text-sm text-[#637269]">
              Manage your projects and collaborate with your team.
            </p>
          </div>

          {workspaces.length > 0 && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#235440] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#193e30]"
            >
              <Plus size={18} />
              Create workspace
            </button>
          )}

        </div>

       
        {workspaces.length === 0 ? (
          <EmptyWorkspace onCreate={() => setIsOpen(true)} />
        ) : (
          <WorkspaceList
            workspaces={workspaces}
            onCreate={() => setIsOpen(true)}
          />
        )}

      </main>

      {isOpen && (
        <CreateWorkspaceModal
          onClose={() => setIsOpen(false)}
          onCreated={handleWorkspaceCreated}
        />
      )}

    </div>
  );
};

export default Workspaces;