export const stats = [
  { title: "Total projects", value: "04" },
  { title: "Active tasks", value: "12" },
  { title: "Completed", value: "08" },
  { title: "Members", value: "05" },
];

export const projects = [
  {
    id: 1,
    name: "Website redesign",
    completedTasks: 8,
    totalTasks: 12,
    progress: 66,
    color: "#DCE9DB",
  },
  {
    id: 2,
    name: "Mobile application",
    completedTasks: 3,
    totalTasks: 10,
    progress: 30,
    color: "#E6E0F0",
  },
  {
    id: 3,
    name: "API development",
    completedTasks: 5,
    totalTasks: 8,
    progress: 62,
    color: "#DCE7EF",
  },
];

export const tasks = [
  {
    id: 1,
    name: "Implement authentication",
    project: "Website redesign",
    deadline: "Dec 20",
    status: "In progress",
  },
  {
    id: 2,
    name: "Create project API",
    project: "API development",
    deadline: "Dec 23",
    status: "To do",
  },
  {
    id: 3,
    name: "Design onboarding screens",
    project: "Mobile application",
    deadline: "Dec 25",
    status: "Review",
  },
];