import type { Step } from './types.ts';

export type HashingState = {
  mode: 'linear' | 'chaining';
  tableSize: number;
  linearSlots: (number | null)[];
  chains: number[][];
};

export const LINEAR_PROBING_C_CODE = [
  'void insertLinear(int key) {',
  '  int idx = key % M;',
  '  while (table[idx] != EMPTY) idx = (idx + 1) % M;',
  '  table[idx] = key;',
  '}',
];

export const CHAINING_C_CODE = [
  'void insertChain(int key) {',
  '  int idx = key % M;',
  '  pushFront(&chains[idx], key);',
  '}',
];

export function generateHashingSteps(
  keys: number[],
  tableSize = 7,
  mode: 'linear' | 'chaining' = 'linear',
): Step<HashingState>[] {
  const linearSlots: (number | null)[] = Array(tableSize).fill(null);
  const chains: number[][] = Array.from({ length: tableSize }, () => []);

  const steps: Step<HashingState>[] = [
    {
      state: {
        mode,
        tableSize,
        linearSlots: linearSlots.slice(),
        chains: chains.map((c) => c.slice()),
      },
      highlight: [],
      codeLine: 1,
      note: `Initialized hash table of size ${tableSize} (${mode === 'linear' ? 'linear probing' : 'chaining'}).`,
    },
  ];

  for (const key of keys) {
    const base = ((key % tableSize) + tableSize) % tableSize;
    if (mode === 'linear') {
      let idx = base;
      let probes = 0;
      while (linearSlots[idx] !== null && probes < tableSize) {
        idx = (idx + 1) % tableSize;
        probes++;
      }
      if (probes >= tableSize) {
        steps.push({
          state: {
            mode,
            tableSize,
            linearSlots: linearSlots.slice(),
            chains: chains.map((c) => c.slice()),
          },
          highlight: [],
          codeLine: 3,
          note: `Hash table is full; could not insert ${key}.`,
        });
      } else {
        linearSlots[idx] = key;
        steps.push({
          state: {
            mode,
            tableSize,
            linearSlots: linearSlots.slice(),
            chains: chains.map((c) => c.slice()),
          },
          highlight: [`slot-${idx}`],
          codeLine: 4,
          note:
            probes === 0
              ? `h(${key}) = ${base}; inserted ${key} at slot ${idx}.`
              : `h(${key}) = ${base} collided (${probes} probe(s)); inserted at slot ${idx}.`,
        });
      }
    } else {
      chains[base].push(key);
      steps.push({
        state: {
          mode,
          tableSize,
          linearSlots: linearSlots.slice(),
          chains: chains.map((c) => c.slice()),
        },
        highlight: [`slot-${base}`],
        codeLine: 3,
        note: `h(${key}) = ${base}; appended ${key} to chain[${base}].`,
      });
    }
  }

  return steps;
}
