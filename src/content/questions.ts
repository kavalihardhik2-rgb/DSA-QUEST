import type { Question } from './types.ts';

// Syllabus tags marked needsReview: true until verified against the official VTU PDF in Phase 4.
export const QUESTIONS: Question[] = [
  {
    "id": "w1-l1-q1",
    "world": "w1",
    "level": 1,
    "topic": "Arrays · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What is the time complexity of accessing an element at index i in an array?",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(1)"
      },
      {
        "id": "d",
        "text": "O(n²)"
      }
    ],
    "answer": "c",
    "explanation": "Arrays store elements in contiguous memory. Direct index calculation (base + i×size) gives O(1) access — the fundamental advantage of arrays.",
    "needsReview": true
  },
  {
    "id": "w1-l1-q2",
    "world": "w1",
    "level": 1,
    "topic": "Arrays · Indexing",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "In C, what is the index of the last element of an array declared as int arr[10]?",
    "options": [
      {
        "id": "a",
        "text": "10"
      },
      {
        "id": "b",
        "text": "9"
      },
      {
        "id": "c",
        "text": "11"
      },
      {
        "id": "d",
        "text": "8"
      }
    ],
    "answer": "b",
    "explanation": "C arrays are 0-indexed. An array of size 10 has valid indices 0 through 9. Accessing arr[10] is undefined behavior.",
    "needsReview": true
  },
  {
    "id": "w1-l1-q3",
    "world": "w1",
    "level": 1,
    "topic": "Arrays · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What does the following code print?",
    "code": "int arr[] = {10, 20, 30, 40, 50};\nprintf(\"%d\", arr[2]);",
    "options": [
      {
        "id": "a",
        "text": "10"
      },
      {
        "id": "b",
        "text": "20"
      },
      {
        "id": "c",
        "text": "30"
      },
      {
        "id": "d",
        "text": "40"
      }
    ],
    "answer": "c",
    "explanation": "arr[2] accesses the element at index 2, which is 30 (0→10, 1→20, 2→30).",
    "needsReview": true
  },
  {
    "id": "w1-l2-q1",
    "world": "w1",
    "level": 2,
    "topic": "Searching",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What is the worst-case time complexity of Linear Search?",
    "options": [
      {
        "id": "a",
        "text": "O(1)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(n log n)"
      }
    ],
    "answer": "c",
    "explanation": "Linear search scans each element one by one. In the worst case (element not found or at the end), it checks all n elements → O(n).",
    "needsReview": true
  },
  {
    "id": "w1-l2-q2",
    "world": "w1",
    "level": 2,
    "topic": "Searching",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "Binary search requires the array to be:",
    "options": [
      {
        "id": "a",
        "text": "Sorted"
      },
      {
        "id": "b",
        "text": "Unsorted"
      },
      {
        "id": "c",
        "text": "Filled with distinct values"
      },
      {
        "id": "d",
        "text": "Of even length"
      }
    ],
    "answer": "a",
    "explanation": "Binary search works by comparing the middle element and eliminating half the search space. This only works correctly on a sorted array.",
    "needsReview": true
  },
  {
    "id": "w1-l2-q3",
    "world": "w1",
    "level": 2,
    "topic": "Searching",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "For an array of n=1024 elements, how many comparisons does binary search need in the worst case?",
    "options": [
      {
        "id": "a",
        "text": "10"
      },
      {
        "id": "b",
        "text": "11"
      },
      {
        "id": "c",
        "text": "512"
      },
      {
        "id": "d",
        "text": "1024"
      }
    ],
    "answer": "b",
    "explanation": "Binary search takes ⌊log₂(n)⌋ + 1 comparisons in the worst case (when the target is not found or found on the final step). ⌊log₂(1024)⌋ + 1 = 10 + 1 = 11.",
    "needsReview": true
  },
  {
    "id": "w1-l3-q1",
    "world": "w1",
    "level": 3,
    "topic": "2D Arrays",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In row-major order storage, which element is stored first?",
    "options": [
      {
        "id": "a",
        "text": "Elements of the last row"
      },
      {
        "id": "b",
        "text": "Elements of the first column"
      },
      {
        "id": "c",
        "text": "Elements of the first row"
      },
      {
        "id": "d",
        "text": "Diagonal elements"
      }
    ],
    "answer": "c",
    "explanation": "Row-major order (used in C) stores all elements of row 0 first, then row 1, etc. Column-major is used in Fortran/MATLAB.",
    "needsReview": true
  },
  {
    "id": "w1-l3-q2",
    "world": "w1",
    "level": 3,
    "topic": "2D Arrays",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the address formula for A[i][j] in row-major order if base address is B, each element takes W bytes, and the array has N columns?",
    "options": [
      {
        "id": "a",
        "text": "B + (j×N + i)×W"
      },
      {
        "id": "b",
        "text": "B + (i×N + j)×W"
      },
      {
        "id": "c",
        "text": "B + i×j×W"
      },
      {
        "id": "d",
        "text": "B + (i+j)×W"
      }
    ],
    "answer": "b",
    "explanation": "Row-major address = Base + (i × number_of_columns + j) × element_size. Row i skips i×N elements, then offset by j.",
    "needsReview": true
  },
  {
    "id": "w1-l3-q3",
    "world": "w1",
    "level": 3,
    "topic": "2D Arrays",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "The time complexity of matrix multiplication of two n×n matrices using the naive algorithm is:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(n²)"
      },
      {
        "id": "c",
        "text": "O(n³)"
      },
      {
        "id": "d",
        "text": "O(n log n)"
      }
    ],
    "answer": "c",
    "explanation": "Three nested loops (i, j, k) each running n times gives O(n³). Strassen's algorithm improves this to ~O(n^2.81).",
    "needsReview": true
  },
  {
    "id": "w1-l4-q1",
    "world": "w1",
    "level": 4,
    "topic": "Strings",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In C, strings are terminated by:",
    "options": [
      {
        "id": "a",
        "text": "A newline '\\n'"
      },
      {
        "id": "b",
        "text": "A null character '\\0'"
      },
      {
        "id": "c",
        "text": "A space ' '"
      },
      {
        "id": "d",
        "text": "A semicolon ';'"
      }
    ],
    "answer": "b",
    "explanation": "C strings are null-terminated. The null character '\\0' (ASCII 0) marks the end. This is why char arr[5] can hold at most a 4-character string.",
    "needsReview": true
  },
  {
    "id": "w1-l4-q2",
    "world": "w1",
    "level": 4,
    "topic": "Strings",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the time complexity of the naive string pattern matching (brute force)?",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(m)"
      },
      {
        "id": "c",
        "text": "O(n×m)"
      },
      {
        "id": "d",
        "text": "O(n+m)"
      }
    ],
    "answer": "c",
    "explanation": "For each of the n positions in text, brute force compares up to m characters of pattern → O(n×m). KMP improves this to O(n+m).",
    "needsReview": true
  },
  {
    "id": "w1-l4-q3",
    "world": "w1",
    "level": 4,
    "topic": "Strings",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What does strlen(\"Hello\") return?",
    "options": [
      {
        "id": "a",
        "text": "6"
      },
      {
        "id": "b",
        "text": "5"
      },
      {
        "id": "c",
        "text": "4"
      },
      {
        "id": "d",
        "text": "0"
      }
    ],
    "answer": "b",
    "explanation": "strlen counts characters until (but not including) the null terminator. \"Hello\" has 5 characters: H-e-l-l-o.",
    "needsReview": true
  },
  {
    "id": "w1-l5-q1",
    "world": "w1",
    "level": 5,
    "topic": "Sparse Matrix",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "A sparse matrix is one where:",
    "options": [
      {
        "id": "a",
        "text": "All elements are zero"
      },
      {
        "id": "b",
        "text": "Most elements are zero"
      },
      {
        "id": "c",
        "text": "Most elements are non-zero"
      },
      {
        "id": "d",
        "text": "It has more rows than columns"
      }
    ],
    "answer": "b",
    "explanation": "A sparse matrix has predominantly zero entries. Representing it normally wastes memory; special structures (triplet, compressed) save space.",
    "needsReview": true
  },
  {
    "id": "w1-l5-q2",
    "world": "w1",
    "level": 5,
    "topic": "Sparse Matrix",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "In the triplet representation of a sparse matrix, each non-zero element is stored as:",
    "options": [
      {
        "id": "a",
        "text": "(value)"
      },
      {
        "id": "b",
        "text": "(row, value)"
      },
      {
        "id": "c",
        "text": "(row, col, value)"
      },
      {
        "id": "d",
        "text": "(col, row, value, matrix_size)"
      }
    ],
    "answer": "c",
    "explanation": "Each non-zero element needs three values: its row index, column index, and the actual value — hence 'triplet' representation.",
    "needsReview": true
  },
  {
    "id": "w1-l5-q3",
    "world": "w1",
    "level": 5,
    "topic": "Sparse Matrix",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "For a 100×100 matrix with only 50 non-zero elements, triplet representation saves approximately what fraction of space compared to a full 2D array?",
    "options": [
      {
        "id": "a",
        "text": "50%"
      },
      {
        "id": "b",
        "text": "98.5%"
      },
      {
        "id": "c",
        "text": "5%"
      },
      {
        "id": "d",
        "text": "10%"
      }
    ],
    "answer": "b",
    "explanation": "Full array: 10,000 elements. Triplet: 3 values per non-zero = 150 values. Savings ≈ (10000 - 150) / 10000 = 98.5%.",
    "needsReview": true
  },
  {
    "id": "w2-l1-q1",
    "world": "w2",
    "level": 1,
    "topic": "Stack · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "A stack follows which principle?",
    "options": [
      {
        "id": "a",
        "text": "FIFO — First In First Out"
      },
      {
        "id": "b",
        "text": "LIFO — Last In First Out"
      },
      {
        "id": "c",
        "text": "Random Access — Direct Index"
      },
      {
        "id": "d",
        "text": "LILO — Last In Last Out"
      }
    ],
    "answer": "b",
    "explanation": "A stack is LIFO: the last element pushed is the first one popped. Think of a pile of plates — you always take the top plate.",
    "needsReview": true
  },
  {
    "id": "w2-l1-q2",
    "world": "w2",
    "level": 1,
    "topic": "Stack · Operations",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What is the time complexity of push and pop operations in a stack?",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(1)"
      },
      {
        "id": "d",
        "text": "O(n²)"
      }
    ],
    "answer": "c",
    "explanation": "Both push and pop operate on the top of the stack. No traversal needed → O(1) for both operations.",
    "needsReview": true
  },
  {
    "id": "w2-l1-q3",
    "world": "w2",
    "level": 1,
    "topic": "Stack · Errors",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What happens when you try to pop from an empty stack?",
    "options": [
      {
        "id": "a",
        "text": "Returns -1 silently"
      },
      {
        "id": "b",
        "text": "Stack Underflow error"
      },
      {
        "id": "c",
        "text": "Returns null pointer"
      },
      {
        "id": "d",
        "text": "Resizes to zero"
      }
    ],
    "answer": "b",
    "explanation": "Popping from an empty stack causes a Stack Underflow condition — an error that must be handled in your implementation.",
    "needsReview": true
  },
  {
    "id": "w2-l2-q1",
    "world": "w2",
    "level": 2,
    "topic": "Stack · Applications",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "Which application uses a stack for checking balanced parentheses?",
    "options": [
      {
        "id": "a",
        "text": "Huffman coding tree"
      },
      {
        "id": "b",
        "text": "Bracket validation"
      },
      {
        "id": "c",
        "text": "BFS graph traversal"
      },
      {
        "id": "d",
        "text": "Dijkstra shortest path"
      }
    ],
    "answer": "b",
    "explanation": "Push opening brackets; for each closing bracket, check if the top of the stack has the matching opener. At end, stack should be empty.",
    "needsReview": true
  },
  {
    "id": "w2-l2-q2",
    "world": "w2",
    "level": 2,
    "topic": "Stack · Postfix",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Evaluate the postfix expression: 5 3 2 * +",
    "options": [
      {
        "id": "a",
        "text": "25"
      },
      {
        "id": "b",
        "text": "11"
      },
      {
        "id": "c",
        "text": "10"
      },
      {
        "id": "d",
        "text": "16"
      }
    ],
    "answer": "b",
    "explanation": "Process: push 5, push 3, push 2. * → pop 2,3 → push 6. + → pop 6,5 → push 11. Result = 11.",
    "needsReview": true
  },
  {
    "id": "w2-l2-q3",
    "world": "w2",
    "level": 2,
    "topic": "Stack · Postfix",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Convert infix A + B * C to postfix. What is the result?",
    "options": [
      {
        "id": "a",
        "text": "ABC*+"
      },
      {
        "id": "b",
        "text": "AB+C*"
      },
      {
        "id": "c",
        "text": "A+BC*"
      },
      {
        "id": "d",
        "text": "ABC+*"
      }
    ],
    "answer": "a",
    "explanation": "* has higher precedence than +, so B*C is evaluated first. Postfix: A B C * + (read left to right, apply operator to last two operands).",
    "needsReview": true
  },
  {
    "id": "w2-l3-q1",
    "world": "w2",
    "level": 3,
    "topic": "Queue · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "A queue follows which principle?",
    "options": [
      {
        "id": "a",
        "text": "LIFO — Last In First Out"
      },
      {
        "id": "b",
        "text": "FIFO — First In First Out"
      },
      {
        "id": "c",
        "text": "Random index access"
      },
      {
        "id": "d",
        "text": "Priority sorted order"
      }
    ],
    "answer": "b",
    "explanation": "Queue is FIFO: the first element enqueued is the first one dequeued. Think of a real queue/line at a counter.",
    "needsReview": true
  },
  {
    "id": "w2-l3-q2",
    "world": "w2",
    "level": 3,
    "topic": "Queue · Implementation",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In a queue implemented using an array, which pointer moves during dequeue?",
    "options": [
      {
        "id": "a",
        "text": "Rear"
      },
      {
        "id": "b",
        "text": "Front"
      },
      {
        "id": "c",
        "text": "Both front and rear"
      },
      {
        "id": "d",
        "text": "Neither"
      }
    ],
    "answer": "b",
    "explanation": "Elements are added at the rear and removed from the front. During dequeue, the front pointer advances (front++).",
    "needsReview": true
  },
  {
    "id": "w2-l3-q3",
    "world": "w2",
    "level": 3,
    "topic": "Queue · Circular",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "A circular queue of size 5 has front=2, rear=1. How many elements are in the queue?",
    "options": [
      {
        "id": "a",
        "text": "4"
      },
      {
        "id": "b",
        "text": "3"
      },
      {
        "id": "c",
        "text": "5 (full)"
      },
      {
        "id": "d",
        "text": "2"
      }
    ],
    "answer": "a",
    "explanation": "In a circular queue: count = (rear - front + size) % size = (1 - 2 + 5) % 5 = 4. Or track count separately.",
    "needsReview": true
  },
  {
    "id": "w2-l4-q1",
    "world": "w2",
    "level": 4,
    "topic": "Deque",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "A deque (Double Ended Queue) allows insertion and deletion at:",
    "options": [
      {
        "id": "a",
        "text": "Only the front"
      },
      {
        "id": "b",
        "text": "Only the rear"
      },
      {
        "id": "c",
        "text": "Both front and rear"
      },
      {
        "id": "d",
        "text": "Middle only"
      }
    ],
    "answer": "c",
    "explanation": "Deque (pronounced 'deck') supports insert/delete at BOTH ends. This makes it more flexible — it can simulate both a stack and a queue.",
    "needsReview": true
  },
  {
    "id": "w2-l4-q2",
    "world": "w2",
    "level": 4,
    "topic": "Priority Queue",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Which real-world scenario is best modeled by a priority queue?",
    "options": [
      {
        "id": "a",
        "text": "Undo history in a text editor"
      },
      {
        "id": "b",
        "text": "OS CPU scheduling (process priorities)"
      },
      {
        "id": "c",
        "text": "Browser history"
      },
      {
        "id": "d",
        "text": "Call stack in recursion"
      }
    ],
    "answer": "b",
    "explanation": "Priority queues assign each element a priority. OS schedulers use them to always run the highest-priority process next.",
    "needsReview": true
  },
  {
    "id": "w2-l4-q3",
    "world": "w2",
    "level": 4,
    "topic": "Priority Queue",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What data structure is used internally to implement an efficient priority queue?",
    "options": [
      {
        "id": "a",
        "text": "Sorted array"
      },
      {
        "id": "b",
        "text": "Linked list"
      },
      {
        "id": "c",
        "text": "Binary heap"
      },
      {
        "id": "d",
        "text": "Hash table"
      }
    ],
    "answer": "c",
    "explanation": "A binary heap gives O(log n) insert and O(log n) extract-min/max, making it ideal for priority queues.",
    "needsReview": true
  },
  {
    "id": "w2-l5-q1",
    "world": "w2",
    "level": 5,
    "topic": "Queue · Applications",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Which traversal algorithm uses a queue?",
    "options": [
      {
        "id": "a",
        "text": "Inorder traversal"
      },
      {
        "id": "b",
        "text": "DFS (Depth First Search)"
      },
      {
        "id": "c",
        "text": "BFS (Breadth First Search)"
      },
      {
        "id": "d",
        "text": "Postorder traversal"
      }
    ],
    "answer": "c",
    "explanation": "BFS explores neighbors level by level. A queue ensures nodes are processed in the order they were discovered (FIFO).",
    "needsReview": true
  },
  {
    "id": "w2-l5-q2",
    "world": "w2",
    "level": 5,
    "topic": "Stack · Recursion",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Recursion uses the system's _____ internally.",
    "options": [
      {
        "id": "a",
        "text": "Queue"
      },
      {
        "id": "b",
        "text": "Stack"
      },
      {
        "id": "c",
        "text": "Deque"
      },
      {
        "id": "d",
        "text": "Linked list"
      }
    ],
    "answer": "b",
    "explanation": "Each recursive call is pushed onto the call stack. When a function returns, its frame is popped. Deep recursion can cause a stack overflow.",
    "needsReview": true
  },
  {
    "id": "w2-l5-q3",
    "world": "w2",
    "level": 5,
    "topic": "Stack · Operations",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What is the output of this stack operation sequence: push(1), push(2), push(3), pop(), push(4), pop(), pop()?",
    "code": "Stack: push(1) push(2) push(3)\npop() → ?\npush(4)\npop() → ?\npop() → ?",
    "options": [
      {
        "id": "a",
        "text": "3, 4, 2"
      },
      {
        "id": "b",
        "text": "1, 2, 3"
      },
      {
        "id": "c",
        "text": "3, 2, 1"
      },
      {
        "id": "d",
        "text": "4, 3, 2"
      }
    ],
    "answer": "a",
    "explanation": "After push(1,2,3): stack=[1,2,3]. pop()→3. push(4): stack=[1,2,4]. pop()→4. pop()→2. Sequence: 3,4,2.",
    "needsReview": true
  },
  {
    "id": "w3-l1-q1",
    "world": "w3",
    "level": 1,
    "topic": "Linked List · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What is the time complexity of inserting a node at the beginning of a singly linked list?",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(1)"
      },
      {
        "id": "d",
        "text": "O(n²)"
      }
    ],
    "answer": "c",
    "explanation": "To insert at head: create new node, set new.next = head, update head = new. Just pointer updates — O(1). No traversal needed.",
    "needsReview": true
  },
  {
    "id": "w3-l1-q2",
    "world": "w3",
    "level": 1,
    "topic": "Linked List · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What does the 'next' pointer of the last node in a singly linked list contain?",
    "options": [
      {
        "id": "a",
        "text": "The address of the first node"
      },
      {
        "id": "b",
        "text": "The value -1"
      },
      {
        "id": "c",
        "text": "NULL"
      },
      {
        "id": "d",
        "text": "The address of itself"
      }
    ],
    "answer": "c",
    "explanation": "The last node's next pointer is NULL, marking the end of the list. In circular lists, it would point back to the head.",
    "needsReview": true
  },
  {
    "id": "w3-l1-q3",
    "world": "w3",
    "level": 1,
    "topic": "Linked List · vs Arrays",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Which of the following is NOT an advantage of linked lists over arrays?",
    "options": [
      {
        "id": "a",
        "text": "Dynamic size"
      },
      {
        "id": "b",
        "text": "Efficient insertion/deletion at any position"
      },
      {
        "id": "c",
        "text": "Random access in O(1)"
      },
      {
        "id": "d",
        "text": "No memory waste (no pre-allocation)"
      }
    ],
    "answer": "c",
    "explanation": "Linked lists do NOT support O(1) random access. To reach the kth node you must traverse from the head → O(k). Arrays excel at this.",
    "needsReview": true
  },
  {
    "id": "w3-l2-q1",
    "world": "w3",
    "level": 2,
    "topic": "Doubly Linked List",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In a doubly linked list, each node has:",
    "options": [
      {
        "id": "a",
        "text": "One pointer (next)"
      },
      {
        "id": "b",
        "text": "Two pointers (next, prev)"
      },
      {
        "id": "c",
        "text": "Three pointers (next, prev, data)"
      },
      {
        "id": "d",
        "text": "No pointers"
      }
    ],
    "answer": "b",
    "explanation": "A doubly linked list node has both a 'next' pointer (to next node) and a 'prev' pointer (to previous node), allowing bidirectional traversal.",
    "needsReview": true
  },
  {
    "id": "w3-l2-q2",
    "world": "w3",
    "level": 2,
    "topic": "Doubly Linked List",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the advantage of a doubly linked list over a singly linked list?",
    "options": [
      {
        "id": "a",
        "text": "Uses less memory per node"
      },
      {
        "id": "b",
        "text": "Bidirectional traversal"
      },
      {
        "id": "c",
        "text": "O(1) random index access"
      },
      {
        "id": "d",
        "text": "Faster linear searching"
      }
    ],
    "answer": "b",
    "explanation": "The extra 'prev' pointer allows traversal in both forward and backward directions. This simplifies deletion (no need for a previous-pointer hack).",
    "needsReview": true
  },
  {
    "id": "w3-l2-q3",
    "world": "w3",
    "level": 2,
    "topic": "Doubly Linked List",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "To delete a node p from a doubly linked list (not the head or tail), which pointers must be updated?",
    "options": [
      {
        "id": "a",
        "text": "Only p->next->prev pointer"
      },
      {
        "id": "b",
        "text": "Only p->prev->next pointer"
      },
      {
        "id": "c",
        "text": "Both neighbor pointers"
      },
      {
        "id": "d",
        "text": "None — just call free(p)"
      }
    ],
    "answer": "c",
    "explanation": "You must: set p->prev->next = p->next AND set p->next->prev = p->prev. Both neighbors must bypass the deleted node.",
    "needsReview": true
  },
  {
    "id": "w3-l3-q1",
    "world": "w3",
    "level": 3,
    "topic": "Circular Linked List",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In a circular linked list, the last node's next pointer points to:",
    "options": [
      {
        "id": "a",
        "text": "NULL"
      },
      {
        "id": "b",
        "text": "The last node itself"
      },
      {
        "id": "c",
        "text": "The first (head) node"
      },
      {
        "id": "d",
        "text": "The second node"
      }
    ],
    "answer": "c",
    "explanation": "In a circular list there is no NULL terminator. The last node's next points back to the head, forming a circle.",
    "needsReview": true
  },
  {
    "id": "w3-l3-q2",
    "world": "w3",
    "level": 3,
    "topic": "Circular Linked List",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Josephus problem is efficiently solved using:",
    "options": [
      {
        "id": "a",
        "text": "Array"
      },
      {
        "id": "b",
        "text": "Binary tree"
      },
      {
        "id": "c",
        "text": "Circular linked list"
      },
      {
        "id": "d",
        "text": "Stack"
      }
    ],
    "answer": "c",
    "explanation": "The Josephus problem involves counting around a circle of people. A circular linked list naturally models this — traverse and delete every kth node.",
    "needsReview": true
  },
  {
    "id": "w3-l3-q3",
    "world": "w3",
    "level": 3,
    "topic": "Linked List · Algorithms",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Floyd's cycle detection algorithm uses:",
    "options": [
      {
        "id": "a",
        "text": "One head pointer"
      },
      {
        "id": "b",
        "text": "Slow & fast pointers"
      },
      {
        "id": "c",
        "text": "Three list pointers"
      },
      {
        "id": "d",
        "text": "A separate hash set"
      }
    ],
    "answer": "b",
    "explanation": "Floyd's (tortoise and hare): slow moves 1 step, fast moves 2 steps. If there's a cycle, they will meet. O(n) time, O(1) space.",
    "needsReview": true
  },
  {
    "id": "w3-l4-q1",
    "world": "w3",
    "level": 4,
    "topic": "Linked List · Algorithms",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the time complexity of finding the middle element of a linked list using two pointers?",
    "options": [
      {
        "id": "a",
        "text": "O(n²)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(1)"
      }
    ],
    "answer": "c",
    "explanation": "Two-pointer technique: slow moves 1 step, fast moves 2 steps. When fast reaches end, slow is at the middle. One pass → O(n).",
    "needsReview": true
  },
  {
    "id": "w3-l4-q2",
    "world": "w3",
    "level": 4,
    "topic": "Linked List · Algorithms",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "To reverse a singly linked list iteratively, you need:",
    "options": [
      {
        "id": "a",
        "text": "O(n) auxiliary array"
      },
      {
        "id": "b",
        "text": "O(1) extra pointer space"
      },
      {
        "id": "c",
        "text": "Recursive call stack"
      },
      {
        "id": "d",
        "text": "An auxiliary stack"
      }
    ],
    "answer": "b",
    "explanation": "Three pointers (prev=NULL, curr=head, next): iterate through, reversing each next pointer. At end, head=prev. O(n) time, O(1) space.",
    "needsReview": true
  },
  {
    "id": "w3-l4-q3",
    "world": "w3",
    "level": 4,
    "topic": "Linked List · Applications",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "A linked list implementation of stack has push() at the head. What is the time complexity?",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(1)"
      },
      {
        "id": "c",
        "text": "O(log n)"
      },
      {
        "id": "d",
        "text": "O(n²)"
      }
    ],
    "answer": "b",
    "explanation": "Inserting at the head of a linked list is O(1) — just create a node and update the head pointer. Perfect for stack implementation.",
    "needsReview": true
  },
  {
    "id": "w3-l5-q1",
    "world": "w3",
    "level": 5,
    "topic": "Linked List · Sorting",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which sorting algorithm is most efficient for sorting a linked list?",
    "options": [
      {
        "id": "a",
        "text": "Bubble sort"
      },
      {
        "id": "b",
        "text": "Merge sort"
      },
      {
        "id": "c",
        "text": "Insertion sort"
      },
      {
        "id": "d",
        "text": "Quick sort"
      }
    ],
    "answer": "b",
    "explanation": "Merge sort is O(n log n) and works well for linked lists since merging two sorted lists is efficient with pointer manipulation. No random access needed.",
    "needsReview": true
  },
  {
    "id": "w3-l5-q2",
    "world": "w3",
    "level": 5,
    "topic": "Linked List · Complexity",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What is the space complexity of a linked list that stores n elements?",
    "options": [
      {
        "id": "a",
        "text": "O(1)"
      },
      {
        "id": "b",
        "text": "O(n)"
      },
      {
        "id": "c",
        "text": "O(log n)"
      },
      {
        "id": "d",
        "text": "O(n²)"
      }
    ],
    "answer": "b",
    "explanation": "Each of the n nodes uses O(1) space (data + pointer(s)). Total space = O(n). Note: each node uses MORE memory than an array element due to pointers.",
    "needsReview": true
  },
  {
    "id": "w3-l5-q3",
    "world": "w3",
    "level": 5,
    "topic": "Linked List · Memory",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "In memory, elements of a linked list are stored:",
    "options": [
      {
        "id": "a",
        "text": "Contiguously (side by side)"
      },
      {
        "id": "b",
        "text": "At random locations connected by pointers"
      },
      {
        "id": "c",
        "text": "In a stack frame"
      },
      {
        "id": "d",
        "text": "In sorted order"
      }
    ],
    "answer": "b",
    "explanation": "Unlike arrays, linked list nodes can be anywhere in memory. Pointers connect them logically. This enables dynamic allocation but reduces cache efficiency.",
    "needsReview": true
  },
  {
    "id": "w4-l1-q1",
    "world": "w4",
    "level": 1,
    "topic": "Binary Tree · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "In a binary tree, each node has at most _____ children.",
    "options": [
      {
        "id": "a",
        "text": "1"
      },
      {
        "id": "b",
        "text": "2"
      },
      {
        "id": "c",
        "text": "3"
      },
      {
        "id": "d",
        "text": "Unlimited"
      }
    ],
    "answer": "b",
    "explanation": "Binary = 2. Each node has a left child and/or a right child. A node with 0 children is a leaf.",
    "needsReview": true
  },
  {
    "id": "w4-l1-q2",
    "world": "w4",
    "level": 1,
    "topic": "Binary Tree · Terminology",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "The height of a tree is defined as:",
    "options": [
      {
        "id": "a",
        "text": "Total number of nodes in the tree"
      },
      {
        "id": "b",
        "text": "Edges on longest root-to-leaf path"
      },
      {
        "id": "c",
        "text": "Total number of leaf nodes"
      },
      {
        "id": "d",
        "text": "Number of internal levels"
      }
    ],
    "answer": "b",
    "explanation": "Height = number of edges on the longest root-to-leaf path. A single-node tree has height 0. An empty tree has height -1.",
    "needsReview": true
  },
  {
    "id": "w4-l1-q3",
    "world": "w4",
    "level": 1,
    "topic": "Binary Tree · Properties",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the maximum number of nodes in a binary tree of height h?",
    "options": [
      {
        "id": "a",
        "text": "2h"
      },
      {
        "id": "b",
        "text": "2^(h+1) - 1"
      },
      {
        "id": "c",
        "text": "h²"
      },
      {
        "id": "d",
        "text": "2h + 1"
      }
    ],
    "answer": "b",
    "explanation": "A perfect binary tree of height h has 2^0 + 2^1 + ... + 2^h = 2^(h+1) - 1 nodes. This is achieved when all levels are completely filled.",
    "needsReview": true
  },
  {
    "id": "w4-l2-q1",
    "world": "w4",
    "level": 2,
    "topic": "Tree Traversal",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "In Inorder traversal, the order of visiting nodes is:",
    "options": [
      {
        "id": "a",
        "text": "Root → Left → Right"
      },
      {
        "id": "b",
        "text": "Left → Root → Right"
      },
      {
        "id": "c",
        "text": "Left → Right → Root"
      },
      {
        "id": "d",
        "text": "Right → Root → Left"
      }
    ],
    "answer": "b",
    "explanation": "Inorder: Left subtree → Root → Right subtree. For a BST, inorder traversal gives elements in sorted (ascending) order.",
    "needsReview": true
  },
  {
    "id": "w4-l2-q2",
    "world": "w4",
    "level": 2,
    "topic": "Tree Traversal",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What traversal visits the root first, then recursively visits left and right subtrees?",
    "options": [
      {
        "id": "a",
        "text": "Inorder"
      },
      {
        "id": "b",
        "text": "Postorder"
      },
      {
        "id": "c",
        "text": "Preorder"
      },
      {
        "id": "d",
        "text": "Level order"
      }
    ],
    "answer": "c",
    "explanation": "Preorder: Root → Left → Right. Used to create a copy of the tree, or to get the prefix expression of an expression tree.",
    "needsReview": true
  },
  {
    "id": "w4-l2-q3",
    "world": "w4",
    "level": 2,
    "topic": "Tree Traversal",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Level order traversal of a binary tree uses which data structure?",
    "options": [
      {
        "id": "a",
        "text": "Stack"
      },
      {
        "id": "b",
        "text": "Priority Queue"
      },
      {
        "id": "c",
        "text": "Queue"
      },
      {
        "id": "d",
        "text": "Array"
      }
    ],
    "answer": "c",
    "explanation": "Level order (BFS): enqueue root, then repeatedly dequeue a node, process it, and enqueue its children. Queue ensures left-to-right, top-to-bottom order.",
    "needsReview": true
  },
  {
    "id": "w4-l3-q1",
    "world": "w4",
    "level": 3,
    "topic": "BST",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In a Binary Search Tree (BST), for any node n:",
    "options": [
      {
        "id": "a",
        "text": "All left subtree values > n, all right subtree values < n"
      },
      {
        "id": "b",
        "text": "All left subtree values < n, all right subtree values > n"
      },
      {
        "id": "c",
        "text": "Left = right values"
      },
      {
        "id": "d",
        "text": "Values are stored randomly"
      }
    ],
    "answer": "b",
    "explanation": "BST property: left subtree contains only values LESS than the node; right subtree contains only values GREATER. This enables O(log n) average search.",
    "needsReview": true
  },
  {
    "id": "w4-l3-q2",
    "world": "w4",
    "level": 3,
    "topic": "BST",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the worst-case time complexity for search in a BST?",
    "options": [
      {
        "id": "a",
        "text": "O(1)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(n log n)"
      }
    ],
    "answer": "c",
    "explanation": "A skewed BST (degenerate tree) behaves like a linked list. Searching requires traversing all n nodes → O(n). Balanced BSTs (AVL, Red-Black) avoid this.",
    "needsReview": true
  },
  {
    "id": "w4-l3-q3",
    "world": "w4",
    "level": 3,
    "topic": "BST",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Inorder traversal of a BST gives elements in:",
    "options": [
      {
        "id": "a",
        "text": "Random order"
      },
      {
        "id": "b",
        "text": "Descending order"
      },
      {
        "id": "c",
        "text": "Ascending sorted order"
      },
      {
        "id": "d",
        "text": "Level order"
      }
    ],
    "answer": "c",
    "explanation": "Inorder (Left-Root-Right) on a BST always visits nodes in ascending order. This property is used to sort elements using a BST.",
    "needsReview": true
  },
  {
    "id": "w4-l4-q1",
    "world": "w4",
    "level": 4,
    "topic": "AVL Tree",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "An AVL tree is a BST that maintains:",
    "options": [
      {
        "id": "a",
        "text": "All nodes have exactly 2 children"
      },
      {
        "id": "b",
        "text": "Balance factor of every node is -1, 0, or 1"
      },
      {
        "id": "c",
        "text": "All leaves at the same level"
      },
      {
        "id": "d",
        "text": "No duplicate values"
      }
    ],
    "answer": "b",
    "explanation": "AVL trees maintain the balance factor (height of left subtree - height of right subtree) as -1, 0, or +1 for every node, ensuring O(log n) operations.",
    "needsReview": true
  },
  {
    "id": "w4-l4-q2",
    "world": "w4",
    "level": 4,
    "topic": "AVL Tree",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What rotation is performed when a node is inserted in the left subtree of the left child (LL case) in AVL?",
    "options": [
      {
        "id": "a",
        "text": "Left rotation"
      },
      {
        "id": "b",
        "text": "Right rotation"
      },
      {
        "id": "c",
        "text": "Left-Right rotation"
      },
      {
        "id": "d",
        "text": "Right-Left rotation"
      }
    ],
    "answer": "b",
    "explanation": "LL case: the tree is left-heavy at the left child. A single RIGHT rotation on the unbalanced node restores balance.",
    "needsReview": true
  },
  {
    "id": "w4-l4-q3",
    "world": "w4",
    "level": 4,
    "topic": "Expression Tree",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "An expression tree for (A + B) * C has which node at the root?",
    "options": [
      {
        "id": "a",
        "text": "A"
      },
      {
        "id": "b",
        "text": "B"
      },
      {
        "id": "c",
        "text": "+"
      },
      {
        "id": "d",
        "text": "*"
      }
    ],
    "answer": "d",
    "explanation": "Expression trees place operators at internal nodes and operands at leaves. The root holds the operation evaluated LAST — multiplication, because (A + B) is evaluated first inside the parentheses.",
    "needsReview": true
  },
  {
    "id": "w4-l5-q1",
    "world": "w4",
    "level": 5,
    "topic": "Tree Types",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "A complete binary tree has all levels filled except possibly the last, which is filled from:",
    "options": [
      {
        "id": "a",
        "text": "Right to left"
      },
      {
        "id": "b",
        "text": "Left to right"
      },
      {
        "id": "c",
        "text": "Center outward"
      },
      {
        "id": "d",
        "text": "Any order"
      }
    ],
    "answer": "b",
    "explanation": "Complete binary tree: all levels fully filled except the last, which is filled left to right. Heaps are implemented as complete binary trees.",
    "needsReview": true
  },
  {
    "id": "w4-l5-q2",
    "world": "w4",
    "level": 5,
    "topic": "Heap",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What is the parent index of the node at index i in a binary heap (1-indexed)?",
    "options": [
      {
        "id": "a",
        "text": "i/2"
      },
      {
        "id": "b",
        "text": "i-1"
      },
      {
        "id": "c",
        "text": "2i"
      },
      {
        "id": "d",
        "text": "i+1"
      }
    ],
    "answer": "a",
    "explanation": "In 1-indexed heap: parent = ⌊i/2⌋, left child = 2i, right child = 2i+1. In 0-indexed: parent = ⌊(i-1)/2⌋.",
    "needsReview": true
  },
  {
    "id": "w4-l5-q3",
    "world": "w4",
    "level": 5,
    "topic": "Heap",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "In a max-heap, which element is always at the root?",
    "options": [
      {
        "id": "a",
        "text": "The minimum element"
      },
      {
        "id": "b",
        "text": "The median element"
      },
      {
        "id": "c",
        "text": "The maximum element"
      },
      {
        "id": "d",
        "text": "A random element"
      }
    ],
    "answer": "c",
    "explanation": "Max-heap property: every parent ≥ its children. Therefore, the largest element is always at the root (index 1 in 1-indexed).",
    "needsReview": true
  },
  {
    "id": "w5-l1-q1",
    "world": "w5",
    "level": 1,
    "topic": "Graph · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "A graph G = (V, E) consists of:",
    "options": [
      {
        "id": "a",
        "text": "Only isolated vertices"
      },
      {
        "id": "b",
        "text": "Only directed edges"
      },
      {
        "id": "c",
        "text": "Vertices V and edges E"
      },
      {
        "id": "d",
        "text": "A single root and leaves"
      }
    ],
    "answer": "c",
    "explanation": "A graph is formally defined as G = (V, E) where V is the set of vertices (nodes) and E is the set of edges (connections between vertices).",
    "needsReview": true
  },
  {
    "id": "w5-l1-q2",
    "world": "w5",
    "level": 1,
    "topic": "Graph · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "An undirected graph with n vertices can have at most how many edges?",
    "options": [
      {
        "id": "a",
        "text": "n"
      },
      {
        "id": "b",
        "text": "n²"
      },
      {
        "id": "c",
        "text": "n(n-1)/2"
      },
      {
        "id": "d",
        "text": "2^n"
      }
    ],
    "answer": "c",
    "explanation": "In an undirected graph, each pair of vertices can have at most one edge. Choosing 2 from n vertices = C(n,2) = n(n-1)/2.",
    "needsReview": true
  },
  {
    "id": "w5-l1-q3",
    "world": "w5",
    "level": 1,
    "topic": "Graph · Representation",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In an adjacency matrix representation of a graph with n vertices, the space complexity is:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(n + E)"
      },
      {
        "id": "c",
        "text": "O(n²)"
      },
      {
        "id": "d",
        "text": "O(E log n)"
      }
    ],
    "answer": "c",
    "explanation": "Adjacency matrix is an n×n array. Every possible edge (n²) needs a cell, regardless of how many edges exist. Efficient only for dense graphs.",
    "needsReview": true
  },
  {
    "id": "w5-l2-q1",
    "world": "w5",
    "level": 2,
    "topic": "BFS",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Breadth First Search (BFS) uses which data structure?",
    "options": [
      {
        "id": "a",
        "text": "Stack"
      },
      {
        "id": "b",
        "text": "Queue"
      },
      {
        "id": "c",
        "text": "Priority Queue"
      },
      {
        "id": "d",
        "text": "Linked List"
      }
    ],
    "answer": "b",
    "explanation": "BFS explores all neighbors at the current depth before going deeper. A queue (FIFO) ensures level-by-level exploration.",
    "needsReview": true
  },
  {
    "id": "w5-l2-q2",
    "world": "w5",
    "level": 2,
    "topic": "BFS",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "The time complexity of BFS on a graph represented using adjacency list is:",
    "options": [
      {
        "id": "a",
        "text": "O(V²)"
      },
      {
        "id": "b",
        "text": "O(V + E)"
      },
      {
        "id": "c",
        "text": "O(V × E)"
      },
      {
        "id": "d",
        "text": "O(log V)"
      }
    ],
    "answer": "b",
    "explanation": "BFS visits each vertex once (O(V)) and explores each edge once (O(E)). With adjacency list, total = O(V + E).",
    "needsReview": true
  },
  {
    "id": "w5-l2-q3",
    "world": "w5",
    "level": 2,
    "topic": "BFS · Applications",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "BFS can be used to find the _____ path between two nodes in an unweighted graph.",
    "options": [
      {
        "id": "a",
        "text": "Longest"
      },
      {
        "id": "b",
        "text": "Shortest"
      },
      {
        "id": "c",
        "text": "Heaviest"
      },
      {
        "id": "d",
        "text": "Random"
      }
    ],
    "answer": "b",
    "explanation": "Since BFS explores level by level, the first time it reaches a destination node, it has found the shortest path (fewest edges) in an unweighted graph.",
    "needsReview": true
  },
  {
    "id": "w5-l3-q1",
    "world": "w5",
    "level": 3,
    "topic": "DFS",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Depth First Search (DFS) uses which data structure (explicit or implicit)?",
    "options": [
      {
        "id": "a",
        "text": "FIFO Queue"
      },
      {
        "id": "b",
        "text": "Call Stack"
      },
      {
        "id": "c",
        "text": "Binary Heap"
      },
      {
        "id": "d",
        "text": "Hash Table"
      }
    ],
    "answer": "b",
    "explanation": "DFS can be implemented explicitly with a stack, or implicitly through recursion (which uses the call stack). It explores as deep as possible before backtracking.",
    "needsReview": true
  },
  {
    "id": "w5-l3-q2",
    "world": "w5",
    "level": 3,
    "topic": "DFS · Applications",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which algorithm is used to detect cycles in a directed graph?",
    "options": [
      {
        "id": "a",
        "text": "Prim's MST algorithm"
      },
      {
        "id": "b",
        "text": "DFS with 3-color marking"
      },
      {
        "id": "c",
        "text": "Kruskal's algorithm"
      },
      {
        "id": "d",
        "text": "Dijkstra's algorithm"
      }
    ],
    "answer": "b",
    "explanation": "During DFS, if we reach a GRAY (currently being processed) vertex, there's a back edge → cycle. White=unvisited, Gray=in-progress, Black=done.",
    "needsReview": true
  },
  {
    "id": "w5-l3-q3",
    "world": "w5",
    "level": 3,
    "topic": "Topological Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Topological sort is applicable only to:",
    "options": [
      {
        "id": "a",
        "text": "Undirected graphs"
      },
      {
        "id": "b",
        "text": "Cyclic directed graphs"
      },
      {
        "id": "c",
        "text": "Directed Acyclic Graphs (DAG)"
      },
      {
        "id": "d",
        "text": "Weighted graphs"
      }
    ],
    "answer": "c",
    "explanation": "Topological sort gives a linear ordering of vertices such that every directed edge goes from earlier to later. This is only possible in a DAG (no cycles).",
    "needsReview": true
  },
  {
    "id": "w5-l4-q1",
    "world": "w5",
    "level": 4,
    "topic": "Shortest Path",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Dijkstra's algorithm finds:",
    "options": [
      {
        "id": "a",
        "text": "Maximum spanning tree"
      },
      {
        "id": "b",
        "text": "Single-source shortest paths"
      },
      {
        "id": "c",
        "text": "All directed graph cycles"
      },
      {
        "id": "d",
        "text": "Valid topological order"
      }
    ],
    "answer": "b",
    "explanation": "Dijkstra's finds the shortest (minimum weight) path from a single source to all other vertices. It requires non-negative edge weights.",
    "needsReview": true
  },
  {
    "id": "w5-l4-q2",
    "world": "w5",
    "level": 4,
    "topic": "MST · Kruskal",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Kruskal's algorithm builds a minimum spanning tree by:",
    "options": [
      {
        "id": "a",
        "text": "Adding the cheapest edge incident to the current tree"
      },
      {
        "id": "b",
        "text": "Sorting all edges and adding them if they don't form a cycle"
      },
      {
        "id": "c",
        "text": "BFS from the minimum vertex"
      },
      {
        "id": "d",
        "text": "DFS with weight tracking"
      }
    ],
    "answer": "b",
    "explanation": "Kruskal's: Sort all edges by weight. Add the next cheapest edge to the MST if it doesn't create a cycle. Use Union-Find to detect cycles efficiently.",
    "needsReview": true
  },
  {
    "id": "w5-l4-q3",
    "world": "w5",
    "level": 4,
    "topic": "MST · Prim",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "What data structure does Prim's algorithm use for efficient implementation?",
    "options": [
      {
        "id": "a",
        "text": "Stack"
      },
      {
        "id": "b",
        "text": "Queue"
      },
      {
        "id": "c",
        "text": "Min-heap (priority queue)"
      },
      {
        "id": "d",
        "text": "Adjacency matrix"
      }
    ],
    "answer": "c",
    "explanation": "Prim's repeatedly picks the minimum weight edge connecting the MST to a non-MST vertex. A min-heap extracts this minimum efficiently in O(log V).",
    "needsReview": true
  },
  {
    "id": "w5-l5-q1",
    "world": "w5",
    "level": 5,
    "topic": "Graph Properties",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "A graph is said to be connected if:",
    "options": [
      {
        "id": "a",
        "text": "It has no cycles"
      },
      {
        "id": "b",
        "text": "There is a path between every pair of vertices"
      },
      {
        "id": "c",
        "text": "All vertices have equal degree"
      },
      {
        "id": "d",
        "text": "It has n-1 edges"
      }
    ],
    "answer": "b",
    "explanation": "A connected graph has a path between any two vertices. A disconnected graph has isolated vertices or components with no edges between them.",
    "needsReview": true
  },
  {
    "id": "w5-l5-q2",
    "world": "w5",
    "level": 5,
    "topic": "Floyd-Warshall",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Warshall's algorithm finds:",
    "options": [
      {
        "id": "a",
        "text": "Shortest paths between all pairs of vertices"
      },
      {
        "id": "b",
        "text": "Transitive closure of a graph"
      },
      {
        "id": "c",
        "text": "Minimum spanning tree"
      },
      {
        "id": "d",
        "text": "Topological ordering"
      }
    ],
    "answer": "b",
    "explanation": "Warshall's algorithm computes the transitive closure: matrix entry A[i][j] = 1 if there is ANY path from i to j (regardless of length).",
    "needsReview": true
  },
  {
    "id": "w5-l5-q3",
    "world": "w5",
    "level": 5,
    "topic": "Graph · Trees",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The number of edges in a tree with n vertices is:",
    "options": [
      {
        "id": "a",
        "text": "n"
      },
      {
        "id": "b",
        "text": "n-1"
      },
      {
        "id": "c",
        "text": "n+1"
      },
      {
        "id": "d",
        "text": "n/2"
      }
    ],
    "answer": "b",
    "explanation": "A tree is a connected, acyclic graph. It always has exactly n-1 edges. Adding one edge creates a cycle; removing one disconnects it.",
    "needsReview": true
  },
  {
    "id": "w6-l1-q1",
    "world": "w6",
    "level": 1,
    "topic": "Bubble Sort",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "What is the best-case time complexity of bubble sort?",
    "options": [
      {
        "id": "a",
        "text": "O(n²)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(1)"
      }
    ],
    "answer": "c",
    "explanation": "With optimization (stop if no swap in a pass), bubble sort on an already-sorted array does 1 pass with 0 swaps → O(n). Worst and average are O(n²).",
    "needsReview": true
  },
  {
    "id": "w6-l1-q2",
    "world": "w6",
    "level": 1,
    "topic": "Sorting · Stability",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Which sorting algorithm is stable?",
    "options": [
      {
        "id": "a",
        "text": "Heap sort"
      },
      {
        "id": "b",
        "text": "Quick sort"
      },
      {
        "id": "c",
        "text": "Merge sort"
      },
      {
        "id": "d",
        "text": "Selection sort"
      }
    ],
    "answer": "c",
    "explanation": "Merge sort is stable — equal elements maintain their original relative order. Heap sort and quick sort are NOT stable in their standard forms.",
    "needsReview": true
  },
  {
    "id": "w6-l1-q3",
    "world": "w6",
    "level": 1,
    "topic": "Insertion Sort",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Insertion sort is most efficient when:",
    "options": [
      {
        "id": "a",
        "text": "The array is random"
      },
      {
        "id": "b",
        "text": "The array is sorted in reverse"
      },
      {
        "id": "c",
        "text": "The array is nearly sorted (few inversions)"
      },
      {
        "id": "d",
        "text": "The array is very large"
      }
    ],
    "answer": "c",
    "explanation": "Insertion sort's inner loop runs very few iterations when the array is nearly sorted. It's O(n) for already-sorted input and great for small/nearly-sorted arrays.",
    "needsReview": true
  },
  {
    "id": "w6-l2-q1",
    "world": "w6",
    "level": 2,
    "topic": "Quick Sort",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the average time complexity of Quick Sort?",
    "options": [
      {
        "id": "a",
        "text": "O(n²)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(log n)"
      }
    ],
    "answer": "b",
    "explanation": "With a good pivot (splitting roughly in half), quick sort has O(n log n) average case. Worst case is O(n²) when pivot is always the min/max.",
    "needsReview": true
  },
  {
    "id": "w6-l2-q2",
    "world": "w6",
    "level": 2,
    "topic": "Quick Sort",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "The worst case for Quick Sort occurs when:",
    "options": [
      {
        "id": "a",
        "text": "The array is randomly shuffled"
      },
      {
        "id": "b",
        "text": "The pivot is always the median"
      },
      {
        "id": "c",
        "text": "The array is already sorted (and pivot is first/last)"
      },
      {
        "id": "d",
        "text": "All elements are equal"
      }
    ],
    "answer": "c",
    "explanation": "When the pivot is the smallest or largest element (e.g., already-sorted array with first/last pivot), partitioning creates one subarray of size n-1 → O(n²).",
    "needsReview": true
  },
  {
    "id": "w6-l2-q3",
    "world": "w6",
    "level": 2,
    "topic": "Merge Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Merge sort's space complexity is:",
    "options": [
      {
        "id": "a",
        "text": "O(1)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(n log n)"
      }
    ],
    "answer": "c",
    "explanation": "Merge sort requires O(n) extra space for the temporary array used during the merge step. This is its main disadvantage vs. quicksort.",
    "needsReview": true
  },
  {
    "id": "w6-l3-q1",
    "world": "w6",
    "level": 3,
    "topic": "Heap Sort",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Heap sort builds a max-heap first, then repeatedly:",
    "options": [
      {
        "id": "a",
        "text": "Pops the root and re-heapifies"
      },
      {
        "id": "b",
        "text": "Adds elements to the heap"
      },
      {
        "id": "c",
        "text": "Sorts the heap array directly"
      },
      {
        "id": "d",
        "text": "Finds the minimum"
      }
    ],
    "answer": "a",
    "explanation": "Heap sort: 1) Build max-heap O(n). 2) Swap root (max) with last element, reduce heap size, heapify root. Repeat n-1 times. Total: O(n log n).",
    "needsReview": true
  },
  {
    "id": "w6-l3-q2",
    "world": "w6",
    "level": 3,
    "topic": "Selection Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Selection sort's time complexity is always:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n²)"
      },
      {
        "id": "d",
        "text": "O(log n)"
      }
    ],
    "answer": "c",
    "explanation": "Selection sort always scans for the minimum in the remaining unsorted portion. Even if sorted, it still does n(n-1)/2 comparisons → O(n²) always.",
    "needsReview": true
  },
  {
    "id": "w6-l3-q3",
    "world": "w6",
    "level": 3,
    "topic": "External Sorting",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which sorting algorithm is most suitable for sorting a large external file (data doesn't fit in RAM)?",
    "options": [
      {
        "id": "a",
        "text": "Randomized quick sort"
      },
      {
        "id": "b",
        "text": "Optimized bubble sort"
      },
      {
        "id": "c",
        "text": "External merge sort"
      },
      {
        "id": "d",
        "text": "Binary insertion sort"
      }
    ],
    "answer": "c",
    "explanation": "External merge sort reads blocks of data from disk, sorts them in memory, and merges sorted runs. Its sequential access pattern is ideal for disk I/O.",
    "needsReview": true
  },
  {
    "id": "w6-l4-q1",
    "world": "w6",
    "level": 4,
    "topic": "Sorting · Complexity",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which algorithm has the best worst-case time complexity for comparison-based sorting?",
    "options": [
      {
        "id": "a",
        "text": "Quick sort O(n²)"
      },
      {
        "id": "b",
        "text": "Merge sort O(n log n)"
      },
      {
        "id": "c",
        "text": "Bubble sort O(n²)"
      },
      {
        "id": "d",
        "text": "Insertion sort O(n²)"
      }
    ],
    "answer": "b",
    "explanation": "The theoretical lower bound for comparison-based sorting is Ω(n log n). Merge sort and heap sort achieve this in the WORST case, unlike quicksort.",
    "needsReview": true
  },
  {
    "id": "w6-l4-q2",
    "world": "w6",
    "level": 4,
    "topic": "Counting Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Counting sort is NOT a comparison-based sort. Its time complexity is:",
    "options": [
      {
        "id": "a",
        "text": "O(n² log n)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n + k)"
      },
      {
        "id": "d",
        "text": "O(k log n)"
      }
    ],
    "answer": "c",
    "explanation": "Counting sort counts occurrences of each value (O(n + k)), then reconstructs the sorted array. Extremely fast when k is small, but wastes space if k is large.",
    "needsReview": true
  },
  {
    "id": "w6-l4-q3",
    "world": "w6",
    "level": 4,
    "topic": "Sorting · Theory",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The lower bound for comparison-based sorting algorithms is:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "Ω(n log n)"
      },
      {
        "id": "c",
        "text": "O(n²)"
      },
      {
        "id": "d",
        "text": "Ω(n²)"
      }
    ],
    "answer": "b",
    "explanation": "Any comparison-based sorting algorithm requires at least Ω(n log n) comparisons in the worst case. This is a mathematical lower bound proven by decision tree analysis.",
    "needsReview": true
  },
  {
    "id": "w6-l5-q1",
    "world": "w6",
    "level": 5,
    "topic": "Shell Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Shell sort is an extension of which sorting algorithm?",
    "options": [
      {
        "id": "a",
        "text": "Bubble sort"
      },
      {
        "id": "b",
        "text": "Merge sort"
      },
      {
        "id": "c",
        "text": "Insertion sort"
      },
      {
        "id": "d",
        "text": "Selection sort"
      }
    ],
    "answer": "c",
    "explanation": "Shell sort improves insertion sort by first sorting elements far apart (using a 'gap'), reducing the number of swaps needed when the gap shrinks to 1.",
    "needsReview": true
  },
  {
    "id": "w6-l5-q2",
    "world": "w6",
    "level": 5,
    "topic": "Radix Sort",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Radix sort sorts numbers by processing:",
    "options": [
      {
        "id": "a",
        "text": "All digits simultaneously"
      },
      {
        "id": "b",
        "text": "Digit by digit (LSD or MSD)"
      },
      {
        "id": "c",
        "text": "Only the most significant bit"
      },
      {
        "id": "d",
        "text": "Full integer comparisons"
      }
    ],
    "answer": "b",
    "explanation": "Radix sort processes digit by digit — LSD (Least Significant Digit first, using counting sort as stable subroutine) or MSD. Time: O(d × (n + b)) where d=digits, b=base.",
    "needsReview": true
  },
  {
    "id": "w6-l5-q3",
    "world": "w6",
    "level": 5,
    "topic": "Sorting · Space",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which sorting algorithm has the best space efficiency (in-place, O(1) extra space)?",
    "options": [
      {
        "id": "a",
        "text": "Merge sort"
      },
      {
        "id": "b",
        "text": "Counting sort"
      },
      {
        "id": "c",
        "text": "Heap sort"
      },
      {
        "id": "d",
        "text": "Radix sort"
      }
    ],
    "answer": "c",
    "explanation": "Heap sort sorts in-place using O(1) extra space (excluding the call stack). Merge sort needs O(n), counting sort needs O(k), radix sort needs O(n+k).",
    "needsReview": true
  },
  {
    "id": "w7-l1-q1",
    "world": "w7",
    "level": 1,
    "topic": "Hashing · Basics",
    "syllabus": [],
    "difficulty": "easy",
    "type": "mcq",
    "prompt": "The purpose of a hash function is to:",
    "options": [
      {
        "id": "a",
        "text": "Sort keys in order"
      },
      {
        "id": "b",
        "text": "Encrypt stored data"
      },
      {
        "id": "c",
        "text": "Map keys to indices"
      },
      {
        "id": "d",
        "text": "Compress large files"
      }
    ],
    "answer": "c",
    "explanation": "A hash function maps a key (string, number, object) to an integer index in a fixed-size array (hash table). Goal: fast O(1) average access.",
    "needsReview": true
  },
  {
    "id": "w7-l1-q2",
    "world": "w7",
    "level": 1,
    "topic": "Hashing · Collisions",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "A collision in hashing occurs when:",
    "options": [
      {
        "id": "a",
        "text": "The hash table has no free slots"
      },
      {
        "id": "b",
        "text": "Two keys map to the same index"
      },
      {
        "id": "c",
        "text": "The search key is not present"
      },
      {
        "id": "d",
        "text": "The hash function is too slow"
      }
    ],
    "answer": "b",
    "explanation": "Collision: two different keys h(k1) = h(k2). Inevitable for large key spaces (birthday paradox). Collision resolution is essential.",
    "needsReview": true
  },
  {
    "id": "w7-l1-q3",
    "world": "w7",
    "level": 1,
    "topic": "Hash Functions",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "The division method hash function h(k) = k mod m works best when m is:",
    "options": [
      {
        "id": "a",
        "text": "An exact power of 2"
      },
      {
        "id": "b",
        "text": "An even composite number"
      },
      {
        "id": "c",
        "text": "A well-chosen prime"
      },
      {
        "id": "d",
        "text": "A multiple of ten"
      }
    ],
    "answer": "c",
    "explanation": "A prime m that's not close to 2^p or 10^p ensures better distribution. Powers of 2 only look at the lower bits of k, leading to poor distribution.",
    "needsReview": true
  },
  {
    "id": "w7-l2-q1",
    "world": "w7",
    "level": 2,
    "topic": "Open Addressing",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In open addressing (linear probing), when a collision occurs, the next slot checked is:",
    "options": [
      {
        "id": "a",
        "text": "A random slot"
      },
      {
        "id": "b",
        "text": "The next sequential slot"
      },
      {
        "id": "c",
        "text": "A slot in a separate chain"
      },
      {
        "id": "d",
        "text": "The first empty slot from position 0"
      }
    ],
    "answer": "b",
    "explanation": "Linear probing: h(k, i) = (h'(k) + i) mod m. On collision at index j, try j+1, j+2, ... (wrapping around). Simple but causes primary clustering.",
    "needsReview": true
  },
  {
    "id": "w7-l2-q2",
    "world": "w7",
    "level": 2,
    "topic": "Chaining",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "In chaining, each slot of the hash table contains:",
    "options": [
      {
        "id": "a",
        "text": "A single stored key"
      },
      {
        "id": "b",
        "text": "A linked list of keys"
      },
      {
        "id": "c",
        "text": "A balanced AVL tree"
      },
      {
        "id": "d",
        "text": "A nested hash table"
      }
    ],
    "answer": "b",
    "explanation": "Chaining (separate chaining): each hash table slot holds a linked list. All keys with the same hash are chained together. Easy to implement, handles high load factors.",
    "needsReview": true
  },
  {
    "id": "w7-l2-q3",
    "world": "w7",
    "level": 2,
    "topic": "Load Factor",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The load factor α of a hash table with m slots and n keys is:",
    "options": [
      {
        "id": "a",
        "text": "m/n"
      },
      {
        "id": "b",
        "text": "n/m"
      },
      {
        "id": "c",
        "text": "n×m"
      },
      {
        "id": "d",
        "text": "log(n/m)"
      }
    ],
    "answer": "b",
    "explanation": "Load factor α = n/m (keys/slots). For good performance, α should be kept ≤ 0.7 for open addressing, or any value for chaining (performance degrades linearly).",
    "needsReview": true
  },
  {
    "id": "w7-l3-q1",
    "world": "w7",
    "level": 3,
    "topic": "Double Hashing",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Double hashing uses a secondary hash function to:",
    "options": [
      {
        "id": "a",
        "text": "Verify the stored key"
      },
      {
        "id": "b",
        "text": "Compute the probe step size"
      },
      {
        "id": "c",
        "text": "Sort colliding table keys"
      },
      {
        "id": "d",
        "text": "Resize the hash table"
      }
    ],
    "answer": "b",
    "explanation": "Double hashing: h(k,i) = (h₁(k) + i×h₂(k)) mod m. The step size h₂(k) varies per key, reducing clustering compared to linear/quadratic probing.",
    "needsReview": true
  },
  {
    "id": "w7-l3-q2",
    "world": "w7",
    "level": 3,
    "topic": "Collision Resolution",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which open addressing technique avoids primary clustering?",
    "options": [
      {
        "id": "a",
        "text": "Linear probing"
      },
      {
        "id": "b",
        "text": "Quadratic probing & double hashing"
      },
      {
        "id": "c",
        "text": "Fixed-step linear probing"
      },
      {
        "id": "d",
        "text": "None of these techniques"
      }
    ],
    "answer": "b",
    "explanation": "Quadratic probing (h + i²) and double hashing avoid primary clustering (long consecutive filled runs). Quadratic still has secondary clustering.",
    "needsReview": true
  },
  {
    "id": "w7-l3-q3",
    "world": "w7",
    "level": 3,
    "topic": "Hashing · Complexity",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The average time complexity of search in a hash table with chaining (load factor α) is:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(log n)"
      },
      {
        "id": "c",
        "text": "O(1 + α)"
      },
      {
        "id": "d",
        "text": "O(α²)"
      }
    ],
    "answer": "c",
    "explanation": "With chaining, successful search: O(1 + α/2). Unsuccessful: O(1 + α). For constant α (e.g., ≤ 0.7), this is O(1) average.",
    "needsReview": true
  },
  {
    "id": "w7-l4-q1",
    "world": "w7",
    "level": 4,
    "topic": "Perfect Hashing",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "A perfect hash function maps each key to:",
    "options": [
      {
        "id": "a",
        "text": "The same index"
      },
      {
        "id": "b",
        "text": "A unique index with no collisions"
      },
      {
        "id": "c",
        "text": "An index based on key length"
      },
      {
        "id": "d",
        "text": "A random index"
      }
    ],
    "answer": "b",
    "explanation": "A perfect hash function is a 1-to-1 mapping with zero collisions. Only possible when the set of keys is known in advance (static). e.g., compiler keyword tables.",
    "needsReview": true
  },
  {
    "id": "w7-l4-q2",
    "world": "w7",
    "level": 4,
    "topic": "Rehashing",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "When a hash table needs to be resized (rehashing), what happens to existing elements?",
    "options": [
      {
        "id": "a",
        "text": "They are deleted"
      },
      {
        "id": "b",
        "text": "They are copied as-is to new positions"
      },
      {
        "id": "c",
        "text": "They are re-hashed and inserted into the new table"
      },
      {
        "id": "d",
        "text": "The old table is kept"
      }
    ],
    "answer": "c",
    "explanation": "Rehashing: create a new (typically 2×) larger table, then recompute the hash for EVERY existing key and insert into the new table. O(n) operation.",
    "needsReview": true
  },
  {
    "id": "w7-l4-q3",
    "world": "w7",
    "level": 4,
    "topic": "Hashing · Applications",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which application is a classic use case for hashing?",
    "options": [
      {
        "id": "a",
        "text": "Sorting a large array"
      },
      {
        "id": "b",
        "text": "Symbol tables in compilers"
      },
      {
        "id": "c",
        "text": "Shortest path finding"
      },
      {
        "id": "d",
        "text": "Tree balancing"
      }
    ],
    "answer": "b",
    "explanation": "Compiler symbol tables store variable names, functions, keywords. Hash tables give O(1) average lookup — crucial for fast compilation.",
    "needsReview": true
  },
  {
    "id": "w7-l5-q1",
    "world": "w7",
    "level": 5,
    "topic": "Hashing · Crypto",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "SHA-256 is a:",
    "options": [
      {
        "id": "a",
        "text": "Sorting algorithm"
      },
      {
        "id": "b",
        "text": "Cryptographic hash function"
      },
      {
        "id": "c",
        "text": "Graph algorithm"
      },
      {
        "id": "d",
        "text": "Compression algorithm"
      }
    ],
    "answer": "b",
    "explanation": "SHA-256 is a cryptographic hash function that produces a fixed 256-bit hash. Used in digital signatures, blockchains, and password storage. NOT for hash tables.",
    "needsReview": true
  },
  {
    "id": "w7-l5-q2",
    "world": "w7",
    "level": 5,
    "topic": "Hashing · Deletion",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "In a hash table with open addressing, once a slot is deleted, it is marked as:",
    "options": [
      {
        "id": "a",
        "text": "Empty (same as never-filled)"
      },
      {
        "id": "b",
        "text": "'Deleted' (tombstone) to not break probe chains"
      },
      {
        "id": "c",
        "text": "Filled with -1"
      },
      {
        "id": "d",
        "text": "The previous value is restored"
      }
    ],
    "answer": "b",
    "explanation": "Deletion in open addressing requires a 'tombstone' marker. Simply emptying the slot would break probe chains and cause subsequent searches to fail early.",
    "needsReview": true
  },
  {
    "id": "w7-l5-q3",
    "world": "w7",
    "level": 5,
    "topic": "Hash Functions",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Which property MUST a good hash function have?",
    "options": [
      {
        "id": "a",
        "text": "Must be reversible"
      },
      {
        "id": "b",
        "text": "Must be slow to compute"
      },
      {
        "id": "c",
        "text": "Must distribute keys uniformly"
      },
      {
        "id": "d",
        "text": "Must change with each call"
      }
    ],
    "answer": "c",
    "explanation": "A good hash function must be: deterministic, fast to compute, and distribute keys UNIFORMLY across all slots to minimize collisions.",
    "needsReview": true
  },
  {
    "id": "w8-l1-q1",
    "world": "w8",
    "level": 1,
    "topic": "Complexity",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "What is the time complexity O(n log n) category called?",
    "options": [
      {
        "id": "a",
        "text": "Constant"
      },
      {
        "id": "b",
        "text": "Linearithmic"
      },
      {
        "id": "c",
        "text": "Polynomial"
      },
      {
        "id": "d",
        "text": "Exponential"
      }
    ],
    "answer": "b",
    "explanation": "O(n log n) is called linearithmic complexity. Merge sort, heap sort, and many divide-and-conquer algorithms run in this time. Faster than O(n²), slower than O(n).",
    "needsReview": true
  },
  {
    "id": "w8-l1-q2",
    "world": "w8",
    "level": 1,
    "topic": "Recurrence · Master Theorem",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "The recurrence T(n) = 2T(n/2) + n solves to:",
    "options": [
      {
        "id": "a",
        "text": "O(n)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n²)"
      },
      {
        "id": "d",
        "text": "O(log n)"
      }
    ],
    "answer": "b",
    "explanation": "By Master Theorem (Case 2): a=2, b=2, f(n)=n=n^(log₂2)=n^1. Since f(n)=Θ(n^log_b(a)), T(n)=Θ(n log n). This is the recurrence for merge sort.",
    "needsReview": true
  },
  {
    "id": "w8-l1-q3",
    "world": "w8",
    "level": 1,
    "topic": "Complexity Classes",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "NP-complete problems are:",
    "options": [
      {
        "id": "a",
        "text": "Solvable in polynomial time"
      },
      {
        "id": "b",
        "text": "Impossible to solve at all"
      },
      {
        "id": "c",
        "text": "Poly-time verifiable, no poly-time solver known"
      },
      {
        "id": "d",
        "text": "Always solvable in O(n log n)"
      }
    ],
    "answer": "c",
    "explanation": "NP-complete: in NP (solutions verifiable in poly time) AND NP-hard. No known poly-time algorithm exists. P vs NP is the biggest open problem in CS.",
    "needsReview": true
  },
  {
    "id": "w8-l2-q1",
    "world": "w8",
    "level": 2,
    "topic": "Dynamic Programming",
    "syllabus": [],
    "difficulty": "medium",
    "type": "mcq",
    "prompt": "Dynamic programming is based on which principle?",
    "options": [
      {
        "id": "a",
        "text": "Divide and conquer without overlap"
      },
      {
        "id": "b",
        "text": "Optimal substructure and overlapping subproblems"
      },
      {
        "id": "c",
        "text": "Greedy choice property"
      },
      {
        "id": "d",
        "text": "Backtracking"
      }
    ],
    "answer": "b",
    "explanation": "DP requires: 1) Optimal substructure (optimal solution contains optimal sub-solutions) and 2) Overlapping subproblems (same subproblems solved repeatedly → memoize).",
    "needsReview": true
  },
  {
    "id": "w8-l2-q2",
    "world": "w8",
    "level": 2,
    "topic": "DP · Knapsack",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The 0/1 Knapsack problem with n items and capacity W has time complexity:",
    "options": [
      {
        "id": "a",
        "text": "O(n log n)"
      },
      {
        "id": "b",
        "text": "O(2^n)"
      },
      {
        "id": "c",
        "text": "O(nW)"
      },
      {
        "id": "d",
        "text": "O(W log n)"
      }
    ],
    "answer": "c",
    "explanation": "DP solution builds a 2D table of size n×W. Each cell is O(1). Total: O(nW). This is pseudo-polynomial (depends on the VALUE of W, not its bit-length).",
    "needsReview": true
  },
  {
    "id": "w8-l2-q3",
    "world": "w8",
    "level": 2,
    "topic": "DP · Fibonacci",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Fibonacci using DP (memoization) reduces time complexity from exponential O(2^n) to:",
    "options": [
      {
        "id": "a",
        "text": "O(n²)"
      },
      {
        "id": "b",
        "text": "O(n log n)"
      },
      {
        "id": "c",
        "text": "O(n)"
      },
      {
        "id": "d",
        "text": "O(log n)"
      }
    ],
    "answer": "c",
    "explanation": "Memoization stores computed Fibonacci values. Each of the n values is computed exactly once → O(n) time, O(n) space. Bottom-up DP also achieves O(1) space.",
    "needsReview": true
  },
  {
    "id": "w8-l3-q1",
    "world": "w8",
    "level": 3,
    "topic": "Greedy Algorithms",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Greedy algorithms work by:",
    "options": [
      {
        "id": "a",
        "text": "Exploring all possible solutions"
      },
      {
        "id": "b",
        "text": "Making the locally optimal choice at each step"
      },
      {
        "id": "c",
        "text": "Dividing the problem in half each time"
      },
      {
        "id": "d",
        "text": "Storing solutions to subproblems"
      }
    ],
    "answer": "b",
    "explanation": "Greedy: at each step, make the choice that looks best RIGHT NOW. Works for problems with the greedy choice property. Faster than DP but not always correct.",
    "needsReview": true
  },
  {
    "id": "w8-l3-q2",
    "world": "w8",
    "level": 3,
    "topic": "Greedy · Activity Selection",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Activity Selection Problem is solved optimally using:",
    "options": [
      {
        "id": "a",
        "text": "Dynamic Programming"
      },
      {
        "id": "b",
        "text": "Backtracking"
      },
      {
        "id": "c",
        "text": "Greedy (sort by finish time)"
      },
      {
        "id": "d",
        "text": "BFS"
      }
    ],
    "answer": "c",
    "explanation": "Sort activities by finish time. Always pick the next activity that starts after the current one ends. This greedy choice is provably optimal.",
    "needsReview": true
  },
  {
    "id": "w8-l3-q3",
    "world": "w8",
    "level": 3,
    "topic": "Greedy · Huffman",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Huffman coding produces:",
    "options": [
      {
        "id": "a",
        "text": "Fixed-length codes for all symbols"
      },
      {
        "id": "b",
        "text": "Optimal prefix-free variable codes"
      },
      {
        "id": "c",
        "text": "Randomized variable-length codes"
      },
      {
        "id": "d",
        "text": "Alphabetical order binary codes"
      }
    ],
    "answer": "b",
    "explanation": "Huffman assigns shorter bit patterns to more frequent characters. It's a greedy algorithm (always merge the two lowest-frequency nodes) producing optimal lossless codes.",
    "needsReview": true
  },
  {
    "id": "w8-l4-q1",
    "world": "w8",
    "level": 4,
    "topic": "Backtracking",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Backtracking is used when:",
    "options": [
      {
        "id": "a",
        "text": "A greedy choice is always optimal"
      },
      {
        "id": "b",
        "text": "We explore choices and prune invalid paths"
      },
      {
        "id": "c",
        "text": "The problem has no optimal substructure"
      },
      {
        "id": "d",
        "text": "Dynamic programming gives wrong results"
      }
    ],
    "answer": "b",
    "explanation": "Backtracking: build a solution incrementally, abandon ('backtrack') when a constraint is violated. Used for N-Queens, Sudoku, graph coloring. Exhaustive but pruned.",
    "needsReview": true
  },
  {
    "id": "w8-l4-q2",
    "world": "w8",
    "level": 4,
    "topic": "Backtracking · N-Queens",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "N-Queens problem asks:",
    "options": [
      {
        "id": "a",
        "text": "Find the minimum number of queens to cover all cells"
      },
      {
        "id": "b",
        "text": "Place N queens on N×N board so no two attack each other"
      },
      {
        "id": "c",
        "text": "Sort N queens by their row number"
      },
      {
        "id": "d",
        "text": "Find the queen in an N×N maze"
      }
    ],
    "answer": "b",
    "explanation": "N-Queens: place N queens on an N×N chessboard such that no two queens share the same row, column, or diagonal. Classic backtracking problem.",
    "needsReview": true
  },
  {
    "id": "w8-l5-q1",
    "world": "w8",
    "level": 5,
    "topic": "Amortized Analysis",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "Amortized analysis is used to:",
    "options": [
      {
        "id": "a",
        "text": "Find the best-case runtime of an algorithm"
      },
      {
        "id": "b",
        "text": "Find average cost per operation over a sequence"
      },
      {
        "id": "c",
        "text": "Prove an algorithm is always correct"
      },
      {
        "id": "d",
        "text": "Calculate worst-case auxiliary space"
      }
    ],
    "answer": "b",
    "explanation": "Amortized analysis averages cost over a sequence. e.g., dynamic array doubling: most appends are O(1), occasional O(n) resize. Amortized cost = O(1) per append.",
    "needsReview": true
  },
  {
    "id": "w8-l5-q2",
    "world": "w8",
    "level": 5,
    "topic": "Divide and Conquer",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The time complexity of the divide and conquer approach for finding the maximum element in an array is:",
    "options": [
      {
        "id": "a",
        "text": "O(log n)"
      },
      {
        "id": "b",
        "text": "O(n)"
      },
      {
        "id": "c",
        "text": "O(n log n)"
      },
      {
        "id": "d",
        "text": "O(1)"
      }
    ],
    "answer": "b",
    "explanation": "Divide: split array in half. Conquer: find max of each half. Combine: return larger. Recurrence T(n) = 2T(n/2) + O(1) solves to O(n) — same as linear scan.",
    "needsReview": true
  },
  {
    "id": "w8-l5-q3",
    "world": "w8",
    "level": 5,
    "topic": "Master Theorem",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "The Master Theorem applies to recurrences of the form:",
    "options": [
      {
        "id": "a",
        "text": "T(n) = T(n-1) + O(1)"
      },
      {
        "id": "b",
        "text": "T(n) = aT(n/b) + f(n)"
      },
      {
        "id": "c",
        "text": "T(n) = T(n-k) + f(n)"
      },
      {
        "id": "d",
        "text": "T(n) = T(n/2) + T(n/3) + n"
      }
    ],
    "answer": "b",
    "explanation": "Master Theorem handles divide-and-conquer recurrences: T(n) = aT(n/b) + f(n), where a ≥ 1 subproblems of size n/b each with overhead f(n).",
    "needsReview": true
  },
  {
    "id": "w8-l5-q4",
    "world": "w8",
    "level": 5,
    "topic": "Complexity Theory",
    "syllabus": [],
    "difficulty": "hard",
    "type": "mcq",
    "prompt": "P ⊆ NP means:",
    "options": [
      {
        "id": "a",
        "text": "Every problem in P is also in NP"
      },
      {
        "id": "b",
        "text": "Every problem in NP is also in P"
      },
      {
        "id": "c",
        "text": "P and NP are the same class"
      },
      {
        "id": "d",
        "text": "P is harder than NP"
      }
    ],
    "answer": "a",
    "explanation": "If a problem can be SOLVED in polynomial time (P), it can certainly be VERIFIED in polynomial time (NP). Therefore P ⊆ NP. Whether P = NP is unsolved.",
    "needsReview": true
  }
];
