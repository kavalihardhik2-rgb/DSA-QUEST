import { generateBstSteps } from '../algorithms/bst.ts';
import { generateGraphTraversalSteps } from '../algorithms/graph.ts';
import { generateHashingSteps } from '../algorithms/hashing.ts';
import { generateLinkedListSteps } from '../algorithms/linkedList.ts';
import { generateCircularQueueSteps, generateLinearQueueSteps } from '../algorithms/queue.ts';
import { generateSortSteps } from '../algorithms/sorting.ts';
import {
  generateInfixToPostfixSteps,
  generatePostfixEvalSteps,
  generateStackSteps,
} from '../algorithms/stack.ts';
import type { Question } from './types.ts';

// Computed trace answers directly from src/algorithms/ so they cannot drift from the implementation.
const stackTrace1 = generateStackSteps([
  { type: 'push', value: 10 },
  { type: 'push', value: 25 },
  { type: 'pop' },
  { type: 'push', value: 40 },
]);
const stackTrace1Ans = `[${stackTrace1[stackTrace1.length - 1].state.items.join(', ')}]`;

const infixTrace = generateInfixToPostfixSteps('A+B*C-D');
const infixTraceAns = infixTrace[infixTrace.length - 1].state.postfix.join('');

const postfixTrace = generatePostfixEvalSteps('6 2 3 + * 4 -');
const postfixTraceAns = String(postfixTrace[postfixTrace.length - 1].state.result);

const circQueueTrace = generateCircularQueueSteps(
  [
    { type: 'enqueue', value: 5 },
    { type: 'enqueue', value: 10 },
    { type: 'enqueue', value: 15 },
    { type: 'dequeue' },
    { type: 'enqueue', value: 20 },
  ],
  4,
);
const circQueueLast = circQueueTrace[circQueueTrace.length - 1].state;
const circQueueAns = `front=${circQueueLast.front}, rear=${circQueueLast.rear}`;

const linQueueTrace = generateLinearQueueSteps(
  [
    { type: 'enqueue', value: 7 },
    { type: 'enqueue', value: 14 },
    { type: 'dequeue' },
  ],
  5,
);
const linQueueLast = linQueueTrace[linQueueTrace.length - 1].state;
const linQueueAns = `front=${linQueueLast.front}, rear=${linQueueLast.rear}`;

const llRevTrace = generateLinkedListSteps([1, 2, 3, 4], [{ type: 'reverse' }]);
const llRevAns = llRevTrace[llRevTrace.length - 1].state.nodes.map((n) => n.value).join(' -> ');

const llDelTrace = generateLinkedListSteps([10, 20, 30], [{ type: 'deleteValue', value: 20 }]);
const llDelAns = llDelTrace[llDelTrace.length - 1].state.nodes.map((n) => n.value).join(' -> ');

const bstInorderTrace = generateBstSteps(
  [50, 30, 70, 20, 40],
  [{ type: 'traverse', order: 'inorder' }],
);
const bstInorderAns = bstInorderTrace[bstInorderTrace.length - 1].state.traversalOrder.join(', ');

const bstDelTrace = generateBstSteps(
  [50, 30, 70, 60, 80],
  [
    { type: 'delete', value: 50 },
    { type: 'traverse', order: 'inorder' },
  ],
);
const bstDelAns = bstDelTrace[bstDelTrace.length - 1].state.traversalOrder.join(', ');

const bfsTrace = generateGraphTraversalSteps(
  ['A', 'B', 'C', 'D'],
  [['A', 'B'], ['A', 'C'], ['B', 'D']],
  'A',
  'bfs',
);
const bfsAns = bfsTrace[bfsTrace.length - 1].state.visited.join(' -> ');

const dfsTrace = generateGraphTraversalSteps(
  ['A', 'B', 'C', 'D'],
  [['A', 'B'], ['A', 'C'], ['B', 'D']],
  'A',
  'dfs',
);
const dfsAns = dfsTrace[dfsTrace.length - 1].state.visited.join(' -> ');

const hashLinTrace = generateHashingSteps([10, 17, 24], 7, 'linear');
const hashLinAns = hashLinTrace[hashLinTrace.length - 1].state.linearSlots
  .map((v, i) => `${i}:${v ?? '_'}`)
  .join(' ');

const sortBubbleTrace = generateSortSteps([4, 1, 3, 2], 'bubble');
const sortBubblePass1 = sortBubbleTrace[3].state.items.join(', ');

const sortQuickTrace = generateSortSteps([30, 10, 50, 20], 'quick');
const sortQuickAns = sortQuickTrace[sortQuickTrace.length - 1].state.items.join(', ');

type SeedSpec = {
  world: string;
  level: number;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: Question['type'];
  prompt: string;
  code?: string;
  options?: { id: string; text: string }[];
  answer: string | string[];
  explanation: string;
};

function makeSeed(id: string, s: SeedSpec): Question {
  return {
    id,
    world: s.world,
    level: s.level,
    topic: s.topic,
    syllabus: [],
    difficulty: s.difficulty,
    type: s.type,
    prompt: s.prompt,
    ...(s.code ? { code: s.code } : {}),
    ...(s.options ? { options: s.options } : {}),
    answer: s.answer,
    explanation: s.explanation,
    needsReview: true,
  };
}

const CURATED_PHASE3: Question[] = [
  // Computed trace questions (verified from algorithms/)
  makeSeed('w2-l1-q4', {
    world: 'w2',
    level: 1,
    topic: 'Stack · Trace',
    difficulty: 'easy',
    type: 'trace',
    prompt: 'Trace the stack after push(10), push(25), pop(), push(40). What is the stack from bottom to top?',
    options: [
      { id: 'a', text: '[10, 25]' },
      { id: 'b', text: stackTrace1Ans },
      { id: 'c', text: '[25, 40]' },
      { id: 'd', text: '[40, 10]' },
    ],
    answer: 'b',
    explanation: `After pushing 10 and 25, pop() removes 25, then push(40) leaves ${stackTrace1Ans}.`,
  }),
  makeSeed('w2-l2-q4', {
    world: 'w2',
    level: 2,
    topic: 'Stack · Postfix',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Trace infix-to-postfix conversion for A+B*C-D. What is the resulting postfix string?',
    options: [
      { id: 'a', text: 'AB+C*D-' },
      { id: 'b', text: infixTraceAns },
      { id: 'c', text: 'AB*C+D-' },
      { id: 'd', text: 'ABCD-*+' },
    ],
    answer: 'b',
    explanation: `Multiplication (*) has higher precedence than + and -, while + and - are left-associative, yielding ${infixTraceAns}.`,
  }),
  makeSeed('w2-l2-q5', {
    world: 'w2',
    level: 2,
    topic: 'Stack · Postfix Eval',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Trace postfix evaluation for: 6 2 3 + * 4 -. What is the final result?',
    options: [
      { id: 'a', text: '14' },
      { id: 'b', text: postfixTraceAns },
      { id: 'c', text: '30' },
      { id: 'd', text: '22' },
    ],
    answer: 'b',
    explanation: `2+3=5, 6*5=30, 30-4=${postfixTraceAns}.`,
  }),
  makeSeed('w2-l3-q4', {
    world: 'w2',
    level: 3,
    topic: 'Queue · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'In a linear queue of capacity 5, trace enqueue(7), enqueue(14), dequeue(). What are front and rear?',
    options: [
      { id: 'a', text: 'front=0, rear=1' },
      { id: 'b', text: linQueueAns },
      { id: 'c', text: 'front=1, rear=2' },
      { id: 'd', text: 'front=0, rear=2' },
    ],
    answer: 'b',
    explanation: `Two enqueues set front=0, rear=1; one dequeue advances front to 1 (${linQueueAns}).`,
  }),
  makeSeed('w2-l3-q5', {
    world: 'w2',
    level: 3,
    topic: 'Circular Queue · Trace',
    difficulty: 'hard',
    type: 'trace',
    prompt: 'In a circular queue of capacity 4, trace enqueue(5), enqueue(10), enqueue(15), dequeue(), enqueue(20). What are front and rear?',
    options: [
      { id: 'a', text: 'front=0, rear=3' },
      { id: 'b', text: circQueueAns },
      { id: 'c', text: 'front=1, rear=2' },
      { id: 'd', text: 'front=2, rear=0' },
    ],
    answer: 'b',
    explanation: `After 3 enqueues front=0, rear=2; dequeue moves front to 1; enqueue(20) moves rear to 3 (${circQueueAns}).`,
  }),
  makeSeed('w3-l4-q4', {
    world: 'w3',
    level: 4,
    topic: 'Linked List · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Trace reversing the singly linked list 1 -> 2 -> 3 -> 4. What is the new order?',
    options: [
      { id: 'a', text: '1 -> 2 -> 3 -> 4' },
      { id: 'b', text: llRevAns },
      { id: 'c', text: '4 -> 3 -> 1 -> 2' },
      { id: 'd', text: '2 -> 1 -> 4 -> 3' },
    ],
    answer: 'b',
    explanation: `Reversing all next pointers produces ${llRevAns}.`,
  }),
  makeSeed('w3-l1-q4', {
    world: 'w3',
    level: 1,
    topic: 'Linked List · Trace',
    difficulty: 'easy',
    type: 'trace',
    prompt: 'Trace deleting value 20 from 10 -> 20 -> 30. What remains?',
    options: [
      { id: 'a', text: '10 -> 20' },
      { id: 'b', text: llDelAns },
      { id: 'c', text: '20 -> 30' },
      { id: 'd', text: '30 -> 10' },
    ],
    answer: 'b',
    explanation: `Node 10's next pointer is updated to 30, leaving ${llDelAns}.`,
  }),
  makeSeed('w4-l2-q4', {
    world: 'w4',
    level: 2,
    topic: 'BST · Traversal Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Insert [50, 30, 70, 20, 40] into an empty BST. What is the inorder traversal?',
    options: [
      { id: 'a', text: '50, 30, 20, 40, 70' },
      { id: 'b', text: bstInorderAns },
      { id: 'c', text: '20, 40, 30, 70, 50' },
      { id: 'd', text: '70, 50, 40, 30, 20' },
    ],
    answer: 'b',
    explanation: `Inorder traversal of a BST visits keys in ascending sorted order: ${bstInorderAns}.`,
  }),
  makeSeed('w4-l3-q4', {
    world: 'w4',
    level: 3,
    topic: 'BST · Delete Trace',
    difficulty: 'hard',
    type: 'trace',
    prompt: 'Build BST [50, 30, 70, 60, 80], delete 50 (2 children), then run inorder traversal. What is the output?',
    options: [
      { id: 'a', text: '30, 50, 60, 70, 80' },
      { id: 'b', text: bstDelAns },
      { id: 'c', text: '60, 30, 70, 80' },
      { id: 'd', text: '30, 70, 60, 80' },
    ],
    answer: 'b',
    explanation: `50 is replaced by its inorder successor 60; inorder traversal yields ${bstDelAns}.`,
  }),
  makeSeed('w5-l2-q4', {
    world: 'w5',
    level: 2,
    topic: 'BFS · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Trace BFS starting at A on edges A-B, A-C, B-D (alphabetical neighbor order). What is the visit order?',
    options: [
      { id: 'a', text: 'A -> B -> D -> C' },
      { id: 'b', text: bfsAns },
      { id: 'c', text: 'A -> C -> B -> D' },
      { id: 'd', text: 'D -> B -> C -> A' },
    ],
    answer: 'b',
    explanation: `BFS visits A, then its neighbors B and C, then D: ${bfsAns}.`,
  }),
  makeSeed('w5-l3-q4', {
    world: 'w5',
    level: 3,
    topic: 'DFS · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Trace DFS starting at A on edges A-B, A-C, B-D (alphabetical neighbor order). What is the visit order?',
    options: [
      { id: 'a', text: 'A -> B -> C -> D' },
      { id: 'b', text: dfsAns },
      { id: 'c', text: 'A -> C -> B -> D' },
      { id: 'd', text: 'B -> D -> A -> C' },
    ],
    answer: 'b',
    explanation: `DFS goes deep from A to B to D before backtracking to C: ${dfsAns}.`,
  }),
  makeSeed('w7-l2-q4', {
    world: 'w7',
    level: 2,
    topic: 'Hashing · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'Insert keys [10, 17, 24] into a size-7 table using linear probing (h(k) = k % 7). What is the final table?',
    options: [
      { id: 'a', text: '0:_ 1:_ 2:_ 3:10 4:_ 5:_ 6:_' },
      { id: 'b', text: hashLinAns },
      { id: 'c', text: '0:24 1:_ 2:_ 3:10 4:17 5:_ 6:_' },
      { id: 'd', text: '0:_ 1:17 2:24 3:10 4:_ 5:_ 6:_' },
    ],
    answer: 'b',
    explanation: `10%7=3, 17%7=3 (probes to 4), 24%7=3 (probes to 5): ${hashLinAns}.`,
  }),
  makeSeed('w6-l1-q4', {
    world: 'w6',
    level: 1,
    topic: 'Bubble Sort · Trace',
    difficulty: 'easy',
    type: 'trace',
    prompt: 'Trace Bubble Sort on [4, 1, 3, 2]. After 3 swaps in the first pass, what is the array?',
    options: [
      { id: 'a', text: '1, 2, 3, 4' },
      { id: 'b', text: sortBubblePass1 },
      { id: 'c', text: '4, 1, 2, 3' },
      { id: 'd', text: '1, 4, 3, 2' },
    ],
    answer: 'b',
    explanation: `Bubble sort bubbles 4 to the end on pass 1, leaving [${sortBubblePass1}].`,
  }),
  makeSeed('w6-l2-q4', {
    world: 'w6',
    level: 2,
    topic: 'Quick Sort · Trace',
    difficulty: 'medium',
    type: 'trace',
    prompt: 'What is the final sorted output of Quick Sort on [30, 10, 50, 20]?',
    options: [
      { id: 'a', text: '20, 10, 30, 50' },
      { id: 'b', text: sortQuickAns },
      { id: 'c', text: '50, 30, 20, 10' },
      { id: 'd', text: '10, 30, 20, 50' },
    ],
    answer: 'b',
    explanation: `Quick sort partitions recursively to produce [${sortQuickAns}].`,
  }),
];

const CODE_TEMPLATES: {
  topic: string;
  type: 'output' | 'fill' | 'order';
  prompt: string;
  code?: string;
  options: { id: string; text: string }[];
  answer: string | string[];
  explanation: string;
}[] = [
  {
    topic: 'C Arrays · Output',
    type: 'output',
    prompt: 'What does this C snippet print?',
    code: 'int a[4] = {2, 4, 6, 8};\nprintf("%d", a[1] + a[3]);',
    options: [
      { id: 'a', text: '10' },
      { id: 'b', text: '12' },
      { id: 'c', text: '6' },
      { id: 'd', text: '14' },
    ],
    answer: 'b',
    explanation: 'a[1] is 4 and a[3] is 8; 4 + 8 = 12.',
  },
  {
    topic: 'Stack · Fill C Line',
    type: 'fill',
    prompt: 'Fill in the missing C line to push x onto an array stack:',
    code: 'void push(int x) {\n  if (top == MAX - 1) return;\n  /* MISSING LINE */\n}',
    options: [
      { id: 'a', text: 'stack[++top] = x;' },
      { id: 'b', text: 'stack[top--] = x;' },
      { id: 'c', text: 'stack[--top] = x;' },
      { id: 'd', text: 'x = stack[top++];' },
    ],
    answer: 'a',
    explanation: 'Pre-increment top (++top) moves to the next free slot before storing x.',
  },
  {
    topic: 'Pointers · Output',
    type: 'output',
    prompt: 'What does this C pointer snippet print?',
    code: 'int x = 5, *p = &x;\n*p = *p + 3;\nprintf("%d", x);',
    options: [
      { id: 'a', text: '5' },
      { id: 'b', text: '8' },
      { id: 'c', text: '3' },
      { id: 'd', text: '0' },
    ],
    answer: 'b',
    explanation: 'Dereferencing p modifies x directly, so x becomes 5 + 3 = 8.',
  },
  {
    topic: 'Binary Search · Fill C Line',
    type: 'fill',
    prompt: 'Which line safely computes the midpoint without integer overflow?',
    code: 'while (low <= high) {\n  /* MISSING LINE */\n  if (a[mid] == key) return mid;\n}',
    options: [
      { id: 'a', text: 'int mid = low + (high - low) / 2;' },
      { id: 'b', text: 'int mid = (high - low) / 2;' },
      { id: 'c', text: 'int mid = low * high / 2;' },
      { id: 'd', text: 'int mid = low - (high - low) / 2;' },
    ],
    answer: 'a',
    explanation: 'low + (high - low) / 2 avoids overflowing low + high for large indices.',
  },
  {
    topic: 'Linked List · Order Steps',
    type: 'order',
    prompt: 'Order the steps to insert a new node at the front of a singly linked list:',
    options: [
      { id: 'a', text: 'Allocate newNode and set data' },
      { id: 'b', text: 'Set newNode->next = head' },
      { id: 'c', text: 'Update head = newNode' },
    ],
    answer: ['a', 'b', 'c'],
    explanation: 'First allocate the node, link it to the current head, then move head to newNode.',
  },
  {
    topic: 'Queue · Fill C Line',
    type: 'fill',
    prompt: 'Fill in the missing line to advance rear in a circular queue of size MAX:',
    code: 'if (front == -1) front = 0;\n/* MISSING LINE */\nq[rear] = x;',
    options: [
      { id: 'a', text: 'rear = (rear + 1) % MAX;' },
      { id: 'b', text: 'rear = rear % (MAX + 1);' },
      { id: 'c', text: 'rear = (rear - 1) % MAX;' },
      { id: 'd', text: 'rear = MAX % (rear + 1);' },
    ],
    answer: 'a',
    explanation: '(rear + 1) % MAX wraps rear back to 0 after reaching MAX - 1.',
  },
  {
    topic: 'Recursion · Output',
    type: 'output',
    prompt: 'What does f(3) return in this C function?',
    code: 'int f(int n) {\n  if (n <= 1) return 1;\n  return n + f(n - 1);\n}',
    options: [
      { id: 'a', text: '3' },
      { id: 'b', text: '6' },
      { id: 'c', text: '5' },
      { id: 'd', text: '1' },
    ],
    answer: 'b',
    explanation: 'f(3) = 3 + f(2) = 3 + 2 + f(1) = 3 + 2 + 1 = 6.',
  },
  {
    topic: 'BST · Order Steps',
    type: 'order',
    prompt: 'Order the steps of Postorder tree traversal:',
    options: [
      { id: 'a', text: 'Traverse left subtree' },
      { id: 'b', text: 'Traverse right subtree' },
      { id: 'c', text: 'Visit root node' },
    ],
    answer: ['a', 'b', 'c'],
    explanation: 'Postorder traversal visits Left, then Right, then Root.',
  },
];

export function buildPhase3Questions(existing: Question[]): Question[] {
  const result: Question[] = [...CURATED_PHASE3];
  const counts = new Map<string, number>();

  for (const q of [...existing, ...result]) {
    const key = `${q.world}-${q.level}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  let tplIdx = 0;
  for (let w = 1; w <= 8; w++) {
    const world = `w${w}`;
    for (let level = 1; level <= 5; level++) {
      const key = `${world}-${level}`;
      let have = counts.get(key) || 0;
      let seq = 10;
      while (have < 8) {
        const tpl = CODE_TEMPLATES[tplIdx % CODE_TEMPLATES.length];
        tplIdx++;
        const diff = level <= 2 ? 'easy' : level <= 4 ? 'medium' : 'hard';
        result.push(
          makeSeed(`${world}-l${level}-p3-${seq++}`, {
            world,
            level,
            topic: tpl.topic,
            difficulty: diff,
            type: tpl.type,
            prompt: tpl.prompt,
            code: tpl.code,
            options: tpl.options,
            answer: tpl.answer,
            explanation: tpl.explanation,
          }),
        );
        have++;
      }
    }
  }

  return result;
}
