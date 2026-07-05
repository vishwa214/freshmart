import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function RevenueTrendChart({
  orders,
}) {
  const revenueByDay = {};

  orders.forEach((order) => {
    const day = new Date(
      order.createdAt
    ).toLocaleDateString();

    revenueByDay[day] =
      (revenueByDay[day] || 0) +
      order.totalAmount;
  });

  const data = Object.entries(
    revenueByDay
  ).map(([date, revenue]) => ({
    date,
    revenue,
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">
        Revenue Trend
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#16a34a"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueTrendChart;