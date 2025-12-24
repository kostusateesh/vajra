
const WorkOrderChart = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 mt-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h3 className="font-semibold text-sm">
          Incident Reported - 12
        </h3>

        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-500 rounded-full" />
            Open
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-blue-200 rounded-full" />
            Closed
          </span>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[600px] space-y-4">
          
          {[
            { label: "Neonatal intensive care unit", open: 20, closed: 7 },
            { label: "Radiology", open: 6, closed: 8 },
            { label: "Nursing Department", open: 10, closed: 9 },
            { label: "Trauma and Emergency care", open: 6, closed: 4 },
            { label: "Oncology", open: 2, closed: 3 },
          ].map((item, index) => (
            <div key={index}>
              <p className="text-xs mb-1">{item.label}</p>

              <div className="flex items-center gap-2">
                <div
                  className="h-6 bg-blue-500 rounded"
                  style={{ width: `${item.open * 10}px` }}
                />
                <div
                  className="h-6 bg-blue-200 rounded"
                  style={{ width: `${item.closed * 10}px` }}
                />
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default WorkOrderChart;
