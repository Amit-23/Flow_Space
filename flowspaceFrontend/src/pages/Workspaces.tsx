import WorkspaceHeader from "../components/workspace/WorkspaceHeader";
import EmptyWorkspace from "../components/workspace/EmptyWorkspace";

const Workspaces = () => {
  return (
    <div className="min-h-screen bg-[#f7f9f6]">

      <WorkspaceHeader />

      <main className="mx-auto max-w-6xl px-6 py-10 md:px-10">

        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-[#19382d]">
            Your workspaces
          </h1>

          <p className="mt-2 text-sm text-[#637269]">
            Manage your projects and collaborate with your team.
          </p>
        </div>

        <EmptyWorkspace />

      </main>

    </div>
  );
};

export default Workspaces;