import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function CategoryChart({
  products,
}) {
  const categoryData = {};

  products.forEach(
    (product) => {
      categoryData[
        product.category
      ] =
        (categoryData[
          product.category
        ] || 0) + 1;
    }
  );

  const data =
    Object.entries(
      categoryData
    ).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

  const COLORS = [
    "#16a34a",
    "#2563eb",
    "#f97316",
    "#9333ea",
    "#dc2626",
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">
        Product Categories
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            label
            outerRadius={120}
          >
            {data.map(
              (_, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index %
                        COLORS.length
                    ]
                  }
                />
              )
            )}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CategoryChart;