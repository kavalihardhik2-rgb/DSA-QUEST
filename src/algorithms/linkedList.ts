import type { Step } from './types.ts';

export type LinkedListNodeState = {
  id: string;
  value: number;
};

export type LinkedListState = {
  nodes: LinkedListNodeState[];
  reversed: boolean;
};

export type LinkedListOp =
  | { type: 'insertFront'; value: number }
  | { type: 'insertEnd'; value: number }
  | { type: 'deleteValue'; value: number }
  | { type: 'reverse' };

export const LINKED_LIST_C_CODE = [
  'Node* insertFront(Node* head, int x) { Node* n = newNode(x); n->next = head; return n; }',
  'Node* insertEnd(Node* head, int x) { /* traverse to tail */ tail->next = newNode(x); return head; }',
  'Node* deleteVal(Node* head, int x) {',
  '  if (!head) return NULL; if (head->data == x) return head->next;',
  '  prev->next = curr->next; free(curr); return head;',
  '}',
  'Node* reverse(Node* head) {',
  '  Node *prev = NULL, *curr = head, *next;',
  '  while (curr) { next = curr->next; curr->next = prev; prev = curr; curr = next; }',
  '  return prev;',
  '}',
];

export function generateLinkedListSteps(
  initialValues: number[],
  ops: LinkedListOp[],
): Step<LinkedListState>[] {
  let nextId = 1;
  let nodes: LinkedListNodeState[] = initialValues.map((value) => ({
    id: `ll-${nextId++}`,
    value,
  }));

  const steps: Step<LinkedListState>[] = [
    {
      state: { nodes: nodes.slice(), reversed: false },
      highlight: [],
      codeLine: 1,
      note: nodes.length === 0 ? 'Initialized empty singly linked list (head = NULL).' : `Initial list: ${nodes.map((n) => n.value).join(' -> ')} -> NULL.`,
    },
  ];

  for (const op of ops) {
    if (op.type === 'insertFront') {
      const created = { id: `ll-${nextId++}`, value: op.value };
      nodes = [created, ...nodes];
      steps.push({
        state: { nodes: nodes.slice(), reversed: false },
        highlight: [created.id],
        codeLine: 1,
        note: `Inserted ${op.value} at head; new node points to previous head.`,
      });
    } else if (op.type === 'insertEnd') {
      const created = { id: `ll-${nextId++}`, value: op.value };
      nodes = [...nodes, created];
      steps.push({
        state: { nodes: nodes.slice(), reversed: false },
        highlight: [created.id],
        codeLine: 2,
        note: `Traversed to tail and appended ${op.value} -> NULL.`,
      });
    } else if (op.type === 'deleteValue') {
      const idx = nodes.findIndex((n) => n.value === op.value);
      if (idx === -1) {
        steps.push({
          state: { nodes: nodes.slice(), reversed: false },
          highlight: [],
          codeLine: 4,
          note: `Value ${op.value} not found in list; no node deleted.`,
        });
      } else {
        const target = nodes[idx];
        nodes = nodes.filter((_, i) => i !== idx);
        steps.push({
          state: { nodes: nodes.slice(), reversed: false },
          highlight: idx > 0 && nodes[idx - 1] ? [nodes[idx - 1].id] : [],
          codeLine: idx === 0 ? 4 : 5,
          note: `Deleted node ${target.value} and relinked pointers.`,
        });
      }
    } else if (op.type === 'reverse') {
      if (nodes.length <= 1) {
        steps.push({
          state: { nodes: nodes.slice(), reversed: true },
          highlight: nodes[0] ? [nodes[0].id] : [],
          codeLine: 10,
          note: 'List has 0 or 1 node; reversing leaves it unchanged.',
        });
      } else {
        const reversed: LinkedListNodeState[] = [];
        for (let i = 0; i < nodes.length; i++) {
          const curr = nodes[i];
          reversed.unshift(curr);
          const remaining = nodes.slice(i + 1);
          steps.push({
            state: { nodes: [...reversed, ...remaining], reversed: false },
            highlight: [curr.id],
            codeLine: 9,
            note: `Reversed pointer of ${curr.value} to point to ${i === 0 ? 'NULL' : nodes[i - 1].value}.`,
          });
        }
        nodes = reversed;
        steps.push({
          state: { nodes: nodes.slice(), reversed: true },
          highlight: [nodes[0].id],
          codeLine: 10,
          note: `Reverse complete. New head is ${nodes[0].value}.`,
        });
      }
    }
  }

  return steps;
}
