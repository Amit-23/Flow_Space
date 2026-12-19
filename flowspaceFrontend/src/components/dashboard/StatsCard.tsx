type StatsCardProps = {
  title: string;
  value: string;
};

const StatsCard = ({ title, value }: StatsCardProps) => {
  return (
    <div className="rounded-xl border border-[#DCE4DD] bg-white p-5">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <h2 className="mt-3 text-3xl font-bold text-[#19382D]">
        {value}
      </h2>
    </div>
  );
};

export default StatsCard;