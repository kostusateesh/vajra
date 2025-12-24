
import { workOrderTableData } from "../data/mockData";
import WorkOrderCard from "./WorkOrderCard";

const WorkOrderOverview = () => {
  return (
    <div className="bg-[#FDFDFF] rounded-2xl p-4 space-y-6">
      {workOrderTableData.map((dept: any, index: any) => (
        <WorkOrderCard key={index} deptIndex={index} {...dept} />
      ))}
    </div>
  );
};

export default WorkOrderOverview;
