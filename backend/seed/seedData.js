const sampleNotes = [
  {
    title: 'Database Normalization & Normal Forms',
    subject: 'DBMS',
    content: `Database Normalization is the systematic process of organizing data in a relational database to minimize data redundancy and eliminate undesirable insertion, update, and deletion anomalies.
First Normal Form (1NF) requires all table attributes to hold atomic values and each record to be unique.
Second Normal Form (2NF) builds upon 1NF by ensuring all non-key attributes are fully functionally dependent on the primary key, eliminating partial dependencies.
Third Normal Form (3NF) requires 2NF and eliminates transitive dependencies, meaning non-prime attributes must not depend on other non-prime attributes.
Boyce-Codd Normal Form (BCNF) is a stricter version of 3NF where for every non-trivial functional dependency X -> Y, X must be a super key.`,
    tags: ['DBMS', 'Normalization', 'SQL', '1NF', '3NF', 'BCNF'],
    isPinned: true,
    isAiSummarized: true,
    summary: 'Database Normalization eliminates redundancy and anomalies by organizing relational tables through progressive normal forms (1NF atomic values, 2NF no partial dependencies, 3NF no transitive dependencies, and BCNF super key requirement).',
    keyPoints: [
      '1NF enforces atomic values and unique records.',
      '2NF eliminates partial dependency on composite keys.',
      '3NF removes transitive functional dependencies.',
      'BCNF ensures all determinant attributes are super keys.',
    ],
    importantTerms: ['Normalization', 'Atomic Values', 'Partial Dependency', 'Transitive Dependency', 'BCNF', 'Super Key'],
  },
  {
    title: 'Operating System Processes vs Threads',
    subject: 'Operating Systems',
    content: `A process is a program in execution containing its own address space, memory segments (code, data, heap, stack), file descriptors, and security context.
A thread is the smallest schedulable unit of execution within a process, often called a lightweight process (LWP).
Threads within the same process share code, global data, and open file handles, but each maintains its own private stack and CPU register state.
Context switching between threads is significantly faster than between separate processes because memory address mapping (page tables) does not need to be flushed.
Process communication requires Inter-Process Communication (IPC) mechanisms such as pipes, message queues, or shared memory segments.`,
    tags: ['OS', 'Process', 'Thread', 'Concurrency', 'IPC'],
    isPinned: false,
    isAiSummarized: true,
    summary: 'A process represents an isolated execution unit with dedicated memory, whereas threads are lightweight execution units that share parent memory while maintaining individual stacks and registers for fast context switching.',
    keyPoints: [
      'Processes have independent memory address spaces and isolated resources.',
      'Threads share memory, code, and files within the parent process.',
      'Thread context switching is faster due to shared page tables.',
      'IPC is required for inter-process communication.',
    ],
    importantTerms: ['Process', 'Thread', 'LWP', 'Context Switching', 'IPC', 'Heap', 'Stack'],
  },
  {
    title: 'OSI 7-Layer Reference Model & TCP/IP',
    subject: 'Computer Networks',
    content: `The OSI (Open Systems Interconnection) reference model defines network architecture into seven distinct abstraction layers:
1. Physical Layer: Transmits raw bit streams over physical media (cables, radio frequencies).
2. Data Link Layer: Handles node-to-node framing, physical MAC addressing, and error detection (CRC).
3. Network Layer: Responsible for logical packet addressing (IPv4/IPv6) and path routing.
4. Transport Layer: Provides end-to-end data transfer, flow control, and error correction (TCP/UDP).
5. Session Layer: Establishes, manages, and terminates presentation sessions.
6. Presentation Layer: Formats, encrypts, and compresses data syntax.
7. Application Layer: Provides network services directly to end-user applications (HTTP, DNS, SMTP).`,
    tags: ['Networks', 'OSI', 'TCP', 'IP', 'HTTP'],
    isPinned: true,
    isAiSummarized: true,
    summary: 'The OSI model organizes network communications into 7 layers from physical transmission to application protocols, enabling standardized, modular internetworking.',
    keyPoints: [
      'Layer 1-3 deal with physical delivery and routing (Physical, Data Link, Network).',
      'Layer 4 (Transport) provides end-to-end reliability (TCP vs UDP).',
      'Layer 7 (Application) directly interfaces with user software (HTTP, DNS).',
    ],
    importantTerms: ['OSI Model', 'Physical Layer', 'Data Link', 'Transport Layer', 'TCP/UDP', 'Application Layer'],
  },
  {
    title: 'Binary Search Tree (BST) & AVL Balance Factors',
    subject: 'Data Structures',
    content: `A Binary Search Tree is a hierarchical node structure where for any node N, all values in its left subtree are strictly less than N.val, and all values in its right subtree are strictly greater.
In-order traversal (Left, Root, Right) of a BST outputs elements in sorted ascending order.
The average time complexity for Search, Insertion, and Deletion in a BST is O(log n).
However, an unbalanced or skewed BST degrades to O(n) worst-case time complexity, resembling a linear linked list.
AVL Trees solve this issue by maintaining self-balancing properties through Tree Rotations (LL, RR, LR, RL) whenever the Balance Factor (Height of Left Subtree - Height of Right Subtree) exceeds the range [-1, 0, +1].`,
    tags: ['Data Structures', 'BST', 'AVL Tree', 'Algorithms', 'Trees'],
    isPinned: false,
    isAiSummarized: true,
    summary: 'A Binary Search Tree provides O(log n) average lookups using ordered subtrees; AVL trees enforce height balance via rotations to prevent worst-case O(n) degradation.',
    keyPoints: [
      'Left subtree < Root < Right subtree property.',
      'In-order traversal gives sorted order.',
      'Skewed BSTs degrade to O(n) complexity.',
      'AVL trees balance heights using tree rotations.',
    ],
    importantTerms: ['Binary Search Tree', 'AVL Tree', 'Balance Factor', 'Rotations', 'In-Order Traversal'],
  },
];

const sampleTasks = [
  {
    title: 'Complete DBMS Normalization Practice Sheet (1NF to BCNF)',
    subject: 'DBMS',
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    priority: 'high',
    estimatedMinutes: 60,
    isCompleted: false,
  },
  {
    title: 'Review Operating Systems Deadlock Detection & Banker\'s Algorithm',
    subject: 'Operating Systems',
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    priority: 'high',
    estimatedMinutes: 45,
    isCompleted: false,
  },
  {
    title: 'Solve 15 MCQ Questions on OSI 7-Layer Model',
    subject: 'Computer Networks',
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    priority: 'medium',
    estimatedMinutes: 30,
    isCompleted: true,
    completedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    title: 'Implement AVL Tree Rotations in Python/C++',
    subject: 'Data Structures',
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    priority: 'medium',
    estimatedMinutes: 90,
    isCompleted: true,
    completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    title: 'Read RESTful API & JWT Authentication Documentation',
    subject: 'Web Development',
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    priority: 'low',
    estimatedMinutes: 40,
    isCompleted: true,
    completedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
  },
];

const sampleQuizzes = [
  {
    title: 'DBMS Fundamentals & Normalization Quiz',
    subject: 'DBMS',
    difficulty: 'medium',
    questions: [
      {
        id: 1,
        question: 'Which Normal Form eliminates partial functional dependencies on composite primary keys?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        correctAnswer: '2NF',
        explanation: '2NF requires tables to be in 1NF and ensures all non-key attributes depend on the entire primary key, eliminating partial dependencies.',
      },
      {
        id: 2,
        question: 'What type of anomaly occurs when deleting a record inadvertently removes other unrelated data?',
        options: ['Insertion Anomaly', 'Deletion Anomaly', 'Update Anomaly', 'Concurrency Anomaly'],
        correctAnswer: 'Deletion Anomaly',
        explanation: 'Deletion anomalies occur in unnormalized tables where deleting one fact causes unintentional loss of another fact.',
      },
      {
        id: 3,
        question: 'In BCNF, for every functional dependency X -> Y, what must X be?',
        options: ['A Candidate Key or Super Key', 'A Foreign Key', 'A Non-Prime Attribute', 'A Composite Attribute'],
        correctAnswer: 'A Candidate Key or Super Key',
        explanation: 'Boyce-Codd Normal Form strictly dictates that every determinant attribute (X) must be a super key.',
      },
      {
        id: 4,
        question: 'Which ACID property guarantees that all operations in a transaction complete or none do?',
        options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
        correctAnswer: 'Atomicity',
        explanation: 'Atomicity ensures all-or-nothing execution of a database transaction.',
      },
    ],
  },
  {
    title: 'Operating Systems Concurrency & Architecture',
    subject: 'Operating Systems',
    difficulty: 'medium',
    questions: [
      {
        id: 1,
        question: 'Which of the following is shared among all threads belonging to the same process?',
        options: ['Stack Memory', 'Program Counter', 'Heap Memory and Code Segment', 'CPU Register State'],
        correctAnswer: 'Heap Memory and Code Segment',
        explanation: 'Threads share the code segment, global data, and heap memory of their parent process while keeping their own registers and stack.',
      },
      {
        id: 2,
        question: 'Which condition is NOT one of the four Coffman conditions for deadlock?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
        correctAnswer: 'Preemption Allowed',
        explanation: 'The Coffman condition is "No Preemption". If preemption is allowed, deadlock is avoided.',
      },
      {
        id: 3,
        question: 'Which algorithm is commonly used for Deadlock Avoidance?',
        options: ['Round Robin', 'Banker\'s Algorithm', 'Shortest Job First', 'LRU Page Replacement'],
        correctAnswer: 'Banker\'s Algorithm',
        explanation: 'Dijkstra\'s Banker\'s Algorithm tests for safety by simulating resource allocation before granting requests.',
      },
    ],
  },
];

const sampleStudySessions = [
  { subject: 'Operating Systems', topic: 'Processes, Threads, and Deadlocks', durationMinutes: 90, quizzesAttempted: 2 },
  { subject: 'DBMS', topic: 'Database Normalization & SQL Queries', durationMinutes: 60, quizzesAttempted: 1 },
  { subject: 'Computer Networks', topic: 'OSI 7 Layers & IP Addressing', durationMinutes: 75, quizzesAttempted: 1 },
  { subject: 'Data Structures', topic: 'AVL Tree Rotations & BST Search', durationMinutes: 110, quizzesAttempted: 2 },
  { subject: 'Web Development', topic: 'Express REST APIs & React Hooks', durationMinutes: 80, quizzesAttempted: 1 },
];

module.exports = {
  sampleNotes,
  sampleTasks,
  sampleQuizzes,
  sampleStudySessions,
};
