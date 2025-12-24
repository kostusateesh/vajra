import React, { useState, useEffect } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    ResponsiveContainer,
    CartesianGrid,
    Tooltip,
} from "recharts";

const data = [
    { name: "NICU", Open: 20, Closed: 7 },
    { name: "Radiology", Open: 6, Closed: 8 },
    { name: "Nursing", Open: 10, Closed: 9 },
    { name: "Trauma", Open: 6, Closed: 4 },
    { name: "Oncology", Open: 2, Closed: 3 },
];

const useIsMobile = () => {
    const [mobile, setMobile] = useState(window.innerWidth < 1024);
    useEffect(() => {
        const onResize = () => setMobile(window.innerWidth < 1024);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);
    return mobile;
};

const WorkOrderBarChart: React.FC = () => {
    const isMobile = useIsMobile();

    return (
        <div className="bg-white rounded-xl shadow p-6 sm:p-10 w-full h-[350px]">
           
            <div className="w-full px-4 py-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-sm font-semibold text-gray-900">
                    Work Order Reported - 12
                </h3>

                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-700">
                        <span className="w-3 h-3 bg-[#1E3A8A] rounded-sm"></span> Open
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-700">
                        <span className="w-3 h-3 bg-[#A5B4FC] rounded-sm"></span> Closed
                    </div>
                </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
                {isMobile ? (
                    <BarChart data={data} margin={{ top: 20, right: 10, left: 10, bottom: 20 }}>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="name" type="category" tick={{ fontSize: 12 }} />
                        <YAxis type="number" tick={{ fontSize: 12 }} />
                        <Tooltip />

                        <Bar dataKey="Open" fill="#1E3A8A" radius={[0, 6, 6, 0]} />
                        <Bar dataKey="Closed" fill="#A5B4FC" radius={[0, 6, 6, 0]} />
                    </BarChart>
                ) : (
                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{ top: 10, right: 20, left: 40, bottom: 10 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" tick={{ fontSize: 12 }} />
                        <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} />
                        <Tooltip />

                        <Bar dataKey="Open" fill="#1E3A8A" radius={[0, 6, 6, 0]} />
                        <Bar dataKey="Closed" fill="#A5B4FC" radius={[0, 6, 6, 0]} />
                    </BarChart>
                )}
            </ResponsiveContainer>
        </div>
    );
};

export default WorkOrderBarChart;
