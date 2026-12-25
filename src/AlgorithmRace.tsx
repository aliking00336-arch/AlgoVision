import { useMemo } from "react";
import { runAlgorithm, type Algorithm } from "./algorithms";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";

const sortingAlgorithms: Algorithm[] = [
  "Bubble Sort",
  "Selection Sort",
  "Merge Sort",
  "Quick Sort"
];

export default function AlgorithmRace({ data }: { data: number[] }) {
  const results = useMemo(() => {
    return sortingAlgorithms.map(name => {
      // Warm-up runs
for (let i = 0; i < 5; i++) {
  runAlgorithm(name, data, 0);
}

// Measure average execution time
const benchmarkStart = performance.now();

for (let i = 0; i < 50; i++) {
  runAlgorithm(name, data, 0);
}

const averageTime = (performance.now() - benchmarkStart) / 50;

const result = runAlgorithm(name, data, 0);

      return {
        name,
        comparisons: result.comparisons,
        swaps: result.swaps,
        time: averageTime,
        correct: result.result.every(
          (value, i, arr) => i === 0 || arr[i - 1] <= value
        )
      };
    });
  }, [data]);

  const minimum = Math.min(...results.map(r => r.comparisons));

  return (
    <section className="panel">
      <h2>Algorithm Race Lab</h2>
      <p>Compare sorting algorithms on the same input array.</p>

      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={results}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="comparisons" fill="#2563eb" />
            <Bar dataKey="swaps" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="metrics">
        {results.map(r => (
          <article key={r.name}>
            <b>{r.name}</b>
            <p>Comparisons: {r.comparisons}</p>
            <p>Swaps: {r.swaps}</p>
            <p>Average Time (50 runs): {r.time.toFixed(3)} ms</p>
            <p>Sorted order: {r.correct ? "Valid" : "Invalid"}</p>
            {r.comparisons === minimum &&
              <p style={{ color: "#15803d", fontWeight: 700 }}>
                Fewest comparisons
              </p>}
          </article>
        ))}
      </div>

      <p>
        Time includes visualization step generation.
        Merge Sort writes are not counted as swaps.
      </p>
    </section>
  );
}
