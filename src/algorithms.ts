export type Algorithm =
  | "Linear Search"
  | "Binary Search"
  | "Bubble Sort"
  | "Selection Sort"
  | "Merge Sort"
  | "Quick Sort";

export type Step = {
  array: number[];
  active: number[];
  comparisons: number;
  swaps: number;
  message: string;
};

export function runAlgorithm(
  algorithm: Algorithm,
  input: number[],
  target: number
) {
  const a = [...input];
  const steps: Step[] = [];
  let comparisons = 0;
  let swaps = 0;
  let found = -1;

  function record(active: number[], message: string) {
    steps.push({
      array: [...a],
      active,
      comparisons,
      swaps,
      message
    });
  }

  function compare(i: number, j: number) {
    comparisons++;
    record([i, j], "Comparing elements");
  }

  function swap(i: number, j: number) {
    if (i === j) return;
    [a[i], a[j]] = [a[j], a[i]];
    swaps++;
    record([i, j], "Swapping elements");
  }

  const start = performance.now();
  record([], "Starting " + algorithm);

  if (algorithm === "Linear Search") {
    for (let i = 0; i < a.length; i++) {
      comparisons++;
      record([i], "Checking index " + i);
      if (a[i] === target) {
        found = i;
        break;
      }
    }
  }

  if (algorithm === "Binary Search") {
    a.sort((x, y) => x - y);
    record([], "Array sorted for binary search");
    let low = 0, high = a.length - 1;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      comparisons++;
      record([mid], "Checking middle index " + mid);
      if (a[mid] === target) {
        found = mid;
        break;
      }
      if (a[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
  }

  if (algorithm === "Bubble Sort") {
    for (let i = 0; i < a.length - 1; i++) {
      let changed = false;
      for (let j = 0; j < a.length - i - 1; j++) {
        compare(j, j + 1);
        if (a[j] > a[j + 1]) {
          swap(j, j + 1);
          changed = true;
        }
      }
      if (!changed) break;
    }
  }

  if (algorithm === "Selection Sort") {
    for (let i = 0; i < a.length - 1; i++) {
      let min = i;
      for (let j = i + 1; j < a.length; j++) {
        compare(min, j);
        if (a[j] < a[min]) min = j;
      }
      swap(i, min);
    }
  }

  if (algorithm === "Merge Sort") {
    function mergeSort(left: number, right: number) {
      if (left >= right) return;
      const mid = Math.floor((left + right) / 2);
      mergeSort(left, mid);
      mergeSort(mid + 1, right);

      const temp = a.slice(left, right + 1);
      let i = 0, j = mid - left + 1, k = left;
      const end = right - left + 1;

      while (i <= mid - left && j < end) {
        comparisons++;
        record([left + i, left + j], "Comparing merge halves");
        if (temp[i] <= temp[j]) a[k++] = temp[i++];
        else a[k++] = temp[j++];
        record([k - 1], "Merging elements");
      }

      while (i <= mid - left) {
        a[k++] = temp[i++];
        record([k - 1], "Copying remaining element");
      }
      while (j < end) {
        a[k++] = temp[j++];
        record([k - 1], "Copying remaining element");
      }
    }
    mergeSort(0, a.length - 1);
  }

  if (algorithm === "Quick Sort") {
    function quickSort(low: number, high: number) {
      if (low >= high) return;
      const pivot = a[high];
      record([high], "Pivot selected");
      let i = low;

      for (let j = low; j < high; j++) {
        compare(j, high);
        if (a[j] <= pivot) {
          swap(i, j);
          i++;
        }
      }
      swap(i, high);
      record([i], "Pivot placed");
      quickSort(low, i - 1);
      quickSort(i + 1, high);
    }
    quickSort(0, a.length - 1);
  }

  const time = performance.now() - start;
  record([], "Completed");

  return { steps, comparisons, swaps, time, found, result: a };
}
