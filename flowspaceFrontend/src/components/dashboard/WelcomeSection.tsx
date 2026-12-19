import { Plus } from "lucide-react";

const WelcomeSection = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#19382D]">
          Welcome back, Amit!
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Here's what's happening in your workspace.
        </p>
      </div>

      <button className="flex items-center gap-2 rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#19382D]">
        <Plus size={18} />
        New project
      </button>
    </div>
  );
};

export default WelcomeSection;