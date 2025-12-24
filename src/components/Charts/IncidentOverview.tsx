
import { incidentTableData } from "../data/mockData";
import DepartmentIncidentCard from "./DepartmentIncidentCard";

const IncidentOverview = () => {
  return (
    <div className="bg-[#FDFDFF] rounded-2xl p-4 space-y-6">
      {incidentTableData.map((dept: any, index: any) => (
        <DepartmentIncidentCard key={index}  deptIndex={index} {...dept} />
      ))}
    </div>
  );
};

export default IncidentOverview;
