import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import type { Workspace } from "../../types";

type DashboardLayoutProps = {
  children: ReactNode;
  workspace: Workspace;
};

const DashboardLayout = ({
  children,
  workspace,
}: DashboardLayoutProps) => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAF8]">
      <Sidebar workspace={workspace} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header workspace={workspace} />

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;