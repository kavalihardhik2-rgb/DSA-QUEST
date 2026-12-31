import type { Step } from './types.ts';

export type BstNode = {
  value: number;
  left: BstNode | null;
  right: BstNode | null;
};

export type BstState = {
  root: BstNode | null;
  traversalOrder: number[];
};

export type BstOp =
  | { type: 'insert'; value: number }
  | { type: 'search'; value: number }
  | { type: 'delete'; value: number }
  | { type: 'traverse'; order: 'inorder' | 'preorder' | 'postorder' };

export const BST_C_CODE = [
  'Node* insert(Node* root, int k) {',
  '  if (!root) return newNode(k);',
  '  if (k < root->val) root->left = insert(root->left, k);',
  '  else if (k > root->val) root->right = insert(root->right, k);',
  '  return root;',
  '}',
  'Node* deleteNode(Node* root, int k) {',
  '  if (!root) return NULL;',
  '  if (k < root->val) root->left = deleteNode(root->left, k);',
  '  else if (k > root->val) root->right = deleteNode(root->right, k);',
  '  else { /* 0/1 child: return child; 2 children: replace with inorder successor */ }',
  '}',
];

function cloneTree(node: BstNode | null): BstNode | null {
  if (!node) return null;
  return {
    value: node.value,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

function insertPure(node: BstNode | null, value: number, path: string[]): BstNode {
  if (!node) return { value, left: null, right: null };
  path.push(`bst-${node.value}`);
  if (value < node.value) {
    return { ...node, left: insertPure(node.left, value, path) };
  }
  if (value > node.value) {
    return { ...node, right: insertPure(node.right, value, path) };
  }
  return node;
}

function findMin(node: BstNode): BstNode {
  let curr = node;
  while (curr.left) curr = curr.left;
  return curr;
}

function deletePure(
  node: BstNode | null,
  value: number,
): { next: BstNode | null; caseDesc: string } {
  if (!node) return { next: null, caseDesc: 'not found' };
  if (value < node.value) {
    const res = deletePure(node.left, value);
    return { next: { ...node, left: res.next }, caseDesc: res.caseDesc };
  }
  if (value > node.value) {
    const res = deletePure(node.right, value);
    return { next: { ...node, right: res.next }, caseDesc: res.caseDesc };
  }
  if (!node.left && !node.right) {
    return { next: null, caseDesc: 'leaf node (0 children)' };
  }
  if (!node.left) {
    return { next: node.right, caseDesc: '1 right child' };
  }
  if (!node.right) {
    return { next: node.left, caseDesc: '1 left child' };
  }
  const succ = findMin(node.right);
  const res = deletePure(node.right, succ.value);
  return {
    next: { value: succ.value, left: node.left, right: res.next },
    caseDesc: `2 children (replaced with inorder successor ${succ.value})`,
  };
}

function traverse(
  node: BstNode | null,
  order: 'inorder' | 'preorder' | 'postorder',
  out: number[],
): void {
  if (!node) return;
  if (order === 'preorder') out.push(node.value);
  traverse(node.left, order, out);
  if (order === 'inorder') out.push(node.value);
  traverse(node.right, order, out);
  if (order === 'postorder') out.push(node.value);
}

export function generateBstSteps(initialValues: number[], ops: BstOp[]): Step<BstState>[] {
  let root: BstNode | null = null;
  for (const v of initialValues) {
    root = insertPure(root, v, []);
  }

  const steps: Step<BstState>[] = [
    {
      state: { root: cloneTree(root), traversalOrder: [] },
      highlight: [],
      codeLine: 1,
      note: root ? `Initialized BST with root ${root.value}.` : 'Initialized empty BST.',
    },
  ];

  for (const op of ops) {
    if (op.type === 'insert') {
      const path: string[] = [];
      const hadDuplicate = (function exists(n: BstNode | null): boolean {
        if (!n) return false;
        if (n.value === op.value) return true;
        return op.value < n.value ? exists(n.left) : exists(n.right);
      })(root);

      root = insertPure(root, op.value, path);
      steps.push({
        state: { root: cloneTree(root), traversalOrder: [] },
        highlight: [...path, `bst-${op.value}`],
        codeLine: hadDuplicate ? 5 : 2,
        note: hadDuplicate
          ? `Value ${op.value} already exists in BST (duplicates ignored).`
          : `Inserted ${op.value} into BST.`,
      });
    } else if (op.type === 'search') {
      let curr = root;
      const visited: string[] = [];
      let found = false;
      while (curr) {
        visited.push(`bst-${curr.value}`);
        if (op.value === curr.value) {
          found = true;
          break;
        }
        curr = op.value < curr.value ? curr.left : curr.right;
      }
      steps.push({
        state: { root: cloneTree(root), traversalOrder: [] },
        highlight: visited,
        codeLine: 3,
        note: found
          ? `Found ${op.value} after checking ${visited.length} node(s).`
          : `${op.value} not found in BST.`,
      });
    } else if (op.type === 'delete') {
      const res = deletePure(root, op.value);
      root = res.next;
      steps.push({
        state: { root: cloneTree(root), traversalOrder: [] },
        highlight: [],
        codeLine: 11,
        note:
          res.caseDesc === 'not found'
            ? `${op.value} not found; BST unchanged.`
            : `Deleted ${op.value} (${res.caseDesc}).`,
      });
    } else if (op.type === 'traverse') {
      const order: number[] = [];
      traverse(root, op.order, order);
      if (order.length === 0) {
        steps.push({
          state: { root: cloneTree(root), traversalOrder: [] },
          highlight: [],
          codeLine: 1,
          note: `Tree is empty; ${op.order} traversal is [].`,
        });
      } else {
        order.forEach((val, idx) => {
          steps.push({
            state: { root: cloneTree(root), traversalOrder: order.slice(0, idx + 1) },
            highlight: [`bst-${val}`],
            codeLine: 1,
            note: `${op.order} visit ${idx + 1}/${order.length}: ${val}.`,
          });
        });
      }
    }
  }

  return steps;
}
