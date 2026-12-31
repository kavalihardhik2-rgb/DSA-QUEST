import type { Step } from './types.ts';

export type StackState = {
  items: number[];
  top: number;
  capacity: number;
  output?: string;
};

export type StackOp =
  | { type: 'push'; value: number }
  | { type: 'pop' };

export const STACK_C_CODE = [
  'void push(int x) {',
  '  if (top == MAX - 1) return; // Overflow',
  '  stack[++top] = x;',
  '}',
  'int pop() {',
  '  if (top == -1) return -1; // Underflow',
  '  return stack[top--];',
  '}',
];

export function generateStackSteps(ops: StackOp[], capacity = 6): Step<StackState>[] {
  const items: number[] = [];
  const steps: Step<StackState>[] = [
    {
      state: { items: [], top: -1, capacity },
      highlight: [],
      codeLine: 0,
      note: 'Initialized empty stack with top = -1.',
    },
  ];

  for (const op of ops) {
    if (op.type === 'push') {
      if (items.length >= capacity) {
        steps.push({
          state: { items: items.slice(), top: items.length - 1, capacity },
          highlight: [`slot-${items.length - 1}`],
          codeLine: 2,
          note: `Stack overflow: cannot push ${op.value} when full (capacity ${capacity}).`,
        });
      } else {
        items.push(op.value);
        steps.push({
          state: { items: items.slice(), top: items.length - 1, capacity },
          highlight: [`slot-${items.length - 1}`],
          codeLine: 3,
          note: `Incremented top to ${items.length - 1} and pushed ${op.value}.`,
        });
      }
    } else {
      if (items.length === 0) {
        steps.push({
          state: { items: [], top: -1, capacity },
          highlight: [],
          codeLine: 6,
          note: 'Stack underflow: cannot pop from an empty stack (top == -1).',
        });
      } else {
        const popped = items.pop()!;
        steps.push({
          state: { items: items.slice(), top: items.length - 1, capacity, output: String(popped) },
          highlight: items.length > 0 ? [`slot-${items.length - 1}`] : [],
          codeLine: 7,
          note: `Popped ${popped}; top is now ${items.length - 1}.`,
        });
      }
    }
  }

  return steps;
}

export type InfixState = {
  tokens: string[];
  index: number;
  stack: string[];
  postfix: string[];
};

export const INFIX_C_CODE = [
  'while ((ch = infix[i++]) != \'\\0\') {',
  '  if (isalnum(ch)) postfix[k++] = ch;',
  '  else if (ch == \'(\') push(ch);',
  '  else if (ch == \')\') while (peek() != \'(\') postfix[k++] = pop();',
  '  else { while (!empty() && prec(peek()) >= prec(ch)) postfix[k++] = pop(); push(ch); }',
  '}',
  'while (!empty()) postfix[k++] = pop();',
];

function precedence(op: string): number {
  if (op === '^') return 3;
  if (op === '*' || op === '/') return 2;
  if (op === '+' || op === '-') return 1;
  return 0;
}

export function generateInfixToPostfixSteps(expr: string): Step<InfixState>[] {
  const tokens = expr.replace(/\s+/g, '').split('').filter(Boolean);
  const stack: string[] = [];
  const postfix: string[] = [];
  const steps: Step<InfixState>[] = [
    {
      state: { tokens, index: -1, stack: [], postfix: [] },
      highlight: [],
      codeLine: 1,
      note: tokens.length === 0 ? 'Empty expression.' : `Ready to convert "${tokens.join('')}" to postfix.`,
    },
  ];

  tokens.forEach((ch, idx) => {
    if (/^[a-zA-Z0-9]$/.test(ch)) {
      postfix.push(ch);
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), postfix: postfix.slice() },
        highlight: [`tok-${idx}`],
        codeLine: 2,
        note: `Operand '${ch}' appended directly to postfix output.`,
      });
    } else if (ch === '(') {
      stack.push(ch);
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), postfix: postfix.slice() },
        highlight: [`tok-${idx}`],
        codeLine: 3,
        note: "Pushed '(' onto operator stack.",
      });
    } else if (ch === ')') {
      while (stack.length > 0 && stack[stack.length - 1] !== '(') {
        postfix.push(stack.pop()!);
      }
      if (stack[stack.length - 1] === '(') stack.pop();
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), postfix: postfix.slice() },
        highlight: [`tok-${idx}`],
        codeLine: 4,
        note: "Popped operators until matching '(' and discarded parentheses.",
      });
    } else {
      while (
        stack.length > 0 &&
        stack[stack.length - 1] !== '(' &&
        precedence(stack[stack.length - 1]) >= precedence(ch)
      ) {
        postfix.push(stack.pop()!);
      }
      stack.push(ch);
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), postfix: postfix.slice() },
        highlight: [`tok-${idx}`],
        codeLine: 5,
        note: `Popped higher/equal precedence operators, then pushed '${ch}'.`,
      });
    }
  });

  if (stack.length > 0) {
    while (stack.length > 0) {
      const top = stack.pop()!;
      if (top !== '(') postfix.push(top);
    }
    steps.push({
      state: { tokens, index: tokens.length, stack: [], postfix: postfix.slice() },
      highlight: [],
      codeLine: 7,
      note: `Emptied remaining stack operators. Postfix: ${postfix.join(' ')}.`,
    });
  }

  return steps;
}

export type PostfixEvalState = {
  tokens: string[];
  index: number;
  stack: number[];
  result: number | null;
};

export const POSTFIX_EVAL_C_CODE = [
  'for (int i = 0; i < n; i++) {',
  '  if (isdigit(tok[i])) push(tok[i] - \'0\');',
  '  else {',
  '    int b = pop(), a = pop();',
  '    push(applyOp(a, b, tok[i]));',
  '  }',
  '}',
  'return pop();',
];

export function generatePostfixEvalSteps(expr: string): Step<PostfixEvalState>[] {
  const tokens = expr.trim().split(/\s+/).filter(Boolean);
  const stack: number[] = [];
  const steps: Step<PostfixEvalState>[] = [
    {
      state: { tokens, index: -1, stack: [], result: null },
      highlight: [],
      codeLine: 1,
      note: tokens.length === 0 ? 'Empty postfix expression.' : `Evaluating postfix: ${tokens.join(' ')}`,
    },
  ];

  tokens.forEach((tok, idx) => {
    if (/^-?\d+$/.test(tok)) {
      const num = Number(tok);
      stack.push(num);
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), result: null },
        highlight: [`tok-${idx}`],
        codeLine: 2,
        note: `Pushed operand ${num} onto evaluation stack.`,
      });
    } else if (['+', '-', '*', '/'].includes(tok)) {
      if (stack.length < 2) {
        steps.push({
          state: { tokens, index: idx, stack: stack.slice(), result: null },
          highlight: [`tok-${idx}`],
          codeLine: 4,
          note: `Error: not enough operands for '${tok}'.`,
        });
        return;
      }
      const b = stack.pop()!;
      const a = stack.pop()!;
      const res =
        tok === '+' ? a + b : tok === '-' ? a - b : tok === '*' ? a * b : b === 0 ? 0 : Math.trunc(a / b);
      stack.push(res);
      steps.push({
        state: { tokens, index: idx, stack: stack.slice(), result: null },
        highlight: [`tok-${idx}`],
        codeLine: 5,
        note: `Popped ${a} and ${b}, computed ${a} ${tok} ${b} = ${res}, pushed ${res}.`,
      });
    }
  });

  const finalResult = stack.length === 1 ? stack[0] : null;
  if (tokens.length > 0) {
    steps.push({
      state: { tokens, index: tokens.length, stack: stack.slice(), result: finalResult },
      highlight: [],
      codeLine: 8,
      note: finalResult !== null ? `Evaluation complete. Result = ${finalResult}.` : 'Invalid postfix expression.',
    });
  }

  return steps;
}
