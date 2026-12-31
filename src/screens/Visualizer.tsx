import { useEffect, useMemo, useState } from 'react';
import { BST_C_CODE, generateBstSteps, type BstNode, type BstOp } from '../algorithms/bst.ts';
import { BFS_C_CODE, DFS_C_CODE, generateGraphTraversalSteps } from '../algorithms/graph.ts';
import {
  CHAINING_C_CODE,
  generateHashingSteps,
  LINEAR_PROBING_C_CODE,
} from '../algorithms/hashing.ts';
import { generateLinkedListSteps, LINKED_LIST_C_CODE, type LinkedListOp } from '../algorithms/linkedList.ts';
import {
  CIRCULAR_QUEUE_C_CODE,
  generateCircularQueueSteps,
  generateLinearQueueSteps,
  LINEAR_QUEUE_C_CODE,
} from '../algorithms/queue.ts';
import { generateSortSteps, SORT_C_CODES, type SortAlgorithm } from '../algorithms/sorting.ts';
import {
  generateInfixToPostfixSteps,
  generatePostfixEvalSteps,
  generateStackSteps,
  INFIX_C_CODE,
  POSTFIX_EVAL_C_CODE,
  STACK_C_CODE,
} from '../algorithms/stack.ts';
import type { Step } from '../algorithms/types.ts';

type VisualizerId =
  | 'stack'
  | 'infix'
  | 'postfix'
  | 'linearQueue'
  | 'circularQueue'
  | 'linkedList'
  | 'bst'
  | 'bfs'
  | 'dfs'
  | 'hashLinear'
  | 'hashChain'
  | 'sort';

const VISUALIZER_TABS: { id: VisualizerId; label: string }[] = [
  { id: 'stack', label: 'Stack' },
  { id: 'infix', label: 'Infix → Postfix' },
  { id: 'postfix', label: 'Postfix Eval' },
  { id: 'linearQueue', label: 'Linear Queue' },
  { id: 'circularQueue', label: 'Circular Queue' },
  { id: 'linkedList', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'bfs', label: 'Graph BFS' },
  { id: 'dfs', label: 'Graph DFS' },
  { id: 'hashLinear', label: 'Hash (Linear)' },
  { id: 'hashChain', label: 'Hash (Chain)' },
  { id: 'sort', label: 'Sorting' },
];

function parseNumberList(raw: string, maxLen: number): { values: number[]; error?: string } {
  const parts = raw
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length > maxLen) {
    return { values: [], error: `Please enter at most ${maxLen} numbers.` };
  }
  const values: number[] = [];
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < -999 || n > 999) {
      return { values: [], error: `Invalid integer "${p}" (use -999..999).` };
    }
    values.push(n);
  }
  return { values };
}

function BstSvg({ root, highlight }: { root: BstNode | null; highlight: string[] }) {
  if (!root) return <div className="viz-empty">Empty BST</div>;
  const nodes: { val: number; x: number; y: number; px?: number; py?: number }[] = [];
  function layout(node: BstNode | null, x: number, y: number, spread: number, px?: number, py?: number) {
    if (!node) return;
    nodes.push({ val: node.value, x, y, px, py });
    layout(node.left, x - spread, y + 54, Math.max(26, spread * 0.54), x, y);
    layout(node.right, x + spread, y + 54, Math.max(26, spread * 0.54), x, y);
  }
  layout(root, 200, 30, 85);

  return (
    <svg viewBox="0 0 400 230" className="viz-svg" aria-label="Binary Search Tree">
      {nodes.map((n) =>
        n.px !== undefined && n.py !== undefined ? (
          <line
            key={`edge-${n.val}`}
            x1={n.px}
            y1={n.py}
            x2={n.x}
            y2={n.y}
            stroke="var(--border)"
            strokeWidth={2}
          />
        ) : null,
      )}
      {nodes.map((n) => {
        const hi = highlight.includes(`bst-${n.val}`);
        return (
          <g key={`node-${n.val}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r={18}
              fill={hi ? 'rgba(0,212,255,0.22)' : 'var(--bg3)'}
              stroke={hi ? 'var(--accent)' : 'var(--border)'}
              strokeWidth={2}
            />
            <text
              x={n.x}
              y={n.y + 5}
              textAnchor="middle"
              fill="var(--text)"
              fontSize="12"
              fontFamily="var(--mono)"
            >
              {n.val}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Visualizer({
  onBack,
  onStepExplore,
}: {
  onBack: () => void;
  onStepExplore?: () => void;
}) {
  const [activeId, setActiveId] = useState<VisualizerId>('stack');
  const [inputText, setInputText] = useState('10, 20, 30');
  const [infixInput, setInfixInput] = useState('(A+B)*C');
  const [postfixInput, setPostfixInput] = useState('5 3 2 * +');
  const [bstOp, setBstOp] = useState<'insert' | 'delete' | 'search' | 'inorder'>('insert');
  const [bstVal, setBstVal] = useState('45');
  const [llOp, setLlOp] = useState<'insertFront' | 'insertEnd' | 'deleteValue' | 'reverse'>('reverse');
  const [llVal, setLlVal] = useState('25');
  const [sortAlgo, setSortAlgo] = useState<SortAlgorithm>('bubble');
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(900);

  const { steps, codeLines, error } = useMemo((): {
    steps: Step<unknown>[];
    codeLines: string[];
    error?: string;
  } => {
    if (activeId === 'stack') {
      const parsed = parseNumberList(inputText, 6);
      if (parsed.error) return { steps: [], codeLines: STACK_C_CODE, error: parsed.error };
      const ops = parsed.values.map((v) => ({ type: 'push' as const, value: v }));
      if (parsed.values.length > 0) ops.push({ type: 'pop' as never, value: 0 } as never);
      const stackOps = [
        ...parsed.values.map((v) => ({ type: 'push' as const, value: v })),
        ...(parsed.values.length > 0 ? [{ type: 'pop' as const }] : []),
      ];
      return { steps: generateStackSteps(stackOps, 6), codeLines: STACK_C_CODE };
    }
    if (activeId === 'infix') {
      const clean = infixInput.replace(/\s+/g, '');
      if (clean.length > 15) {
        return { steps: [], codeLines: INFIX_C_CODE, error: 'Keep infix expression ≤ 15 characters.' };
      }
      if (!/^[a-zA-Z0-9+\-*/^()]*$/.test(clean)) {
        return { steps: [], codeLines: INFIX_C_CODE, error: 'Use letters/digits and + - * / ^ ( ) only.' };
      }
      return { steps: generateInfixToPostfixSteps(clean), codeLines: INFIX_C_CODE };
    }
    if (activeId === 'postfix') {
      const toks = postfixInput.trim().split(/\s+/).filter(Boolean);
      if (toks.length > 12) {
        return { steps: [], codeLines: POSTFIX_EVAL_C_CODE, error: 'Keep postfix expression ≤ 12 tokens.' };
      }
      return { steps: generatePostfixEvalSteps(postfixInput), codeLines: POSTFIX_EVAL_C_CODE };
    }
    if (activeId === 'linearQueue' || activeId === 'circularQueue') {
      const parsed = parseNumberList(inputText, 6);
      if (parsed.error) {
        return {
          steps: [],
          codeLines: activeId === 'linearQueue' ? LINEAR_QUEUE_C_CODE : CIRCULAR_QUEUE_C_CODE,
          error: parsed.error,
        };
      }
      const ops = [
        ...parsed.values.map((v) => ({ type: 'enqueue' as const, value: v })),
        ...(parsed.values.length > 0 ? [{ type: 'dequeue' as const }] : []),
      ];
      return activeId === 'linearQueue'
        ? { steps: generateLinearQueueSteps(ops, 6), codeLines: LINEAR_QUEUE_C_CODE }
        : { steps: generateCircularQueueSteps(ops, 6), codeLines: CIRCULAR_QUEUE_C_CODE };
    }
    if (activeId === 'linkedList') {
      const parsed = parseNumberList(inputText, 7);
      if (parsed.error) return { steps: [], codeLines: LINKED_LIST_C_CODE, error: parsed.error };
      const v = Number(llVal);
      if (llOp !== 'reverse' && (!Number.isInteger(v) || v < -999 || v > 999)) {
        return { steps: [], codeLines: LINKED_LIST_C_CODE, error: 'Enter a valid integer value.' };
      }
      const op: LinkedListOp =
        llOp === 'reverse' ? { type: 'reverse' } : { type: llOp, value: v };
      return { steps: generateLinkedListSteps(parsed.values, [op]), codeLines: LINKED_LIST_C_CODE };
    }
    if (activeId === 'bst') {
      const parsed = parseNumberList(inputText, 8);
      if (parsed.error) return { steps: [], codeLines: BST_C_CODE, error: parsed.error };
      const v = Number(bstVal);
      if (bstOp !== 'inorder' && (!Number.isInteger(v) || v < -999 || v > 999)) {
        return { steps: [], codeLines: BST_C_CODE, error: 'Enter a valid integer key.' };
      }
      const op: BstOp =
        bstOp === 'inorder'
          ? { type: 'traverse', order: 'inorder' }
          : { type: bstOp, value: v };
      return { steps: generateBstSteps(parsed.values, [op]), codeLines: BST_C_CODE };
    }
    if (activeId === 'bfs' || activeId === 'dfs') {
      const nodes = ['A', 'B', 'C', 'D', 'E'];
      const edges: [string, string][] = [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'D'],
        ['C', 'E'],
      ];
      return {
        steps: generateGraphTraversalSteps(nodes, edges, 'A', activeId),
        codeLines: activeId === 'bfs' ? BFS_C_CODE : DFS_C_CODE,
      };
    }
    if (activeId === 'hashLinear' || activeId === 'hashChain') {
      const parsed = parseNumberList(inputText, 7);
      const code = activeId === 'hashLinear' ? LINEAR_PROBING_C_CODE : CHAINING_C_CODE;
      if (parsed.error) return { steps: [], codeLines: code, error: parsed.error };
      return {
        steps: generateHashingSteps(parsed.values, 7, activeId === 'hashLinear' ? 'linear' : 'chaining'),
        codeLines: code,
      };
    }
    const parsed = parseNumberList(inputText, 8);
    if (parsed.error) return { steps: [], codeLines: SORT_C_CODES[sortAlgo], error: parsed.error };
    return {
      steps: generateSortSteps(parsed.values, sortAlgo),
      codeLines: SORT_C_CODES[sortAlgo],
    };
  }, [activeId, inputText, infixInput, postfixInput, bstOp, bstVal, llOp, llVal, sortAlgo]);

  useEffect(() => {
    setStepIndex(0);
    setPlaying(false);
  }, [activeId, inputText, infixInput, postfixInput, bstOp, bstVal, llOp, llVal, sortAlgo]);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    if (stepIndex >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setStepIndex((i) => (i + 1 < steps.length ? i + 1 : i));
    }, speedMs);
    return () => window.clearInterval(id);
  }, [playing, stepIndex, steps.length, speedMs]);

  const currentStep = steps[Math.min(stepIndex, Math.max(0, steps.length - 1))];

  return (
    <main className="screen map-screen">
      <div className="flex-row" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Map
        </button>
        <div className="section-title">🔬 Step-by-Step Visualizers</div>
      </div>

      <div className="viz-tabs" role="tablist" aria-label="Algorithm visualizers">
        {VISUALIZER_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeId === t.id}
            className={`viz-tab${activeId === t.id ? ' active' : ''}`}
            onClick={() => {
              setActiveId(t.id);
              if (t.id === 'bst') setInputText('50, 30, 70, 20, 40');
              else if (t.id === 'hashLinear' || t.id === 'hashChain') setInputText('10, 17, 24, 5');
              else if (t.id === 'sort') setInputText('40, 10, 30, 20, 50');
              else setInputText('10, 20, 30');
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="viz-controls-card">
        {activeId === 'infix' ? (
          <label className="viz-input-row">
            <span>Infix expression:</span>
            <input
              type="text"
              value={infixInput}
              onChange={(e) => setInfixInput(e.target.value)}
              placeholder="(A+B)*C"
            />
          </label>
        ) : activeId === 'postfix' ? (
          <label className="viz-input-row">
            <span>Postfix tokens (space-separated):</span>
            <input
              type="text"
              value={postfixInput}
              onChange={(e) => setPostfixInput(e.target.value)}
              placeholder="5 3 2 * +"
            />
          </label>
        ) : activeId === 'bfs' || activeId === 'dfs' ? (
          <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
            Sample graph: A–B, A–C, B–D, C–E (starting from A)
          </div>
        ) : (
          <div className="viz-input-group">
            <label className="viz-input-row">
              <span>Numbers (comma-separated):</span>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="10, 20, 30"
              />
            </label>
            {activeId === 'linkedList' && (
              <div className="viz-subcontrols">
                <select value={llOp} onChange={(e) => setLlOp(e.target.value as typeof llOp)}>
                  <option value="insertFront">Insert Front</option>
                  <option value="insertEnd">Insert End</option>
                  <option value="deleteValue">Delete Value</option>
                  <option value="reverse">Reverse List</option>
                </select>
                {llOp !== 'reverse' && (
                  <input
                    type="number"
                    value={llVal}
                    onChange={(e) => setLlVal(e.target.value)}
                    style={{ width: 80 }}
                    aria-label="Linked list value"
                  />
                )}
              </div>
            )}
            {activeId === 'bst' && (
              <div className="viz-subcontrols">
                <select value={bstOp} onChange={(e) => setBstOp(e.target.value as typeof bstOp)}>
                  <option value="insert">Insert</option>
                  <option value="search">Search</option>
                  <option value="delete">Delete</option>
                  <option value="inorder">Inorder Traversal</option>
                </select>
                {bstOp !== 'inorder' && (
                  <input
                    type="number"
                    value={bstVal}
                    onChange={(e) => setBstVal(e.target.value)}
                    style={{ width: 80 }}
                    aria-label="BST key"
                  />
                )}
              </div>
            )}
            {activeId === 'sort' && (
              <div className="viz-subcontrols">
                <select value={sortAlgo} onChange={(e) => setSortAlgo(e.target.value as SortAlgorithm)}>
                  <option value="bubble">Bubble Sort</option>
                  <option value="insertion">Insertion Sort</option>
                  <option value="merge">Merge Sort</option>
                  <option value="quick">Quick Sort</option>
                </select>
              </div>
            )}
          </div>
        )}

        {error && <div style={{ color: 'var(--danger)', fontSize: '0.88rem' }}>{error}</div>}
      </div>

      {currentStep && (
        <div className="viz-layout">
          <div className="viz-stage">
            <div className="viz-picture">
              {(activeId === 'stack' || activeId === 'linearQueue' || activeId === 'circularQueue') && (
                <div className="viz-array">
                  {((currentStep.state as { items: (number | null)[] }).items || []).map((val, idx) => {
                    const hi = currentStep.highlight.includes(`slot-${idx}`);
                    return (
                      <div key={idx} className={`viz-cell${hi ? ' highlight' : ''}`}>
                        <span className="viz-cell-idx">{idx}</span>
                        <span className="viz-cell-val">{val === null ? '·' : val}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeId === 'infix' && (
                <div className="viz-expr">
                  <div>
                    <strong>Stack:</strong>{' '}
                    <code>[{(currentStep.state as { stack: string[] }).stack.join(' ')}]</code>
                  </div>
                  <div>
                    <strong>Postfix:</strong>{' '}
                    <code>{(currentStep.state as { postfix: string[] }).postfix.join(' ') || '—'}</code>
                  </div>
                </div>
              )}

              {activeId === 'postfix' && (
                <div className="viz-expr">
                  <div>
                    <strong>Stack:</strong>{' '}
                    <code>[{(currentStep.state as { stack: number[] }).stack.join(', ')}]</code>
                  </div>
                  <div>
                    <strong>Result:</strong>{' '}
                    <code>{(currentStep.state as { result: number | null }).result ?? '—'}</code>
                  </div>
                </div>
              )}

              {activeId === 'linkedList' && (
                <div className="viz-ll">
                  {(currentStep.state as { nodes: { id: string; value: number }[] }).nodes.length === 0 ? (
                    <span className="viz-empty">head → NULL</span>
                  ) : (
                    (currentStep.state as { nodes: { id: string; value: number }[] }).nodes.map((n, i) => (
                      <div key={`${n.id}-${i}`} className="viz-ll-item">
                        <div
                          className={`viz-cell${currentStep.highlight.includes(n.id) ? ' highlight' : ''}`}
                        >
                          <span className="viz-cell-val">{n.value}</span>
                        </div>
                        <span className="viz-arrow">→</span>
                      </div>
                    ))
                  )}
                  {(currentStep.state as { nodes: { id: string; value: number }[] }).nodes.length > 0 && (
                    <span className="viz-empty">NULL</span>
                  )}
                </div>
              )}

              {activeId === 'bst' && (
                <BstSvg
                  root={(currentStep.state as { root: BstNode | null }).root}
                  highlight={currentStep.highlight}
                />
              )}

              {(activeId === 'bfs' || activeId === 'dfs') && (
                <div className="viz-expr">
                  <div>
                    <strong>Visited:</strong>{' '}
                    <code>{(currentStep.state as { visited: string[] }).visited.join(' → ') || '—'}</code>
                  </div>
                  <div>
                    <strong>{activeId === 'bfs' ? 'Queue' : 'Stack'}:</strong>{' '}
                    <code>[{(currentStep.state as { frontier: string[] }).frontier.join(', ')}]</code>
                  </div>
                </div>
              )}

              {(activeId === 'hashLinear' || activeId === 'hashChain') && (
                <div className="viz-array">
                  {activeId === 'hashLinear'
                    ? (currentStep.state as { linearSlots: (number | null)[] }).linearSlots.map(
                        (v, idx) => (
                          <div
                            key={idx}
                            className={`viz-cell${currentStep.highlight.includes(`slot-${idx}`) ? ' highlight' : ''}`}
                          >
                            <span className="viz-cell-idx">{idx}</span>
                            <span className="viz-cell-val">{v === null ? '·' : v}</span>
                          </div>
                        ),
                      )
                    : (currentStep.state as { chains: number[][] }).chains.map((chain, idx) => (
                        <div
                          key={idx}
                          className={`viz-cell${currentStep.highlight.includes(`slot-${idx}`) ? ' highlight' : ''}`}
                        >
                          <span className="viz-cell-idx">{idx}</span>
                          <span className="viz-cell-val">
                            {chain.length === 0 ? '·' : chain.join('→')}
                          </span>
                        </div>
                      ))}
                </div>
              )}

              {activeId === 'sort' && (
                <div className="viz-bars">
                  {(currentStep.state as { items: number[]; sortedIndices: number[] }).items.map(
                    (val, idx) => {
                      const hi = currentStep.highlight.includes(`idx-${idx}`);
                      const sorted = (
                        currentStep.state as { sortedIndices: number[] }
                      ).sortedIndices.includes(idx);
                      return (
                        <div
                          key={idx}
                          className={`viz-bar${hi ? ' highlight' : ''}${sorted ? ' sorted' : ''}`}
                          style={{ height: `${Math.max(24, Math.min(140, Math.abs(val) * 2 + 24))}px` }}
                        >
                          {val}
                        </div>
                      );
                    },
                  )}
                </div>
              )}
            </div>

            <div className="viz-note">{currentStep.note}</div>

            <div className="viz-player">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setPlaying(false);
                  setStepIndex(0);
                }}
              >
                ⏮ Reset
              </button>
              <button
                type="button"
                className="btn-secondary"
                disabled={stepIndex <= 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => Math.max(0, i - 1));
                }}
              >
                ◀ Back
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '10px 22px' }}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? '⏸ Pause' : '▶ Play'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                disabled={stepIndex >= steps.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIndex((i) => Math.min(steps.length - 1, i + 1));
                  if (activeId === 'bst' || activeId === 'sort') onStepExplore?.();
                }}
              >
                Step ▶
              </button>
              <select
                aria-label="Playback speed"
                value={speedMs}
                onChange={(e) => setSpeedMs(Number(e.target.value))}
              >
                <option value={1400}>0.5x</option>
                <option value={900}>1x</option>
                <option value={450}>2x</option>
              </select>
              <span className="viz-step-count">
                {stepIndex + 1} / {steps.length}
              </span>
            </div>
          </div>

          <div className="viz-code">
            <div className="question-category" style={{ marginBottom: '0.5rem' }}>
              C Code
            </div>
            {codeLines.map((line, idx) => (
              <div
                key={idx}
                className={`viz-code-line${currentStep.codeLine === idx + 1 ? ' active' : ''}`}
              >
                <span className="viz-line-num">{idx + 1}</span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
