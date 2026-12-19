import DashboardLayout from "../components/layout/DashboardLayout";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import StatsCard from "../components/dashboard/StatsCard";
import RecentProjects from "../components/dashboard/RecentProjects";
import UpcomingTasks from "../components/dashboard/UpcomingTasks";
import { stats } from "../data/mockData";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <WelcomeSection />

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatsCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
            />
          ))}
        </div>

        <RecentProjects />

        <UpcomingTasks />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;