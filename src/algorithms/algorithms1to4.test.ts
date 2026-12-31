import { describe, expect, it } from 'vitest';
import { generateBstSteps } from './bst.ts';
import { generateLinkedListSteps } from './linkedList.ts';
import { generateCircularQueueSteps, generateLinearQueueSteps } from './queue.ts';
import {
  generateInfixToPostfixSteps,
  generatePostfixEvalSteps,
  generateStackSteps,
} from './stack.ts';

describe('Visualizer 1: Stack & Expressions', () => {
  it('handles empty stack underflow and single element push/pop', () => {
    const underflow = generateStackSteps([{ type: 'pop' }]);
    expect(underflow[underflow.length - 1].note.toLowerCase()).toContain('underflow');

    const single = generateStackSteps([{ type: 'push', value: 42 }, { type: 'pop' }]);
    expect(single[1].state.items).toEqual([42]);
    expect(single[2].state.items).toEqual([]);
    expect(single[2].state.output).toBe('42');
  });

  it('converts infix to postfix and evaluates postfix', () => {
    const infix = generateInfixToPostfixSteps('(A+B)*C');
    expect(infix[infix.length - 1].state.postfix.join('')).toBe('AB+C*');

    const evalSteps = generatePostfixEvalSteps('5 3 2 * +');
    expect(evalSteps[evalSteps.length - 1].state.result).toBe(11);
  });
});

describe('Visualizer 2: Linear & Circular Queue', () => {
  it('handles empty dequeue and circular wrap-around', () => {
    const emptyLin = generateLinearQueueSteps([{ type: 'dequeue' }]);
    expect(emptyLin[emptyLin.length - 1].note.toLowerCase()).toContain('underflow');

    const circ = generateCircularQueueSteps(
      [
        { type: 'enqueue', value: 10 },
        { type: 'enqueue', value: 20 },
        { type: 'enqueue', value: 30 },
        { type: 'dequeue' },
        { type: 'enqueue', value: 40 },
      ],
      3,
    );
    const last = circ[circ.length - 1].state;
    expect(last.front).toBe(1);
    expect(last.rear).toBe(0);
    expect(last.items[0]).toBe(40);
  });
});

describe('Visualizer 3: Singly Linked List', () => {
  it('handles empty, single-element, and duplicate values on reverse/delete', () => {
    const emptyRev = generateLinkedListSteps([], [{ type: 'reverse' }]);
    expect(emptyRev[emptyRev.length - 1].state.nodes).toEqual([]);

    const single = generateLinkedListSteps([7], [{ type: 'reverse' }]);
    expect(single[single.length - 1].state.nodes.map((n) => n.value)).toEqual([7]);

    const dups = generateLinkedListSteps(
      [5, 5, 10],
      [{ type: 'deleteValue', value: 5 }, { type: 'reverse' }],
    );
    expect(dups[dups.length - 1].state.nodes.map((n) => n.value)).toEqual([10, 5]);
  });
});

describe('Visualizer 4: Binary Search Tree', () => {
  it('handles empty tree, duplicates, and all 3 delete cases + inorder traversal', () => {
    const empty = generateBstSteps([], [{ type: 'traverse', order: 'inorder' }]);
    expect(empty[empty.length - 1].state.traversalOrder).toEqual([]);

    const bst = generateBstSteps(
      [50, 30, 70, 20, 40, 60, 80],
      [
        { type: 'insert', value: 30 }, // duplicate ignored
        { type: 'delete', value: 20 }, // 0 children (leaf)
        { type: 'delete', value: 30 }, // 1 child (40)
        { type: 'delete', value: 50 }, // 2 children (inorder successor 60)
        { type: 'traverse', order: 'inorder' },
      ],
    );
    const last = bst[bst.length - 1].state;
    expect(last.traversalOrder).toEqual([40, 60, 70, 80]);
  });
});
