import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function RevenueChart() {
  const data = [
    {
      name: "Jan",
      revenue: 400,
    },
    {
      name: "Feb",
      revenue: 700,
    },
    {
      name: "Mar",
      revenue: 1200,
    },
    {
      name: "Apr",
      revenue: 900,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">
        Revenue Chart
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;