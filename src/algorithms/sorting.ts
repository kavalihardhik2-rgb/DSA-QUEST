import type { Step } from './types.ts';

export type SortAlgorithm = 'bubble' | 'insertion' | 'merge' | 'quick';

export type SortState = {
  items: number[];
  sortedIndices: number[];
};

export const SORT_C_CODES: Record<SortAlgorithm, string[]> = {
  bubble: [
    'for (int i = 0; i < n - 1; i++)',
    '  for (int j = 0; j < n - i - 1; j++)',
    '    if (a[j] > a[j + 1]) swap(&a[j], &a[j + 1]);',
  ],
  insertion: [
    'for (int i = 1; i < n; i++) {',
    '  int key = a[i], j = i - 1;',
    '  while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }',
    '  a[j + 1] = key;',
    '}',
  ],
  merge: [
    'void mergeSort(int a[], int l, int r) {',
    '  if (l >= r) return;',
    '  int m = l + (r - l) / 2;',
    '  mergeSort(a, l, m); mergeSort(a, m + 1, r);',
    '  merge(a, l, m, r);',
    '}',
  ],
  quick: [
    'void quickSort(int a[], int l, int r) {',
    '  if (l >= r) return;',
    '  int p = partition(a, l, r);',
    '  quickSort(a, l, p - 1); quickSort(a, p + 1, r);',
    '}',
  ],
};

export function generateSortSteps(input: number[], algo: SortAlgorithm): Step<SortState>[] {
  const a = input.slice();
  const n = a.length;
  const steps: Step<SortState>[] = [
    {
      state: { items: a.slice(), sortedIndices: [] },
      highlight: [],
      codeLine: 1,
      note: n === 0 ? 'Empty array.' : `Starting ${algo} sort on [${a.join(', ')}].`,
    },
  ];
  if (n <= 1) {
    if (n === 1) {
      steps.push({
        state: { items: a.slice(), sortedIndices: [0] },
        highlight: ['idx-0'],
        codeLine: 1,
        note: 'Single-element array is already sorted.',
      });
    }
    return steps;
  }

  if (algo === 'bubble') {
    const sorted: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swapped = true;
          steps.push({
            state: { items: a.slice(), sortedIndices: sorted.slice() },
            highlight: [`idx-${j}`, `idx-${j + 1}`],
            codeLine: 3,
            note: `Swapped ${a[j + 1]} and ${a[j]} at indices ${j}, ${j + 1}.`,
          });
        }
      }
      sorted.push(n - 1 - i);
      if (!swapped) break;
    }
    steps.push({
      state: { items: a.slice(), sortedIndices: Array.from({ length: n }, (_, k) => k) },
      highlight: [],
      codeLine: 1,
      note: `Bubble sort complete: [${a.join(', ')}].`,
    });
  } else if (algo === 'insertion') {
    for (let i = 1; i < n; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
      steps.push({
        state: { items: a.slice(), sortedIndices: Array.from({ length: i + 1 }, (_, k) => k) },
        highlight: [`idx-${j + 1}`],
        codeLine: 4,
        note: `Inserted ${key} into sorted prefix at index ${j + 1}.`,
      });
    }
  } else if (algo === 'merge') {
    function mergeSort(l: number, r: number): void {
      if (l >= r) return;
      const m = l + Math.floor((r - l) / 2);
      mergeSort(l, m);
      mergeSort(m + 1, r);
      const left = a.slice(l, m + 1);
      const right = a.slice(m + 1, r + 1);
      let i = 0;
      let j = 0;
      let k = l;
      while (i < left.length && j < right.length) {
        a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
      }
      while (i < left.length) a[k++] = left[i++];
      while (j < right.length) a[k++] = right[j++];
      const hi = Array.from({ length: r - l + 1 }, (_, idx) => `idx-${l + idx}`);
      steps.push({
        state: { items: a.slice(), sortedIndices: l === 0 && r === n - 1 ? Array.from({ length: n }, (_, idx) => idx) : [] },
        highlight: hi,
        codeLine: 5,
        note: `Merged range [${l}..${r}] into [${a.slice(l, r + 1).join(', ')}].`,
      });
    }
    mergeSort(0, n - 1);
  } else {
    const fixed = new Set<number>();
    function quickSort(l: number, r: number): void {
      if (l > r) return;
      if (l === r) {
        fixed.add(l);
        return;
      }
      const pivot = a[r];
      let i = l;
      for (let j = l; j < r; j++) {
        if (a[j] <= pivot) {
          [a[i], a[j]] = [a[j], a[i]];
          i++;
        }
      }
      [a[i], a[r]] = [a[r], a[i]];
      fixed.add(i);
      steps.push({
        state: { items: a.slice(), sortedIndices: Array.from(fixed) },
        highlight: [`idx-${i}`],
        codeLine: 3,
        note: `Partitioned around pivot ${pivot}; placed at index ${i}.`,
      });
      quickSort(l, i - 1);
      quickSort(i + 1, r);
    }
    quickSort(0, n - 1);
    steps.push({
      state: { items: a.slice(), sortedIndices: Array.from({ length: n }, (_, idx) => idx) },
      highlight: [],
      codeLine: 1,
      note: `Quick sort complete: [${a.join(', ')}].`,
    });
  }

  return steps;
}
