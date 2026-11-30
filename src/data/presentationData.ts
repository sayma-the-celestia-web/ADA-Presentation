export interface PresenterInfo {
  id: number;
  name: string;
  studentId: string;
  sectionTitle: string;
  allocatedTime: string;
}

export interface SlideMeta {
  number: number;
  presenterId: number;
  title: string;
  subtitle: string;
  keyTakeaway: string;
  durationSeconds: number;
  speakerNotes: string[];
}

export const COURSE_INFO = {
  courseCode: 'CSC 302',
  courseName: 'Algorithm Design and Analysis',
  term: 'Fall Semester · Academic Presentation',
  instructor: 'Shahrin Islam, Department of Software Engineering',
  totalDuration: '10–12 Minutes (5 Presenters · 3 Slides Each)',
};

export const PRESENTERS: PresenterInfo[] = [
  {
    id: 1,
    name: 'Sayma Ferdousi Fariha',
    studentId: '252-35-103',
    sectionTitle: 'Introduction & Importance',
    allocatedTime: '2 min 10 sec',
  },
  {
    id: 2,
    name: 'Lamia Jahan Jui',
    studentId: '252-35-409',
    sectionTitle: 'Complexity Fundamentals',
    allocatedTime: '2 min 15 sec',
  },
  {
    id: 3,
    name: 'Tasmina Akter',
    studentId: '252-35-384',
    sectionTitle: 'Theoretical Foundations',
    allocatedTime: '2 min 20 sec',
  },
  {
    id: 4,
    name: 'Toriqul Islam',
    studentId: '252-35-582',
    sectionTitle: 'Searching & Quadratic Sorts',
    allocatedTime: '2 min 20 sec',
  },
  {
    id: 5,
    name: 'Golam Morshed Eashan',
    studentId: '252-35-242',
    sectionTitle: 'Divide-and-Conquer & Verdict',
    allocatedTime: '2 min 15 sec',
  },
];

export const SLIDES_META: SlideMeta[] = [
  {
    number: 1,
    presenterId: 1,
    title: 'Understanding Algorithm Complexity in Software Systems',
    subtitle: 'Title & Team Overview',
    keyTakeaway: 'Why mathematical efficiency shapes real software responsiveness.',
    durationSeconds: 35,
    speakerNotes: [
      'Welcome Shahrin Islam and classmates. Today our five-member team explores how algorithm complexity governs real-world software performance.',
      'Across 15 slides, we move from intuition and core definitions to asymptotic bounds, classic searching and sorting, and production software architecture.',
    ],
  },
  {
    number: 2,
    presenterId: 1,
    title: 'A Software Problem',
    subtitle: 'Why Fast Apps Stay Fast Under Load',
    keyTakeaway: 'Same hardware, different algorithms: growth rate decides user experience.',
    durationSeconds: 45,
    speakerNotes: [
      'Consider two apps running on identical servers. At 100 users, both feel instant.',
      'At 10,000 users, an unindexed quadratic workflow stalls into timeouts while a logarithmic workflow stays under 20 milliseconds.',
      'Use the user-scale selector on screen to compare how request latency diverges as data grows.',
    ],
  },
  {
    number: 3,
    presenterId: 1,
    title: 'Why Algorithm Complexity Matters',
    subtitle: 'Four Pillars of Engineering Impact',
    keyTakeaway: 'Complexity determines speed, memory footprint, scalability, and system reliability.',
    durationSeconds: 50,
    speakerNotes: [
      'Algorithm complexity directly governs four pillars: execution speed, memory usage, system scalability, and overall user-facing software performance.',
      'Throwing faster CPUs at an inefficient algorithm only delays bottlenecks; algorithmic efficiency compounds at scale.',
    ],
  },
  {
    number: 4,
    presenterId: 2,
    title: 'What Is Algorithm Complexity?',
    subtitle: 'Measuring Resource Cost as Input Size n Grows',
    keyTakeaway: 'Complexity expresses operations and memory as functions of input size n.',
    durationSeconds: 45,
    speakerNotes: [
      'Hardware clocks vary across machines, so computer scientists measure efficiency by counting elementary steps and memory cells relative to input size n.',
      'Adjust n on the diagram to see how time cost T(n) and space cost S(n) characterize an algorithm independently of CPU speed.',
    ],
  },
  {
    number: 5,
    presenterId: 2,
    title: 'Time Complexity vs Space Complexity',
    subtitle: 'Balancing CPU Operations and Memory Allocation',
    keyTakeaway: 'Time measures growth in steps; space measures growth in working memory.',
    durationSeconds: 45,
    speakerNotes: [
      'Time complexity tracks execution steps as input grows; space complexity tracks extra memory beyond the input itself.',
      'Engineers frequently trade space for time—for example, using an O(n) hash table to turn repeated O(n) searches into O(1) lookups.',
    ],
  },
  {
    number: 6,
    presenterId: 2,
    title: 'How Input Size Changes Performance',
    subtitle: 'Visualizing Linear vs Quadratic Growth',
    keyTakeaway: 'Doubling input size doubles linear work, but quadruples quadratic work.',
    durationSeconds: 45,
    speakerNotes: [
      'Suppose we check a classroom roster for duplicate student IDs.',
      'Comparing every pair requires nested checks—n squared comparisons. Dragging n from 6 to 30 visually shows how quickly nested grids explode compared to a single pass.',
    ],
  },
  {
    number: 7,
    presenterId: 3,
    title: 'Understanding Asymptotic Notations',
    subtitle: 'Upper (O), Lower (Ω), and Tight (Θ) Bounds',
    keyTakeaway: 'Big O, Omega, and Theta describe growth bounds—not best/worst input cases.',
    durationSeconds: 50,
    speakerNotes: [
      'Big O gives an asymptotic upper bound: f(n) grows no faster than c·g(n) past threshold n0.',
      'Big Omega gives an asymptotic lower bound, and Big Theta bounds growth tightly from both sides.',
      'Crucially, Big O is a mathematical upper bound on a function—it can describe best, average, or worst-case runtime.',
    ],
  },
  {
    number: 8,
    presenterId: 3,
    title: 'Common Time Complexity Classes',
    subtitle: 'From Constant Lookup to Exponential Explosion',
    keyTakeaway: 'Understanding each class guides everyday architecture decisions.',
    durationSeconds: 45,
    speakerNotes: [
      'Here are the six foundational complexity classes side by side at n = 1,000 items.',
      'Constant O(1) takes 1 step, logarithmic O(log n) takes ~10 steps, linearithmic O(n log n) takes ~10,000, while quadratic sorts like Insertion and Selection Sort reach one million.',
    ],
  },
  {
    number: 9,
    presenterId: 3,
    title: 'Understanding Big O Through Graphs',
    subtitle: 'Comparing Asymptotic Growth Curves',
    keyTakeaway: 'Growth curves reveal the gap between scalable and intractable algorithms.',
    durationSeconds: 45,
    speakerNotes: [
      'This coordinate plot places the six complexity classes on a shared axis.',
      'Notice how O(log n) and O(n) stay controlled while O(n²) climbs steeply and O(2ⁿ) shoots vertically off the chart even at modest n.',
    ],
  },
  {
    number: 10,
    presenterId: 4,
    title: 'Searching for Data',
    subtitle: 'Linear Search O(n) vs Binary Search O(log n)',
    keyTakeaway: 'Binary Search halves the search space per step—but requires sorted data.',
    durationSeconds: 50,
    speakerNotes: [
      'Linear Search checks items sequentially in O(n) time and works on unsorted lists.',
      'Binary Search inspects the middle element and discards half the dataset every step in O(log n) time, provided the dataset is already sorted.',
      'Step through the live array on screen to compare comparison counts directly.',
    ],
  },
  {
    number: 11,
    presenterId: 4,
    title: 'Insertion Sort: Live Simulation & Applications',
    subtitle: 'Adaptive Sorting & Real-World Uses',
    keyTakeaway: 'Builds a sorted prefix incrementally; achieves O(n) on nearly sorted data.',
    durationSeconds: 45,
    speakerNotes: [
      'Insertion Sort picks each key and shifts larger elements right until it fits in the sorted prefix.',
      'Switch the simulator preset to Nearly Sorted to show why Timsort and Introsort use Insertion Sort for small or mostly ordered runs.',
    ],
  },
  {
    number: 12,
    presenterId: 4,
    title: 'Selection Sort: Live Simulation & Applications',
    subtitle: 'Minimum Scan & Write-Minimal Uses',
    keyTakeaway: 'Always scans O(n²) comparisons, but performs at most n − 1 swaps.',
    durationSeconds: 45,
    speakerNotes: [
      'Selection Sort scans the unsorted tail to find the minimum element and swaps it into the next slot.',
      'Because it writes to memory at most n − 1 times, it suits flash or EEPROM hardware where memory writes are costly.',
    ],
  },
  {
    number: 13,
    presenterId: 5,
    title: 'Merge Sort: Live Simulation & Applications',
    subtitle: 'Divide-and-Conquer & Guaranteed O(n log n)',
    keyTakeaway: 'Guarantees O(n log n) time and stability using O(n) auxiliary space.',
    durationSeconds: 45,
    speakerNotes: [
      'Merge Sort recursively divides the array in half and merges sorted halves back together.',
      'Its guaranteed O(n log n) worst-case bound and stability make it essential for database external sorting and Timsort.',
    ],
  },
  {
    number: 14,
    presenterId: 5,
    title: 'Quick Sort: Live Simulation & Applications',
    subtitle: 'Pivot Partitioning & In-Memory Speed',
    keyTakeaway: 'Fastest general-purpose in-memory sort on average (O(n log n)), O(n²) worst case.',
    durationSeconds: 45,
    speakerNotes: [
      'Quick Sort chooses a pivot and partitions smaller values left and larger values right in-place.',
      'High cache locality makes it dominant in C/C++ standard libraries, though randomized pivots are needed to avoid O(n²) worst-case splits.',
    ],
  },
  {
    number: 15,
    presenterId: 5,
    title: 'Insertion, Selection, Merge, Quick: Which Is Better?',
    subtitle: 'Efficiency Verdict & Big O Quiz',
    keyTakeaway: 'Merge and Quick Sort lead at scale; Insertion wins small/nearly-sorted lists.',
    durationSeconds: 45,
    speakerNotes: [
      'No single algorithm wins every scenario: Quick Sort leads general in-memory arrays, Merge Sort guarantees O(n log n) and stability, Insertion Sort excels on small or nearly sorted data, and Selection Sort minimizes swaps.',
      'Use the interactive scenario selector or switch to the Big O Quiz tab for an audience check.',
    ],
  },
];
