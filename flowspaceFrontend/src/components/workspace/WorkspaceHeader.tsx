const WorkspaceHeader = () => {
  return (
    <header className="flex items-center justify-between border-b border-[#e1e8e1] bg-white px-6 py-4 md:px-10">
      <div className="flex items-center gap-2.5">
        <span className="flex size-[34px] -rotate-3 flex-col justify-center gap-[3px] rounded-[9px] bg-[#235440] px-[7px]">
          <span className="h-1 w-full rounded-full bg-[#dbf1cc]" />
          <span className="h-1 w-3/4 rounded-full bg-[#dbf1cc]" />
          <span className="h-1 w-1/2 rounded-full bg-[#dbf1cc]" />
        </span>

        <span className="text-2xl font-bold tracking-tight text-[#19382d]">
          FlowSpace
        </span>
      </div>

      <div className="flex size-10 items-center justify-center rounded-full bg-[#dce8de] text-sm font-semibold text-[#235440]">
        AS
      </div>
    </header>
  );
};

export default WorkspaceHeader;