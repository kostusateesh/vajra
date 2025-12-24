interface Props {
    department: string;
    totalIncidents: number;
    incidentsOpen: number;
    index: number;
    bgColor?: string;
}

const DepartmentHeader: React.FC<Props> = ({
    department,
    totalIncidents,
    incidentsOpen,
    index,
    bgColor = "#1E3A8A",
}) => {
    return (
        <div className="text-white rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:justify-between"
            style={{ backgroundColor: bgColor }}>
            <div>
                {index === 0 && (
                    <p className="font-semibold">
                        Incident Reported per department
                    </p>
                )}
                <p className="text-sm">
                    Department : {department}
                </p>
            </div>
            {index === 0 && (
                <div className="text-sm mt-2 sm:mt-0 space-y-1">
                    <p>Incidents Reported : {totalIncidents}</p>
                    <p>Incidents Open : {incidentsOpen}</p>
                    <p>Total Downtime : 7 min 22 sec</p>
                </div>
            )}
        </div>
    );
};

export default DepartmentHeader;
