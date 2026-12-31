import type { Step } from './types.ts';

export type QueueState = {
  items: (number | null)[];
  front: number;
  rear: number;
  capacity: number;
  circular: boolean;
  output?: number;
};

export type QueueOp =
  | { type: 'enqueue'; value: number }
  | { type: 'dequeue' };

export const LINEAR_QUEUE_C_CODE = [
  'void enqueue(int x) {',
  '  if (rear == MAX - 1) return; // Full',
  '  if (front == -1) front = 0;',
  '  q[++rear] = x;',
  '}',
  'int dequeue() {',
  '  if (front == -1 || front > rear) return -1; // Empty',
  '  return q[front++];',
  '}',
];

export const CIRCULAR_QUEUE_C_CODE = [
  'void enqueue(int x) {',
  '  if ((rear + 1) % MAX == front) return; // Full',
  '  if (front == -1) front = 0;',
  '  rear = (rear + 1) % MAX; q[rear] = x;',
  '}',
  'int dequeue() {',
  '  if (front == -1) return -1; // Empty',
  '  int val = q[front];',
  '  if (front == rear) front = rear = -1; else front = (front + 1) % MAX;',
  '  return val;',
  '}',
];

export function generateLinearQueueSteps(ops: QueueOp[], capacity = 6): Step<QueueState>[] {
  const items: (number | null)[] = Array(capacity).fill(null);
  let front = -1;
  let rear = -1;
  const steps: Step<QueueState>[] = [
    {
      state: { items: items.slice(), front, rear, capacity, circular: false },
      highlight: [],
      codeLine: 1,
      note: 'Initialized empty linear queue (front = -1, rear = -1).',
    },
  ];

  for (const op of ops) {
    if (op.type === 'enqueue') {
      if (rear >= capacity - 1) {
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: false },
          highlight: [`slot-${rear}`],
          codeLine: 2,
          note: `Linear queue full at rear = ${rear}; cannot enqueue ${op.value}.`,
        });
      } else {
        if (front === -1) front = 0;
        rear += 1;
        items[rear] = op.value;
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: false },
          highlight: [`slot-${rear}`],
          codeLine: 4,
          note: `Enqueued ${op.value} at rear = ${rear} (front = ${front}).`,
        });
      }
    } else {
      if (front === -1 || front > rear) {
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: false },
          highlight: [],
          codeLine: 7,
          note: 'Queue underflow: queue is empty.',
        });
      } else {
        const val = items[front]!;
        items[front] = null;
        const oldFront = front;
        front += 1;
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: false, output: val },
          highlight: [`slot-${oldFront}`],
          codeLine: 8,
          note: `Dequeued ${val} from index ${oldFront}; front is now ${front}.`,
        });
      }
    }
  }

  return steps;
}

export function generateCircularQueueSteps(ops: QueueOp[], capacity = 6): Step<QueueState>[] {
  const items: (number | null)[] = Array(capacity).fill(null);
  let front = -1;
  let rear = -1;
  const steps: Step<QueueState>[] = [
    {
      state: { items: items.slice(), front, rear, capacity, circular: true },
      highlight: [],
      codeLine: 1,
      note: 'Initialized empty circular queue (front = -1, rear = -1).',
    },
  ];

  for (const op of ops) {
    if (op.type === 'enqueue') {
      if (front !== -1 && (rear + 1) % capacity === front) {
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: true },
          highlight: [`slot-${rear}`],
          codeLine: 2,
          note: `Circular queue is full ((rear + 1) % ${capacity} == front); cannot enqueue ${op.value}.`,
        });
      } else {
        if (front === -1) front = 0;
        rear = (rear + 1) % capacity;
        items[rear] = op.value;
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: true },
          highlight: [`slot-${rear}`],
          codeLine: 4,
          note: `Enqueued ${op.value} at rear = ${rear} (front = ${front}).`,
        });
      }
    } else {
      if (front === -1) {
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: true },
          highlight: [],
          codeLine: 7,
          note: 'Circular queue underflow: queue is empty (front == -1).',
        });
      } else {
        const val = items[front]!;
        items[front] = null;
        if (front === rear) {
          front = -1;
          rear = -1;
        } else {
          front = (front + 1) % capacity;
        }
        steps.push({
          state: { items: items.slice(), front, rear, capacity, circular: true, output: val },
          highlight: front >= 0 ? [`slot-${front}`] : [],
          codeLine: 9,
          note: `Dequeued ${val}; front = ${front}, rear = ${rear}.`,
        });
      }
    }
  }

  return steps;
}
