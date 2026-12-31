import type { Question } from './types.ts';
import type { VtuScheme } from '../storage/save.ts';

export type VtuModuleDef = {
  scheme: VtuScheme;
  courseCode: string;
  module: 1 | 2 | 3 | 4 | 5;
  title: string;
  topics: string[];
  needsReview: true;
};

export type DescriptiveQuestion = {
  id: string;
  module: 1 | 2 | 3 | 4 | 5;
  schemes: VtuScheme[];
  prompt: string;
  checkpoints: string[];
  modelAnswerC: string;
  needsReview: true;
};

export type LabProgram = {
  id: string;
  title: string;
  objective: string;
  code: string;
  needsReview: true;
};

export const BEYOND_SYLLABUS_TOPICS = [
  'AVL Trees',
  'Sorting (Quick, Merge, Heap, Counting, Radix, Shell)',
  'Shortest Paths (Dijkstra)',
  'Minimum Spanning Trees (Kruskal, Prim)',
  'Dynamic Programming',
  'Greedy Algorithms',
  'Backtracking',
  'NP-Completeness & Master Theorem',
];

export const VTU_MODULES: VtuModuleDef[] = [
  // 2022 Scheme — BCS304
  {
    scheme: '2022',
    courseCode: 'BCS304',
    module: 1,
    title: 'Introduction, Arrays, Structures, Polynomials, Sparse Matrices, Strings, Stacks',
    topics: ['Introduction', 'Arrays & Structures', 'Polynomials', 'Sparse Matrices', 'Strings', 'Stacks', 'Expression Conversion'],
    needsReview: true,
  },
  {
    scheme: '2022',
    courseCode: 'BCS304',
    module: 2,
    title: 'Queues, Circular Queues, Multiple Stacks/Queues, Singly & Linked Stacks/Queues',
    topics: ['Queues', 'Circular Queues', 'Multiple Stacks & Queues', 'Singly Linked Lists', 'Linked Stacks & Queues'],
    needsReview: true,
  },
  {
    scheme: '2022',
    courseCode: 'BCS304',
    module: 3,
    title: 'List Operations, Doubly Linked Lists, Binary Trees, Traversals, Threaded Trees',
    topics: ['More List Operations', 'Doubly Linked Lists', 'Binary Trees', 'Traversals', 'Threaded Trees'],
    needsReview: true,
  },
  {
    scheme: '2022',
    courseCode: 'BCS304',
    module: 4,
    title: 'BST, Selection Trees, Forests, Disjoint Sets, Counting Binary Trees, Graphs',
    topics: ['BST', 'Selection Trees', 'Forests', 'Disjoint Sets', 'Counting Binary Trees', 'Graphs'],
    needsReview: true,
  },
  {
    scheme: '2022',
    courseCode: 'BCS304',
    module: 5,
    title: 'Static & Dynamic Hashing, Priority Queues, Leftist Trees, Optimal BST',
    topics: ['Static & Dynamic Hashing', 'Priority Queues', 'Leftist Trees', 'Optimal BST'],
    needsReview: true,
  },

  // 2025 Scheme — 1BCS305
  {
    scheme: '2025',
    courseCode: '1BCS305',
    module: 1,
    title: 'Introduction, Dynamic Memory, Arrays, Structures & Unions, Polynomials, Sparse Matrices',
    topics: ['Introduction', 'Dynamic Memory', 'Arrays', 'Structures & Unions', 'Polynomials', 'Sparse Matrices'],
    needsReview: true,
  },
  {
    scheme: '2025',
    courseCode: '1BCS305',
    module: 2,
    title: 'Stacks, Infix to Postfix, Postfix Evaluation, Queues',
    topics: ['Stacks', 'Infix to Postfix', 'Postfix Evaluation', 'Queues'],
    needsReview: true,
  },
  {
    scheme: '2025',
    courseCode: '1BCS305',
    module: 3,
    title: 'Circular Queues, Multiple Stacks & Queues, Singly & Doubly Linked Lists',
    topics: ['Circular Queues', 'Multiple Stacks & Queues', 'Singly Linked Lists', 'Doubly Linked Lists'],
    needsReview: true,
  },
  {
    scheme: '2025',
    courseCode: '1BCS305',
    module: 4,
    title: 'Binary Trees, Traversals, Threaded Trees, BST, Counting Binary Trees',
    topics: ['Binary Trees', 'Traversals', 'Threaded Trees', 'BST', 'Counting Binary Trees'],
    needsReview: true,
  },
  {
    scheme: '2025',
    courseCode: '1BCS305',
    module: 5,
    title: 'Graphs, Static & Dynamic Hashing, Priority Queues, Leftist Trees',
    topics: ['Graphs', 'Static & Dynamic Hashing', 'Priority Queues', 'Leftist Trees'],
    needsReview: true,
  },
];

export const VTU_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'vtu-m1-dma',
    world: 'w1',
    level: 1,
    topic: 'Dynamic Memory Allocation',
    syllabus: [{ scheme: '2025', module: 1 }],
    difficulty: 'easy',
    type: 'mcq',
    prompt: 'Which C function allocates memory AND initializes all allocated bytes to zero?',
    options: [
      { id: 'a', text: 'malloc()' },
      { id: 'b', text: 'calloc()' },
      { id: 'c', text: 'realloc()' },
      { id: 'd', text: 'free()' },
    ],
    answer: 'b',
    explanation: 'calloc(n, size) allocates n * size bytes and zero-initializes the memory, unlike malloc().',
    needsReview: true,
  },
  {
    id: 'vtu-m1-union',
    world: 'w1',
    level: 1,
    topic: 'Structures & Unions',
    syllabus: [{ scheme: '2022', module: 1 }, { scheme: '2025', module: 1 }],
    difficulty: 'easy',
    type: 'mcq',
    prompt: 'How does the size of a C union compare to a struct with the same members?',
    options: [
      { id: 'a', text: 'Union size is the sum of all members' },
      { id: 'b', text: 'Union size is at least the largest member' },
      { id: 'c', text: 'Union and struct always have identical size' },
      { id: 'd', text: 'Union size is always 1 byte' },
    ],
    answer: 'b',
    explanation: 'All members of a union share the same memory location, so its size is determined by its largest member.',
    needsReview: true,
  },
  {
    id: 'vtu-m1-poly',
    world: 'w1',
    level: 5,
    topic: 'Polynomials',
    syllabus: [{ scheme: '2022', module: 1 }, { scheme: '2025', module: 1 }],
    difficulty: 'medium',
    type: 'mcq',
    prompt: 'In sparse polynomial representation using an array of structs, each term stores:',
    options: [
      { id: 'a', text: 'Only the coefficient' },
      { id: 'b', text: 'Coefficient and exponent' },
      { id: 'c', text: 'Exponent and pointer' },
      { id: 'd', text: 'Degree and array size' },
    ],
    answer: 'b',
    explanation: 'Storing (coeff, exp) pairs avoids wasting space on zero-coefficient terms in high-degree sparse polynomials.',
    needsReview: true,
  },
  {
    id: 'vtu-m2-multistack',
    world: 'w2',
    level: 4,
    topic: 'Multiple Stacks & Queues',
    syllabus: [{ scheme: '2022', module: 2 }, { scheme: '2025', module: 3 }],
    difficulty: 'medium',
    type: 'mcq',
    prompt: 'When two stacks share a single array of size N, Stack 1 grows from 0 upward and Stack 2 grows from:',
    options: [
      { id: 'a', text: 'N / 2 upward' },
      { id: 'b', text: 'N - 1 downward' },
      { id: 'c', text: '0 downward' },
      { id: 'd', text: 'N / 2 downward' },
    ],
    answer: 'b',
    explanation: 'Growing Stack 1 from 0 and Stack 2 from N - 1 toward each other maximizes space utilization until top1 + 1 == top2.',
    needsReview: true,
  },
  {
    id: 'vtu-m3-threaded',
    world: 'w4',
    level: 2,
    topic: 'Threaded Binary Trees',
    syllabus: [{ scheme: '2022', module: 3 }, { scheme: '2025', module: 4 }],
    difficulty: 'medium',
    type: 'mcq',
    prompt: 'In an inorder threaded binary tree, NULL right pointers are replaced with pointers to:',
    options: [
      { id: 'a', text: 'The root node' },
      { id: 'b', text: 'The inorder successor' },
      { id: 'c', text: 'The parent node always' },
      { id: 'd', text: 'The leftmost leaf' },
    ],
    answer: 'b',
    explanation: 'Threads replace NULL child pointers with inorder predecessor/successor links so traversal works without recursion or a stack.',
    needsReview: true,
  },
  {
    id: 'vtu-m4-counting',
    world: 'w4',
    level: 1,
    topic: 'Counting Binary Trees',
    syllabus: [{ scheme: '2022', module: 4 }, { scheme: '2025', module: 4 }],
    difficulty: 'hard',
    type: 'mcq',
    prompt: 'How many structurally distinct binary trees can be formed with n = 3 unlabeled nodes?',
    options: [
      { id: 'a', text: '3' },
      { id: 'b', text: '5' },
      { id: 'c', text: '6' },
      { id: 'd', text: '9' },
    ],
    answer: 'b',
    explanation: 'The number of distinct binary trees with n nodes is the nth Catalan number: C(3) = (1/4) * C(6, 3) = 5.',
    needsReview: true,
  },
  {
    id: 'vtu-m4-disjoint',
    world: 'w5',
    level: 4,
    topic: 'Disjoint Sets & Forests',
    syllabus: [{ scheme: '2022', module: 4 }],
    difficulty: 'medium',
    type: 'mcq',
    prompt: 'Which two optimizations make Disjoint Set Union (Union-Find) run in nearly O(1) amortized time?',
    options: [
      { id: 'a', text: 'Bubble sort and binary search' },
      { id: 'b', text: 'Union by rank/size and path compression' },
      { id: 'c', text: 'Inorder threading and hashing' },
      { id: 'd', text: 'Double hashing and rehashing' },
    ],
    answer: 'b',
    explanation: 'Union by rank keeps trees shallow and path compression flattens parent pointers during find().',
    needsReview: true,
  },
  {
    id: 'vtu-m4-selection',
    world: 'w4',
    level: 5,
    topic: 'Selection Trees',
    syllabus: [{ scheme: '2022', module: 4 }],
    difficulty: 'medium',
    type: 'mcq',
    prompt: 'A winner/loser selection tree is primarily used to:',
    options: [
      { id: 'a', text: 'Balance an AVL tree' },
      { id: 'b', text: 'Merge k sorted runs efficiently' },
      { id: 'c', text: 'Detect cycles in a DAG' },
      { id: 'd', text: 'Compress strings' },
    ],
    answer: 'b',
    explanation: 'Selection trees (winner/loser trees) pick the next minimum element among k sorted runs in O(log k) time.',
    needsReview: true,
  },
  {
    id: 'vtu-m5-dynhash',
    world: 'w7',
    level: 4,
    topic: 'Dynamic Hashing',
    syllabus: [{ scheme: '2022', module: 5 }, { scheme: '2025', module: 5 }],
    difficulty: 'hard',
    type: 'mcq',
    prompt: 'In extendible (dynamic) hashing, what grows when a bucket overflows and local depth equals global depth?',
    options: [
      { id: 'a', text: 'Only the overflow chain' },
      { id: 'b', text: 'The directory doubles in size' },
      { id: 'c', text: 'All keys are deleted' },
      { id: 'd', text: 'The hash function is removed' },
    ],
    answer: 'b',
    explanation: 'Extendible hashing doubles the directory (incrementing global depth) when a full bucket has local depth == global depth.',
    needsReview: true,
  },
  {
    id: 'vtu-m5-leftist',
    world: 'w4',
    level: 5,
    topic: 'Leftist Trees & DEPQ',
    syllabus: [{ scheme: '2022', module: 5 }, { scheme: '2025', module: 5 }],
    difficulty: 'hard',
    type: 'mcq',
    prompt: 'Why are leftist trees useful for priority queues?',
    options: [
      { id: 'a', text: 'They support O(log n) meld (merge) of two heaps' },
      { id: 'b', text: 'They require no pointers' },
      { id: 'c', text: 'They sort arrays in O(n)' },
      { id: 'd', text: 'They have O(1) arbitrary search' },
    ],
    answer: 'a',
    explanation: 'Leftist trees maintain shortest-path-to-external-node bias on the left, allowing two heaps to be melded in O(log n) time.',
    needsReview: true,
  },
  {
    id: 'vtu-m5-obst',
    world: 'w4',
    level: 3,
    topic: 'Optimal BST',
    syllabus: [{ scheme: '2022', module: 5 }],
    difficulty: 'hard',
    type: 'mcq',
    prompt: 'An Optimal Binary Search Tree (OBST) minimizes:',
    options: [
      { id: 'a', text: 'The number of leaves' },
      { id: 'b', text: 'The expected search cost given access frequencies' },
      { id: 'c', text: 'The number of edges in a graph' },
      { id: 'd', text: 'The hash table load factor' },
    ],
    answer: 'b',
    explanation: 'OBST places frequently searched keys closer to the root to minimize weighted search cost.',
    needsReview: true,
  },
];

export const DESCRIPTIVE_PRACTICE: DescriptiveQuestion[] = [
  {
    id: 'desc-1',
    module: 1,
    schemes: ['2022', '2025'],
    prompt: 'Explain sparse matrix triplet representation and write a C function to compute the fast transpose of a sparse matrix.',
    checkpoints: [
      'Define triplet struct (row, col, value) and header row (rows, cols, numTerms)',
      'Compute rowTerms[] count for each column of original matrix',
      'Compute startingPos[] prefix sums',
      'Place each non-zero term directly into its target index in O(cols + terms) time',
    ],
    modelAnswerC: `typedef struct { int row, col, val; } Term;
void fastTranspose(Term a[], Term b[]) {
  int rowTerms[MAX_COL] = {0}, startPos[MAX_COL];
  int numCols = a[0].col, numTerms = a[0].val;
  b[0].row = numCols; b[0].col = a[0].row; b[0].val = numTerms;
  if (numTerms > 0) {
    for (int i = 1; i <= numTerms; i++) rowTerms[a[i].col]++;
    startPos[0] = 1;
    for (int i = 1; i < numCols; i++) startPos[i] = startPos[i - 1] + rowTerms[i - 1];
    for (int i = 1; i <= numTerms; i++) {
      int j = startPos[a[i].col]++;
      b[j].row = a[i].col; b[j].col = a[i].row; b[j].val = a[i].val;
    }
  }
}`,
    needsReview: true,
  },
  {
    id: 'desc-2',
    module: 2,
    schemes: ['2022', '2025'],
    prompt: 'Write a C function to convert a valid infix expression (with +, -, *, /, ^, parentheses) to postfix using a stack.',
    checkpoints: [
      'Define stack and operator precedence helper',
      'Copy operands directly to output',
      'Push "(" and pop until "(" when ")" is encountered',
      'Pop higher/equal precedence operators before pushing current operator, then flush stack',
    ],
    modelAnswerC: `int prec(char c) {
  if (c == '^') return 3;
  if (c == '*' || c == '/') return 2;
  if (c == '+' || c == '-') return 1;
  return 0;
}
void infixToPostfix(char in[], char out[]) {
  char st[100]; int top = -1, k = 0;
  for (int i = 0; in[i]; i++) {
    char c = in[i];
    if (isalnum(c)) out[k++] = c;
    else if (c == '(') st[++top] = c;
    else if (c == ')') { while (top >= 0 && st[top] != '(') out[k++] = st[top--]; top--; }
    else { while (top >= 0 && prec(st[top]) >= prec(c)) out[k++] = st[top--]; st[++top] = c; }
  }
  while (top >= 0) out[k++] = st[top--];
  out[k] = '\\0';
}`,
    needsReview: true,
  },
  {
    id: 'desc-3',
    module: 3,
    schemes: ['2022', '2025'],
    prompt: 'Write C functions to insert at the end and reverse a singly linked list in-place.',
    checkpoints: [
      'Define Node struct with data and next pointer',
      'Handle empty list case (head == NULL) in insertEnd',
      'Use three pointers (prev, curr, next) in reverse',
      'Return prev as the new head',
    ],
    modelAnswerC: `typedef struct Node { int data; struct Node *next; } Node;
Node* reverse(Node *head) {
  Node *prev = NULL, *curr = head, *next = NULL;
  while (curr != NULL) {
    next = curr->next;
    curr->next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
    needsReview: true,
  },
];

export const LAB_PROGRAMS: LabProgram[] = [
  {
    id: 'lab-1',
    title: 'Stack Operations (Push, Pop, Display)',
    objective: 'Menu-driven C program for array-based stack with overflow/underflow checks.',
    code: `#define MAX 5
int st[MAX], top = -1;
void push(int x) { if (top == MAX - 1) printf("Overflow\\n"); else st[++top] = x; }
int pop() { return (top == -1) ? -1 : st[top--]; }`,
    needsReview: true,
  },
  {
    id: 'lab-2',
    title: 'Circular Queue Operations',
    objective: 'Implement enqueue, dequeue, and display on a circular queue of size MAX.',
    code: `#define MAX 5
int cq[MAX], front = -1, rear = -1;
void enqueue(int x) {
  if ((rear + 1) % MAX == front) return;
  if (front == -1) front = 0;
  rear = (rear + 1) % MAX; cq[rear] = x;
}`,
    needsReview: true,
  },
  {
    id: 'lab-3',
    title: 'BST Creation & Traversals',
    objective: 'Create a Binary Search Tree and print Inorder, Preorder, and Postorder traversals.',
    code: `Node* insert(Node* r, int k) {
  if (!r) { Node* n = malloc(sizeof(Node)); n->data = k; n->left = n->right = NULL; return n; }
  if (k < r->data) r->left = insert(r->left, k);
  else if (k > r->data) r->right = insert(r->right, k);
  return r;
}`,
    needsReview: true,
  },
];
