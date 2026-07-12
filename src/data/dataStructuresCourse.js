export const dataStructuresCourse = {
  id: 'data_structures',
  title: 'Data Structures and Algorithms',
  subtitle: 'ICS 2105 — Data Structures and Algorithms',
  icon: '📊',
  color: '#16a34a',
  bgColor: '#F0FDF4',
  description: 'Fundamental data structures and algorithms including arrays, linked lists, stacks, queues, trees, graphs, sorting, and searching algorithms.',
  chapters: [
    {
      id: 'data_structures_chapter',
      title: 'Data Structures and Algorithms',
      lessons: [
    {
      id: 'ds_1',
      title: 'Introduction to Data Structures',
      content: `Data structures organize and store data efficiently. Choosing the right data structure is critical for algorithm performance.

Fundamental data structures:
• Arrays - Contiguous memory, O(1) access
• Linked Lists - Dynamic size, O(n) access
• Stacks - LIFO, push/pop O(1)
• Queues - FIFO, enqueue/dequeue O(1)
• Trees - Hierarchical data
• Graphs - Network relationships
• Hash Tables - Key-value storage, O(1) average

Time complexity is measured using Big O notation.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Introduction to Data Structures"?',
              options: [
                'Understanding the core concepts of Introduction to Data Structures',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Introduction to Data Structures?',
              options: [
                'Arrays - Contiguous memory, O(1) access',
                'Introduction to Data Structures is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Introduction to Data Structures?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Introduction to Data Structures, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Introduction to Data Structures?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Introduction to Data Structures is accurate?',
              options: [
                'Linked Lists - Dynamic size, O(n) access',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Introduction to Data Structures relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Introduction to Data Structures?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Introduction to Data Structures, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Introduction to Data Structures, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'Which data structure follows LIFO (Last In, First Out)?',
          options: ['Queue', 'Stack', 'Linked List', 'Array'],
          correct: 1,
        },
        {
          question: 'What is the average time complexity for access in a hash table?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'Which data structure uses contiguous memory for storage?',
          options: ['Linked List', 'Array', 'Tree', 'Graph'],
          correct: 1,
        },
        {
          question: 'Which data structure follows FIFO (First In, First Out)?',
          options: ['Stack', 'Queue', 'Binary Tree', 'Hash Table'],
          correct: 1,
        },
        {
          question: 'What notation is used to measure algorithm time complexity?',
          options: ['Alpha notation', 'Theta notation', 'Big O notation', 'Sigma notation'],
          correct: 2,
        },
      ],
},
    {
      id: 'ds_2',
      title: 'Sorting and Searching Algorithms',
      content: `Sorting and searching are fundamental algorithmic operations with many practical applications.

Sorting algorithms:
• Bubble Sort - O(n²), simple but inefficient
• Selection Sort - O(n²)
• Insertion Sort - O(n²), good for small datasets
• Merge Sort - O(n log n), divide and conquer
• Quick Sort - O(n log n) average, O(n²) worst

Searching algorithms:
• Linear Search - O(n)
• Binary Search - O(log n), requires sorted data

Algorithm choice depends on data size, structure, and requirements.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Sorting and Searching Algorithms"?',
              options: [
                'Understanding the core concepts of Sorting and Searching Algorithms',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Sorting and Searching Algorithms?',
              options: [
                'Bubble Sort - O(n²), simple but inefficient',
                'Sorting and Searching Algorithms is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Sorting and Searching Algorithms?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Sorting and Searching Algorithms, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Sorting and Searching Algorithms?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Sorting and Searching Algorithms is accurate?',
              options: [
                'Selection Sort - O(n²)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Sorting and Searching Algorithms relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Sorting and Searching Algorithms?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Sorting and Searching Algorithms, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Sorting and Searching Algorithms, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],



quiz: [
        {
          question: 'What is the time complexity of Merge Sort?',
          options: ['O(n²)', 'O(n log n)', 'O(log n)', 'O(n)'],
          correct: 1,
        },
        {
          question: 'Which searching algorithm requires the data to be sorted?',
          options: ['Linear Search', 'Binary Search', 'Depth-First Search', 'Breadth-First Search'],
          correct: 1,
        },
        {
          question: 'Which sorting algorithm uses a divide and conquer approach?',
          options: ['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Insertion Sort'],
          correct: 2,
        },
        {
          question: 'What is the worst-case time complexity of Quick Sort?',
          options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
          correct: 2,
        },
        {
          question: 'Which sorting algorithm is best suited for small datasets?',
          options: ['Merge Sort', 'Quick Sort', 'Insertion Sort', 'Heap Sort'],
          correct: 2,
        },
      ],
    },
    {
      id: 'ds_3',
      title: 'Arrays and Strings',
      content: `Arrays are the most basic data structures, storing elements in contiguous memory locations.

Array operations:
• Access by index - O(1)
• Search - O(n) unsorted, O(log n) sorted
• Insertion/Deletion - O(n) worst case
• Traversal - O(n)

Two-dimensional arrays store data in rows and columns, useful for matrices and grids.

Strings are sequences of characters, often implemented as character arrays:
• String concatenation - O(n + m)
• Substring extraction - O(m)
• Character search - O(n)
• String comparison - O(n) worst case

Common string problems include palindrome checking, anagram detection, and pattern matching using algorithms like KMP (Knuth-Morris-Pratt).`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Arrays and Strings"?',
              options: [
                'Understanding the core concepts of Arrays and Strings',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Arrays and Strings?',
              options: [
                'Access by index - O(1)',
                'Arrays and Strings is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Arrays and Strings?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Arrays and Strings, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Arrays and Strings?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Arrays and Strings is accurate?',
              options: [
                'Search - O(n) unsorted, O(log n) sorted',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Arrays and Strings relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Arrays and Strings?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Arrays and Strings, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Arrays and Strings, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'What is the time complexity to access an element in an array by index?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'What is the worst-case time complexity for inserting an element in the middle of an array?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'What is the KMP algorithm used for?',
          options: ['Sorting arrays', 'Pattern matching in strings', 'Graph traversal', 'Hash table lookup'],
          correct: 1,
        },
        {
          question: 'In a two-dimensional array, how is an element at row i and column j accessed?',
          options: ['arr(i,j)', 'arr[i][j]', 'arr(i*j)', 'arr.get(i,j)'],
          correct: 1,
        },
        {
          question: 'What is the time complexity of comparing two strings of length n?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
          correct: 2,
        },
      ],
    },
    {
      id: 'ds_4',
      title: 'Linked Lists',
      content: `A linked list is a linear data structure where elements are stored in nodes. Each node contains data and a reference (pointer) to the next node.

Types of linked lists:
• Singly Linked List - Each node points to the next
• Doubly Linked List - Each node points to next and previous
• Circular Linked List - Last node points back to first

Linked list operations:
• Insertion at head - O(1)
• Insertion at tail - O(n) for singly, O(1) with tail pointer
• Deletion - O(n) search, O(1) deletion
• Search - O(n)
• Access by index - O(n)

Advantages over arrays:
• Dynamic size, no pre-allocation needed
• Efficient insertion/deletion at any position
• No wasted memory from unused allocated space

Disadvantages:
• Extra memory for pointers
• No random access
• Cache unfriendly due to non-contiguous memory`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Linked Lists"?',
              options: [
                'Understanding the core concepts of Linked Lists',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Linked Lists?',
              options: [
                'Singly Linked List - Each node points to the next',
                'Linked Lists is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Linked Lists?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Linked Lists, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Linked Lists?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Linked Lists is accurate?',
              options: [
                'Doubly Linked List - Each node points to next and previous',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Linked Lists relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Linked Lists?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Linked Lists, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Linked Lists, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'What does each node in a linked list contain?',
          options: ['Only data', 'Data and an index', 'Data and a pointer to the next node', 'Data and pointers to both neighbors'],
          correct: 2,
        },
        {
          question: 'What is the time complexity to access the kth element in a singly linked list?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correct: 2,
        },
        {
          question: 'Which type of linked list allows traversal in both directions?',
          options: ['Singly Linked List', 'Circular Linked List', 'Doubly Linked List', 'None of the above'],
          correct: 2,
        },
        {
          question: 'What is the time complexity of inserting at the head of a singly linked list?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'What is a key disadvantage of linked lists compared to arrays?',
          options: ['Fixed size', 'No random access', 'Wastes memory', 'Cannot store strings'],
          correct: 1,
        },
      ],
    },
    {
      id: 'ds_5',
      title: 'Stacks and Queues',
      content: `Stacks and queues are abstract data types with specific access patterns.

Stack (LIFO - Last In, First Out):
• push - Add element to top: O(1)
• pop - Remove element from top: O(1)
• peek/top - View top element: O(1)
• isEmpty - Check if empty: O(1)
• Applications: function call stack, undo operations, expression evaluation, backtracking

Queue (FIFO - First In, First Out):
• enqueue - Add element to rear: O(1)
• dequeue - Remove element from front: O(1)
• front - View front element: O(1)
• isEmpty - Check if empty: O(1)
• Applications: BFS traversal, task scheduling, print queue, buffer management

Variations:
• Deque (Double-ended queue) - Insert/remove from both ends
• Priority Queue - Elements served by priority, implemented with heaps
• Circular Queue - Reuses empty slots in the array

Stack can be implemented using arrays or linked lists. Queue implementations use arrays (with circular approach) or linked lists.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Stacks and Queues"?',
              options: [
                'Understanding the core concepts of Stacks and Queues',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Stacks and Queues?',
              options: [
                'push - Add element to top: O(1)',
                'Stacks and Queues is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Stacks and Queues?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Stacks and Queues, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Stacks and Queues?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Stacks and Queues is accurate?',
              options: [
                'pop - Remove element from top: O(1)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Stacks and Queues relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Stacks and Queues?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Stacks and Queues, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Stacks and Queues, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'Which data structure uses LIFO?',
          options: ['Queue', 'Stack', 'Binary Tree', 'Hash Table'],
          correct: 1,
        },
        {
          question: 'What operation adds an element to a queue?',
          options: ['Push', 'Pop', 'Enqueue', 'Peek'],
          correct: 2,
        },
        {
          question: 'What is a priority queue typically implemented using?',
          options: ['Array', 'Linked List', 'Heap', 'Stack'],
          correct: 2,
        },
        {
          question: 'Which traversal algorithm uses a queue?',
          options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'In-order Traversal', 'Post-order Traversal'],
          correct: 1,
        },
        {
          question: 'What is a deque?',
          options: ['A sorted queue', 'A double-ended queue', 'A priority queue', 'A circular queue'],
          correct: 1,
        },
      ],
    },
    {
      id: 'ds_6',
      title: 'Trees and Binary Search Trees',
      content: `Trees are hierarchical data structures with a root node and child nodes connected by edges.

Binary Tree - Each node has at most two children (left and right).

Types of binary trees:
• Full Binary Tree - Every node has 0 or 2 children
• Complete Binary Tree - All levels filled except possibly the last
• Perfect Binary Tree - All internal nodes have two children
• Balanced Binary Tree - Height difference between subtrees ≤ 1

Binary Search Tree (BST):
• Left child < Parent < Right child
• Search - O(log n) average, O(n) worst
• Insert - O(log n) average, O(n) worst
• Delete - O(log n) average, O(n) worst

Tree traversals:
• In-order (Left, Root, Right) - Gives sorted order for BST
• Pre-order (Root, Left, Right) - Used to copy tree
• Post-order (Left, Right, Root) - Used to delete tree
• Level-order (BFS) - Uses queue

Self-balancing trees maintain O(log n) operations:
• AVL Trees - Strict balance with rotation
• Red-Black Trees - Approximate balance with color properties
• B-Trees - Multi-way trees for databases`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Trees and Binary Search Trees"?',
              options: [
                'Understanding the core concepts of Trees and Binary Search Trees',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Trees and Binary Search Trees?',
              options: [
                'Full Binary Tree - Every node has 0 or 2 children',
                'Trees and Binary Search Trees is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Trees and Binary Search Trees?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Trees and Binary Search Trees, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Trees and Binary Search Trees?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Trees and Binary Search Trees is accurate?',
              options: [
                'Complete Binary Tree - All levels filled except possibly the last',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Trees and Binary Search Trees relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Trees and Binary Search Trees?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Trees and Binary Search Trees, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Trees and Binary Search Trees, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'In a Binary Search Tree, how are nodes ordered?',
          options: ['Randomly', 'Left < Parent < Right', 'Left > Parent > Right', 'Left < Right < Parent'],
          correct: 1,
        },
        {
          question: 'Which tree traversal visits nodes in sorted order for a BST?',
          options: ['Pre-order', 'Post-order', 'In-order', 'Level-order'],
          correct: 2,
        },
        {
          question: 'What is the worst-case time complexity for search in an unbalanced BST?',
          options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          correct: 2,
        },
        {
          question: 'What is an AVL tree?',
          options: ['A tree with no children', 'A self-balancing binary search tree', 'A tree with only one child per node', 'A tree used only for sorting'],
          correct: 1,
        },
        {
          question: 'Which traversal algorithm is used for level-order traversal?',
          options: ['DFS with a stack', 'BFS with a queue', 'Pre-order recursion', 'Post-order recursion'],
          correct: 1,
        },
      ],
    },
    {
      id: 'ds_7',
      title: 'Graphs and Graph Algorithms',
      content: `A graph is a collection of vertices (nodes) connected by edges (connections).

Graph types:
• Directed (Digraph) - Edges have direction
• Undirected - Edges are bidirectional
• Weighted - Edges have associated costs
• Unweighted - All edges are equal

Representations:
• Adjacency Matrix - O(V²) space, O(1) edge lookup
• Adjacency List - O(V + E) space, O(degree) edge lookup

Key graph algorithms:
• BFS (Breadth-First Search) - Level by level, uses queue: O(V + E)
• DFS (Depth-First Search) - Deep before backtracking, uses stack/recursion: O(V + E)
• Dijkstra's - Shortest path, weighted graphs: O((V + E) log V)
• Bellman-Ford - Shortest path with negative weights: O(V × E)
• Kruskal's - Minimum spanning tree: O(E log E)
• Prim's - Minimum spanning tree: O(E log V)

Applications: social networks, maps, network routing, dependency resolution, recommendation systems.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Graphs and Graph Algorithms"?',
              options: [
                'Understanding the core concepts of Graphs and Graph Algorithms',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Graphs and Graph Algorithms?',
              options: [
                'Directed (Digraph) - Edges have direction',
                'Graphs and Graph Algorithms is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Graphs and Graph Algorithms?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Graphs and Graph Algorithms, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Graphs and Graph Algorithms?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Graphs and Graph Algorithms is accurate?',
              options: [
                'Undirected - Edges are bidirectional',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Graphs and Graph Algorithms relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Graphs and Graph Algorithms?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Graphs and Graph Algorithms, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Graphs and Graph Algorithms, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
        {
          question: 'What data structure does BFS use for traversal?',
          options: ['Stack', 'Queue', 'Heap', 'Tree'],
          correct: 1,
        },
        {
          question: 'Which algorithm finds the shortest path in a weighted graph with negative weights?',
          options: ["Dijkstra's Algorithm", 'Bellman-Ford Algorithm', "Prim's Algorithm", "Kruskal's Algorithm"],
          correct: 1,
        },
        {
          question: 'What is the space complexity of an adjacency matrix?',
          options: ['O(V + E)', 'O(E)', 'O(V²)', 'O(V log E)'],
          correct: 2,
        },
        {
          question: 'What is the time complexity of DFS?',
          options: ['O(V)', 'O(E)', 'O(V + E)', 'O(V²)'],
          correct: 2,
        },
        {
          question: 'Which algorithm finds the minimum spanning tree in O(E log E) time?',
          options: ["Dijkstra's Algorithm", 'Bellman-Ford Algorithm', "Prim's Algorithm", "Kruskal's Algorithm"],
          correct: 3,
        },
      ],
    },
    {
      id: 'ds_8',
      title: 'Hash Tables',
      content: `Hash tables store key-value pairs with average O(1) time complexity for search, insert, and delete operations.

Components:
• Hash function - Converts key to array index
• Array/bucket array - Stores the key-value pairs
• Collision handling - Manages multiple keys mapping to same index

Hash function properties:
• Deterministic - Same key always produces same hash
• Uniform distribution - Minimizes collisions
• Efficient to compute - Fast calculation

Collision resolution:
• Chaining - Each bucket contains a linked list of entries
• Open Addressing - Find another slot using probing
  - Linear probing: Check next slot sequentially
  - Quadratic probing: Check slots at increasing distances
  - Double hashing: Use second hash function for step size

Load factor = number of entries / number of buckets
• When load factor exceeds threshold (typically 0.75), table is resized
• Resizing involves rehashing all entries into a larger array: O(n)

Applications: dictionary implementation, caching, database indexing, symbol tables, sets.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Hash Tables"?',
              options: [
                'Understanding the core concepts of Hash Tables',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Hash Tables?',
              options: [
                'Hash function - Converts key to array index',
                'Hash Tables is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Hash Tables?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Hash Tables, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Hash Tables?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Hash Tables is accurate?',
              options: [
                'Array/bucket array - Stores the key-value pairs',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Hash Tables relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Hash Tables?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Hash Tables, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Hash Tables, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'What is the average time complexity for search in a hash table?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'What is chaining?',
          options: ['Sorting keys in the hash table', 'Using a linked list at each bucket to handle collisions', 'Using a second hash function', 'Resizing the hash table'],
          correct: 1,
        },
        {
          question: 'What is the load factor of a hash table?',
          options: ['Number of buckets', 'Number of entries divided by number of buckets', 'Hash function output', 'Size of the key'],
          correct: 1,
        },
        {
          question: 'When does hash table resizing typically occur?',
          options: ['When a key is deleted', 'When the load factor exceeds a threshold', 'When a collision occurs', 'After every insertion'],
          correct: 1,
        },
        {
          question: 'What is linear probing?',
          options: ['Using two hash functions', 'Checking the next sequential slot when a collision occurs', 'Storing all entries in one bucket', 'Rehashing with a prime number'],
          correct: 1,
        },
      ],
    },
    {
      id: 'ds_9',
      title: 'Dynamic Programming',
      content: `Dynamic Programming (DP) is an algorithmic technique that solves complex problems by breaking them into overlapping subproblems and storing results.

Key concepts:
• Optimal Substructure - Optimal solution contains optimal sub-solutions
• Overlapping Subproblems - Same subproblems are solved repeatedly
• Memoization - Top-down approach, store results in hash/map
• Tabulation - Bottom-up approach, fill table iteratively

Classic DP problems:
• Fibonacci - O(n) with DP vs O(2ⁿ) recursive
• Knapsack Problem - Maximize value with weight constraint
• Longest Common Subsequence - Find longest shared sequence
• Matrix Chain Multiplication - Optimal parenthesization
• Edit Distance - Minimum operations to transform strings

Steps to solve DP problems:
1. Define the state (what subproblem you're solving)
2. Write the recurrence relation
3. Determine base cases
4. Choose memoization or tabulation
5. Determine the order of computation

DP vs Greedy: DP considers all possibilities and finds the global optimum. Greedy makes locally optimal choices that may not lead to global optimum.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Dynamic Programming"?',
              options: [
                'Understanding the core concepts of Dynamic Programming',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Dynamic Programming?',
              options: [
                'Optimal Substructure - Optimal solution contains optimal sub-solutions',
                'Dynamic Programming is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Dynamic Programming?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Dynamic Programming, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Dynamic Programming?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Dynamic Programming is accurate?',
              options: [
                'Overlapping Subproblems - Same subproblems are solved repeatedly',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Dynamic Programming relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Dynamic Programming?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Dynamic Programming, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Dynamic Programming, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
        {
          question: 'What is optimal substructure in dynamic programming?',
          options: ['The problem has no solutions', 'The optimal solution contains optimal solutions to subproblems', 'The problem can be solved greedily', 'The problem has no overlapping subproblems'],
          correct: 1,
        },
        {
          question: 'What is the difference between memoization and tabulation?',
          options: ['Memoization is bottom-up, tabulation is top-down', 'Memoization is top-down, tabulation is bottom-up', 'There is no difference', 'Memoization uses arrays, tabulation uses hash maps'],
          correct: 1,
        },
        {
          question: 'What is the time complexity to compute Fibonacci numbers with dynamic programming?',
          options: ['O(2ⁿ)', 'O(n)', 'O(n²)', 'O(n log n)'],
          correct: 1,
        },
        {
          question: 'Which problem finds the minimum number of operations to transform one string into another?',
          options: ['Knapsack Problem', 'Longest Common Subsequence', 'Edit Distance', 'Matrix Chain Multiplication'],
          correct: 2,
        },
        {
          question: 'When is dynamic programming preferred over greedy algorithms?',
          options: ['When subproblems overlap and optimal substructure exists', 'When the problem has no subproblems', 'When speed is the only concern', 'When the problem is always solvable greedily'],
          correct: 0,
        },
      ],
    },
    {
      id: 'ds_10',
      title: 'Algorithm Analysis and Complexity',
      content: `Algorithm analysis evaluates the efficiency of algorithms in terms of time and space usage.

Time complexity measures how the running time grows with input size.

Big O notation (worst case):
• O(1) - Constant time
• O(log n) - Logarithmic
• O(n) - Linear
• O(n log n) - Linearithmic
• O(n²) - Quadratic
• O(n³) - Cubic
• O(2ⁿ) - Exponential

Space complexity measures memory usage:
• In-place algorithms: O(1) extra space
• Auxiliary space: Additional space beyond input

Recurrence relations:
• T(n) = T(n-1) + O(1) → O(n)
• T(n) = 2T(n/2) + O(n) → O(n log n)
• T(n) = T(n-1) + O(n) → O(n²)

Amortized analysis:
• Average cost per operation over a sequence of operations
• Example: dynamic array resizing - most operations O(1), occasional resize O(n)

NP-Complete problems:
• No known polynomial solution
• Examples: Traveling Salesman, Graph Coloring, Subset Sum
• P vs NP is a major unsolved problem in computer science`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Algorithm Analysis and Complexity"?',
              options: [
                'Understanding the core concepts of Algorithm Analysis and Complexity',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Algorithm Analysis and Complexity?',
              options: [
                'O(1) - Constant time',
                'Algorithm Analysis and Complexity is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Algorithm Analysis and Complexity?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Algorithm Analysis and Complexity, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Algorithm Analysis and Complexity?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Algorithm Analysis and Complexity is accurate?',
              options: [
                'O(log n) - Logarithmic',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Algorithm Analysis and Complexity relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Algorithm Analysis and Complexity?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Algorithm Analysis and Complexity, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Algorithm Analysis and Complexity, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Data Structures and Algorithms"?',
              options: [
                'Understanding the core concepts of Data Structures and Algorithms',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Data Structures and Algorithms?',
              options: [
                'Arrays - Contiguous memory, O(1) access',
                'Data Structures and Algorithms is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Data Structures and Algorithms?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Data Structures and Algorithms, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Data Structures and Algorithms?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Data Structures and Algorithms is accurate?',
              options: [
                'Linked Lists - Dynamic size, O(n) access',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Data Structures and Algorithms relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Data Structures and Algorithms?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Data Structures and Algorithms, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Data Structures and Algorithms, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Data Structures and Algorithms"?',
              options: [
                'Understanding the core concepts of Data Structures and Algorithms',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Data Structures and Algorithms?',
              options: [
                'Arrays - Contiguous memory, O(1) access',
                'Data Structures and Algorithms is irrelevant to itle: \'Data Structures and Algorithms',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Data Structures and Algorithms?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Data Structures and Algorithms, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Data Structures and Algorithms?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Data Structures and Algorithms is accurate?',
              options: [
                'Linked Lists - Dynamic size, O(n) access',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Data Structures and Algorithms relate to itle: \'Data Structures and Algorithms?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Data Structures and Algorithms?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Data Structures and Algorithms, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Data Structures and Algorithms, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],

quiz: [
        {
          question: 'What does O(1) time complexity represent?',
          options: ['Linear time', 'Logarithmic time', 'Constant time', 'Quadratic time'],
          correct: 2,
        },
        {
          question: 'Which of the following is O(n log n)?',
          options: ['Bubble Sort', 'Merge Sort', 'Quick Sort (worst case)', 'Selection Sort'],
          correct: 1,
        },
        {
          question: 'What is amortized analysis?',
          options: ['Analyzing best case only', 'Average cost per operation over a sequence', 'Analyzing worst case only', 'Analyzing average case'],
          correct: 1,
        },
        {
          question: 'What is the space complexity of an in-place sorting algorithm?',
          options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
          correct: 2,
        },
        {
          question: 'What does it mean for a problem to be NP-Complete?',
          options: ['It can be solved in polynomial time', 'It is unsolvable', 'No known polynomial solution exists and it is in NP', 'It can only be solved with a specific algorithm'],
          correct: 2,
        },
      ],
    },
      ],
    },
  ],
};
