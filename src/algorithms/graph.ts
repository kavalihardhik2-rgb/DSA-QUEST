import type { Step } from './types.ts';

export type GraphState = {
  nodes: string[];
  edges: [string, string][];
  visited: string[];
  frontier: string[];
  current: string | null;
};

export const BFS_C_CODE = [
  'void bfs(int start) {',
  '  enqueue(start); visited[start] = 1;',
  '  while (!isEmpty()) {',
  '    int u = dequeue();',
  '    for (int v : adj[u]) if (!visited[v]) { visited[v] = 1; enqueue(v); }',
  '  }',
  '}',
];

export const DFS_C_CODE = [
  'void dfs(int u) {',
  '  visited[u] = 1;',
  '  for (int v : adj[u]) {',
  '    if (!visited[v]) dfs(v);',
  '  }',
  '}',
];

export function generateGraphTraversalSteps(
  nodes: string[],
  edges: [string, string][],
  start: string,
  mode: 'bfs' | 'dfs',
): Step<GraphState>[] {
  if (nodes.length === 0 || !nodes.includes(start)) {
    return [
      {
        state: { nodes, edges, visited: [], frontier: [], current: null },
        highlight: [],
        codeLine: 1,
        note: nodes.length === 0 ? 'Empty graph.' : `Start node "${start}" not in graph.`,
      },
    ];
  }

  const adj = new Map<string, string[]>();
  nodes.forEach((n) => adj.set(n, []));
  for (const [u, v] of edges) {
    if (adj.has(u) && adj.has(v)) {
      adj.get(u)!.push(v);
      if (u !== v) adj.get(v)!.push(u);
    }
  }
  for (const list of adj.values()) list.sort();

  const steps: Step<GraphState>[] = [];
  const visited: string[] = [];
  const seen = new Set<string>();

  if (mode === 'bfs') {
    const queue: string[] = [start];
    seen.add(start);
    steps.push({
      state: { nodes, edges, visited: [], frontier: queue.slice(), current: null },
      highlight: [start],
      codeLine: 2,
      note: `Enqueued start node ${start}.`,
    });

    while (queue.length > 0) {
      const u = queue.shift()!;
      visited.push(u);
      steps.push({
        state: { nodes, edges, visited: visited.slice(), frontier: queue.slice(), current: u },
        highlight: [u],
        codeLine: 4,
        note: `Dequeued and visited ${u}.`,
      });
      for (const v of adj.get(u) || []) {
        if (!seen.has(v)) {
          seen.add(v);
          queue.push(v);
          steps.push({
            state: { nodes, edges, visited: visited.slice(), frontier: queue.slice(), current: u },
            highlight: [u, v],
            codeLine: 5,
            note: `Discovered unvisited neighbor ${v} from ${u}; enqueued ${v}.`,
          });
        }
      }
    }
  } else {
    const stack: string[] = [start];
    steps.push({
      state: { nodes, edges, visited: [], frontier: stack.slice(), current: null },
      highlight: [start],
      codeLine: 1,
      note: `Starting DFS at ${start}.`,
    });

    while (stack.length > 0) {
      const u = stack.pop()!;
      if (seen.has(u)) continue;
      seen.add(u);
      visited.push(u);
      const neighbors = (adj.get(u) || []).slice().reverse();
      for (const v of neighbors) {
        if (!seen.has(v)) stack.push(v);
      }
      steps.push({
        state: { nodes, edges, visited: visited.slice(), frontier: stack.slice(), current: u },
        highlight: [u],
        codeLine: 2,
        note: `Visited ${u} and pushed unvisited neighbors onto DFS stack.`,
      });
    }
  }

  return steps;
}
