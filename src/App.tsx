import PerformanceChart from "./PerformanceChart";
import AlgorithmRace from "./AlgorithmRace";
import { useEffect, useMemo, useState } from "react";
import { Play, Pause, RotateCcw, SkipBack, SkipForward, BarChart3, Activity } from "lucide-react";
import { runAlgorithm, type Algorithm } from "./algorithms";
import "./App.css";

const algorithms: Algorithm[] = [
  "Linear Search", "Binary Search", "Bubble Sort",
  "Selection Sort", "Merge Sort", "Quick Sort"
];

const complexity: Record<Algorithm, string[]> = {
  "Linear Search": ["O(1)", "O(n)", "O(n)", "O(1)"],
  "Binary Search": ["O(1)", "O(log n)", "O(log n)", "O(1)"],
  "Bubble Sort": ["O(n)", "O(n²)", "O(n²)", "O(1)"],
  "Selection Sort": ["O(n²)", "O(n²)", "O(n²)", "O(1)"],
  "Merge Sort": ["O(n log n)", "O(n log n)", "O(n log n)", "O(n)"],
  "Quick Sort": ["O(n log n)", "O(n log n)", "O(n²)", "O(log n) avg"]
};

function App() {
  const [algorithm, setAlgorithm] = useState<Algorithm>("Bubble Sort");
  const [input, setInput] = useState("45, 12, 78, 34, 23, 56, 9");
  const [target, setTarget] = useState("34");
  const [data, setData] = useState([45, 12, 78, 34, 23, 56, 9]);
  const [searchTarget, setSearchTarget] = useState(34);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(500);
  const [error, setError] = useState("");

  const run = useMemo(() => runAlgorithm(algorithm, data, searchTarget),
    [algorithm, data, searchTarget]);
  const step = run.steps[index] ?? run.steps[0];
  const isSearch = algorithm.includes("Search");

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index >= run.steps.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, index, speed, run.steps.length]);

  function reset() {
    setPlaying(false);
    setIndex(0);
  }

  function load() {
    const parts = input.split(",").map(s => s.trim());
    const values = parts.map(Number);
    if (!parts.length || parts.length > 30 ||
      parts.some(s => s === "" || !Number.isFinite(Number(s))) ||
      (isSearch && (target.trim() === "" || !Number.isFinite(Number(target))))) {
      setError("Enter 1–30 valid comma-separated numbers and a valid target.");
      return;
    }
    setError("");
    setData(values);
    setSearchTarget(Number(target));
    reset();
  }

  const max = Math.max(1, ...step.array.map(Math.abs));
    const isSorted = data.every(
    (value, i) => i === 0 || data[i - 1] <= value
  );

  const searchRecommendation = isSorted
    ? "Binary Search"
    : "Linear Search";

  const searchReason = isSorted
    ? "Your array is sorted, so Binary Search can reduce search comparisons."
    : "Your array is unsorted, so Linear Search works without sorting first.";

  const sortRecommendation =
    data.length <= 10 ? "Bubble Sort" : "Merge Sort";

  const sortReason =
    data.length <= 10
      ? "For a small dataset, Bubble Sort is easy to visualize and understand."
      : "For a larger dataset, Merge Sort provides predictable O(n log n) performance.";

  return (
    <main className="app">
      <header className="header">
        <div className="brand"><Activity size={28}/> AlgoVision</div>
        <span>Data Structures Lab</span>
      </header>

      <section className="intro">
        <h1>Algorithm Visualizer</h1>
        <p>Explore searching and sorting algorithms step by step.</p>
      </section>

      <section className="panel">
        <h2>Algorithm Controls</h2>
        <div className="controls">
          <label>Algorithm
            <select value={algorithm} onChange={e => {
              setAlgorithm(e.target.value as Algorithm); reset(); setError("");
            }}>
              {algorithms.map(a => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label>Custom array
            <input value={input} onChange={e => setInput(e.target.value)}/>
          </label>
          {isSearch && <label>Target
            <input value={target} onChange={e => setTarget(e.target.value)}/>
          </label>}
          <button onClick={load}>Load Data</button>
        </div>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <div className="sectionhead">
          <h2>Live Visualization</h2>
          <span className="pill">Step {index + 1} / {run.steps.length}</span>
        </div>
        <div className="visual">
          {step.array.map((v, i) =>
            <div className="barwrap" key={i}>
              <div className={"bar " + (step.active.includes(i) ? "active" : "")}
                style={{height: `${25 + Math.abs(v) / max * 155}px`}}>
                {v}
              </div>
              <small>{i}</small>
            </div>
          )}
        </div>
        <p className="message">{step.message}</p>
        {isSearch && index === run.steps.length - 1 &&
          <p>{run.found >= 0 ? `Found at index ${run.found}` : "Target not found"}</p>}
        <div className="actions">
          <button onClick={() => {
            if (index === run.steps.length - 1) setIndex(0);
            setPlaying(!playing);
          }}>{playing ? <Pause size={17}/> : <Play size={17}/>} {playing ? "Pause" : "Play"}</button>
          <button onClick={() => {setPlaying(false); setIndex(Math.max(0,index-1));}}><SkipBack size={17}/> Previous</button>
          <button onClick={() => {setPlaying(false); setIndex(Math.min(run.steps.length-1,index+1));}}>Next <SkipForward size={17}/></button>
          <button onClick={reset}><RotateCcw size={17}/> Reset</button>
          <label>Speed
            <select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
              <option value={1000}>Slow</option>
              <option value={500}>Normal</option>
              <option value={150}>Fast</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel">
        <h2><BarChart3 size={22}/> Performance Metrics</h2>
        <div className="metrics">
          <article>Comparisons<strong>{step.comparisons}</strong></article>
          <article>Swaps<strong>{step.swaps}</strong></article>
          <article>Run time<strong>{run.time.toFixed(3)} ms</strong></article>
        </div>
        <p>Runtime includes visualization step generation.</p>
      </section>

      <PerformanceChart comparisons={step.comparisons} swaps={step.swaps} />

      <section className="panel">
        <h2>Complexity Analysis</h2>
        <div className="metrics">
          {["Best Case", "Average Case", "Worst Case", "Space"].map((label,i) =>
            <article key={label}>{label}<strong>{complexity[algorithm][i]}</strong></article>)}
        </div>
      </section>
      <section className="panel">
  <h2>Smart Algorithm Advisor</h2>
  <p>Recommendations based on your current dataset.</p>

  <div className="metrics">
    <article>
      <b>Recommended Search</b>
      <strong>{searchRecommendation}</strong>
      <p>{searchReason}</p>
      <p>Time Complexity: {isSorted ? "O(log n)" : "O(n)"}</p>
    </article>

    <article>
      <b>Recommended Sorting</b>
      <strong>{sortRecommendation}</strong>
      <p>{sortReason}</p>
      <p>Time Complexity: {sortRecommendation === "Merge Sort" ? "O(n log n)" : "O(n²)"}</p>
    </article>
  </div>

  <p>Dataset size: {data.length} elements</p>
  <p>Array status: {isSorted ? "Sorted" : "Unsorted"}</p>
</section>
      <AlgorithmRace data={data} />
    </main>
  );
}

export default App;





