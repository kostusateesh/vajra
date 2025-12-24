import IncidentAssetCard from "../Charts/IncidentAssetCard";
import DepartmentHeader from "../DepartmentHeader";


interface Row {
    asset: string;
    assetCode: string;
    reportDate: string;
    closeDate: string;
}

interface Props {
    department: string;
    totalIncidents: number;
    incidentsOpen: number;
    dateRange: string;
    rows: Row[];
    deptIndex: number;
}

const WorkOrderCard: React.FC<Props> = ({
    department,
    totalIncidents,
    incidentsOpen,
    rows,
    deptIndex
}) => {
    return (
        <div className="space-y-4">
            
            <DepartmentHeader
                department={department}
                totalIncidents={totalIncidents}
                incidentsOpen={incidentsOpen}
                index={deptIndex}
                bgColor="#1E3A8A"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {rows.map((row, index) => (
                    <IncidentAssetCard key={index} {...row} />
                ))}
            </div>
        </div>
    );
};

export default WorkOrderCard;
