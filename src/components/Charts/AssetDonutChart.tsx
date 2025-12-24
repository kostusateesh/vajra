import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const pieData = [
  { name: "Working", value: 120 },
  { name: "Not Working", value: 80 },
  { name: "Discarded", value: 40 },
];

const COLORS = ["#1E3A8A", "#EC4899", "#60A5FA"];

const AssetDonutChart = () => {
  return (
    <div className="bg-white rounded-xl shadow p-4 h-[260px]">
      <h3 className="text-sm font-semibold mb-3">Assets Status</h3>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pieData}
            innerRadius={60}
            outerRadius={90}
            dataKey="value"
          >
            {pieData.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetDonutChart;
