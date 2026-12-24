// import DashboardLayout from "../components/layout/DashboardLayout";
// import WelcomeSection from "../components/dashboard/WelcomeSection";
// import StatsCard from "../components/dashboard/StatsCard";
// import RecentProjects from "../components/dashboard/RecentProjects";
// import UpcomingTasks from "../components/dashboard/UpcomingTasks";
// import { stats } from "../data/mockData";
// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";

// const Dashboard = () => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUser = async () => {
//       const token = localStorage.getItem("access_token");
//       if (!token) {
//         navigate("/signin");
//         return;
//       }

//       try {
//         const response = await fetch("http://localhost:8000/dashboard", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await response.json();
//         console.log(data)
        
//       } catch (error) {
//         console.error("Error fetching user data:", error);
//       }
//     };

//     fetchUser();
//   }, [navigate]);

//   return (
//     <DashboardLayout>
//       <div className="space-y-8">
//         <WelcomeSection />

//         <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
//           {stats.map((stat) => (
//             <StatsCard
//               key={stat.title}
//               title={stat.title}
//               value={stat.value}
//             />
//           ))}
//         </div>

//         <RecentProjects />

//         <UpcomingTasks />
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Dashboard;