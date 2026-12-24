import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Workspace } from "../../types";
import DashboardLayout from "../layout/DashboardLayout";
import StatsCard from "../dashboard/StatsCard";
import RecentProjects from "../dashboard/RecentProjects";
const WorkspaceDashboard = () => {
    const {workspaceId} = useParams();
    const [workspace,setWorkspace] = useState<Workspace | null>(null);

    useEffect(() => {
        const fetchWorkspace = async () => {
            if (!workspaceId) return;
            const response = await fetch(`http://localhost:8000/workspace/${workspaceId}`,{
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("access_token")}`,
                },
            });
            if (!response.ok) {
                return;
            }
            const data = await response.json();
            setWorkspace(data);
        };
        fetchWorkspace();
    }, [workspaceId]);

    if (!workspace) return null;

 return (
  <DashboardLayout workspace={workspace}>
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-[#19382D]">
          {workspace.name}
        </h1>

        <p className="mt-2 text-gray-500">
          {workspace.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatsCard title="Total projects" value="0" />
        <StatsCard title="Active tasks" value="0" />
        <StatsCard title="Completed tasks" value="0" />
        <StatsCard title="Team members" value="1" />
      </div>

      <RecentProjects />

    </div>
  </DashboardLayout>
);
};

export default WorkspaceDashboard;
