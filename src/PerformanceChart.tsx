import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

type Props = {
  comparisons: number;
  swaps: number;
};

export default function PerformanceChart({
  comparisons, swaps
}: Props) {
  const data = [
    { name: "Comparisons", count: comparisons },
    { name: "Swaps", count: swaps }
  ];

  return (
    <section className="panel">
      <h2>Performance Chart</h2>
      <div style={{ width: "100%", height: 280 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#2563eb"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
