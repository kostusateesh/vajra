import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Legend,
} from "recharts";

const WorkOrderStats = () => {
    const data = [
        { name: "Incidents", Open: 20, Closed: 38 },
        { name: "Work Order", Open: 15, Closed: 10 },
        { name: "Check Outs", Open: 17, Closed: 35 },
    ];

    return (
        <div className="bg-white rounded-2xl shadow w-full max-w-3xl mx-auto">
            <div className="w-full h-[210px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                        barSize={40}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />

                        <Tooltip
                            cursor={{ opacity: 0.1 }}
                            contentStyle={{
                                borderRadius: "8px",
                                fontSize: "12px",
                                fontWeight: 600,
                            }}
                        />

                        <Legend wrapperStyle={{ fontSize: "12px" }} />


                        <Bar dataKey="Open" fill="#1E3A8A" radius={[0, 6, 6, 0]} />
                        <Bar dataKey="Closed" fill="#56ABF8" radius={[0, 6, 6, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default WorkOrderStats;
