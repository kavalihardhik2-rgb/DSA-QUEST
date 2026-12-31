import { describe, expect, it } from 'vitest';
import { generateGraphTraversalSteps } from './graph.ts';
import { generateHashingSteps } from './hashing.ts';
import { generateSortSteps, type SortAlgorithm } from './sorting.ts';

describe('Visualizer 5: Graph BFS & DFS', () => {
  it('handles empty graph and traverses connected graph', () => {
    const empty = generateGraphTraversalSteps([], [], 'A', 'bfs');
    expect(empty[0].state.visited).toEqual([]);

    const nodes = ['A', 'B', 'C', 'D'];
    const edges: [string, string][] = [['A', 'B'], ['A', 'C'], ['B', 'D']];
    const bfs = generateGraphTraversalSteps(nodes, edges, 'A', 'bfs');
    expect(bfs[bfs.length - 1].state.visited).toEqual(['A', 'B', 'C', 'D']);

    const dfs = generateGraphTraversalSteps(nodes, edges, 'A', 'dfs');
    expect(dfs[dfs.length - 1].state.visited).toEqual(['A', 'B', 'D', 'C']);
  });
});

describe('Visualizer 6: Hashing', () => {
  it('handles collisions in linear probing and chaining', () => {
    const lin = generateHashingSteps([10, 17, 24], 7, 'linear');
    expect(lin[lin.length - 1].state.linearSlots.slice(3, 6)).toEqual([10, 17, 24]);

    const chain = generateHashingSteps([10, 17, 24], 7, 'chaining');
    expect(chain[chain.length - 1].state.chains[3]).toEqual([10, 17, 24]);
  });
});

describe('Visualizer 7: Sorting', () => {
  const algos: SortAlgorithm[] = ['bubble', 'insertion', 'merge', 'quick'];

  it('handles empty, single-element, and duplicate inputs for all 4 algorithms', () => {
    for (const algo of algos) {
      expect(generateSortSteps([], algo)[0].state.items).toEqual([]);
      expect(generateSortSteps([9], algo).slice(-1)[0].state.items).toEqual([9]);
      expect(generateSortSteps([5, 1, 5, 3, 1], algo).slice(-1)[0].state.items).toEqual([
        1, 1, 3, 5, 5,
      ]);
    }
  });
});
