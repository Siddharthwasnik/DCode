export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  credentials: string;
  initials: string;
  avatarUrl: string;
}

export interface StudentStory {
  id: string;
  slug: string;
  name: string;
  initials: string;
  avatarUrl: string;
  cohort: string;
  track: string;
  quote: string;
  before: string;
  shift: string;
  outcome: string;
  projectBuilt: string;
  duration: string;
  keyLessons: string[];
  reflection: string[];
}

export interface FreeCourse {
  id: string;
  title: string;
  duration: string;
  lessonCount: number;
  level: string;
  description: string;
  youtubeUrl: string;
  thumbnailUrl?: string;
  thumbType: 'image' | 'architecture-svg';
  chapters: {
    index: string;
    title: string;
    length: string;
  }[];
  takeaways: string[];
}

export interface AudienceItem {
  index: string;
  title: string;
  description: string;
}

export interface StudentProject {
  id: string;
  stack: string;
  title: string;
  summary: string;
  problem: string;
  architecture: string;
  tradeoffs: string[];
  outcome: string;
}

export interface CompanyContext {
  id: string;
  name: string;
  sector: string;
  roles: string;
  focus: string;
}

export interface Differentiator {
  title: string;
  typical: string;
  dcg: string;
}

export interface LearnerReview {
  id: string;
  author: string;
  context: string;
  rating: number;
  date: string;
  comment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FOUNDER: FounderProfile = {
  name: 'Aarav Mehta',
  role: 'Founder & Lead Mentor',
  bio: 'I started DCode Gurukul after watching capable developers freeze during real debugging sessions. We focus on engineering psychology, structured decomposition, and honest code critique before framework speed.',
  credentials: '10+ years building distributed systems and mentoring self-taught engineers',
  initials: 'AM',
  avatarUrl: '/images/founder_portrait_1798199661289.jpg',
};

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: 'story-01',
    slug: 'student-story-01',
    name: 'Ananya Rao',
    initials: 'AR',
    avatarUrl: '/images/student_portrait_1_1798199661435.jpg',
    cohort: 'Cohort 08',
    track: 'Systems Thinking',
    quote:
      'I stopped copying boilerplate and learned how to break an unfamiliar problem down on paper before writing the first line of code.',
    before:
      'Could finish guided full-stack tutorials smoothly, but hesitated for days whenever a task lacked step-by-step instructions or expected schema designs.',
    shift:
      'Replaced passive note-taking with timed decomposition drills, failure-mode mapping, and line-by-line mentor critique on pull requests.',
    outcome:
      'Built an end-to-end diagnostic dashboard independently and now leads API design reviews inside her product engineering team.',
    projectBuilt: 'Real-Time Request Diagnostic Tool',
    duration: '14 Weeks',
    keyLessons: [
      'Write constraints and edge cases before choosing a library.',
      'Reproduce a bug deterministically before editing code.',
      'Explain every abstraction trade-off out loud in two sentences.',
    ],
    reflection: [
      'Before joining DCG, I treated blank editors as a sign that I was not ready. Every time I got stuck, my reflex was to open another video playlist and follow someone else’s folder structure.',
      'During the first three weeks we barely touched frameworks. Instead, we mapped state transitions on paper, questioned assumptions inside problem statements, and defended our decisions during weekly code critiques.',
      'That friction felt uncomfortable at first, but it dismantled my fear of ambiguity. When production incidents happen now, I have a calm checklist for isolating what is actually broken.',
    ],
  },
  {
    id: 'story-02',
    slug: 'student-story-02',
    name: 'Rohan Kulkarni',
    initials: 'RK',
    avatarUrl: '/images/student_portrait_2_1798199661210.jpg',
    cohort: 'Cohort 07',
    track: 'Independent Building',
    quote:
      'Moving from tutorial dependency to shipping resilient services happened once I stopped fearing blunt, constructive reviews of my own code.',
    before:
      'Self-taught for two years with six unfinished side projects abandoned as soon as concurrency, caching, or state bugs appeared.',
    shift:
      'Committed to completing open-ended engineering specifications with automated test harnesses, explicit backpressure handling, and written post-mortems.',
    outcome:
      'Completed a concurrent log ingestion pipeline from scratch and transitioned into a backend reliability role without memorizing scripts.',
    projectBuilt: 'Concurrent Event Processing Pipeline',
    duration: '16 Weeks',
    keyLessons: [
      'Bound queues and timeouts early to prevent silent cascading failures.',
      'Prefer measurable bottlenecks over premature micro-optimizations.',
      'A small finished system beats five ambitious half-built clones.',
    ],
    reflection: [
      'My GitHub was full of starter apps that broke the moment real traffic or messy input arrived. Watching more advanced tutorials only made me feel busier without improving my judgment.',
      'At DCode Gurukul, nobody hands you the reference solution after five minutes. Sitting with a failing queue worker until I actually understood lock contention changed how I read documentation forever.',
      'When I finally shipped my capstone pipeline, the biggest win was not the repository itself — it was knowing why every retry policy and index existed.',
    ],
  },
  {
    id: 'story-03',
    slug: 'student-story-03',
    name: 'Vikram Nair',
    initials: 'VN',
    avatarUrl: '/images/student_portrait_3_1798199661906.jpg',
    cohort: 'Cohort 09',
    track: 'Architecture & Rigor',
    quote:
      'Under high-stakes interview or production pressure, clarity beats cleverness. DCG trained me to reason calmly out loud.',
    before:
      'Transitioning from IT operations with solid infrastructure intuition, yet struggling to structure software architecture decisions coherently.',
    shift:
      'Practiced framing system trade-offs using latency, durability, and team maintenance costs instead of buzzword-heavy diagram templates.',
    outcome:
      'Successfully moved into a systems engineering team, contributing to observability tooling and service boundary refactors within his first quarter.',
    projectBuilt: 'Distributed Service Capstone System',
    duration: '12 Weeks',
    keyLessons: [
      'Separate essential complexity from accidental framework complexity.',
      'Communicate what you are NOT building as clearly as what you are.',
      'Review code for readability six months later, not cleverness today.',
    ],
    reflection: [
      'Coming from operations, I understood servers and failures intuitively, but I felt out of place in software design discussions filled with jargon I had never practiced.',
      'The cohort exercises forced us to justify every box in an architecture diagram: what happens if this node dies, how do we recover partial writes, and what does the simplest working version look like?',
      'That grounded way of thinking carried directly into real engineering work. I no longer try to sound smart — I focus on making trade-offs visible.',
    ],
  },
];

export const FREE_COURSES: FreeCourse[] = [
  {
    id: 'course-mental-models',
    title: 'Mental Models for Engineers',
    duration: '6.5 hrs',
    lessonCount: 12,
    level: 'Foundational',
    description:
      'Learn how to decompose ambiguous problems, reduce cognitive load, and sketch state before opening your editor.',
    youtubeUrl: 'https://www.youtube.com/',
    thumbnailUrl: '/images/course_thumb_mental_1798199661269.jpg',
    thumbType: 'image',
    chapters: [
      { index: '01', title: 'Why tutorials create an illusion of competence', length: '28 min' },
      { index: '02', title: 'Paper-first problem decomposition', length: '34 min' },
      { index: '03', title: 'Mapping invariants, inputs, and edge cases', length: '41 min' },
      { index: '04', title: 'Managing cognitive load in large codebases', length: '36 min' },
    ],
    takeaways: [
      'A repeatable 4-step habit for approaching blank-editor problems.',
      'How to recognize when you are guessing instead of reasoning.',
      'Practical diagramming methods that stay useful during coding.',
    ],
  },
  {
    id: 'course-systems-debugging',
    title: 'Systems & Debugging from First Principles',
    duration: '8.0 hrs',
    lessonCount: 14,
    level: 'Intermediate',
    description:
      'Move past random console logs with hypothesis-driven debugging, latency tracing, and reproducible failure isolation.',
    youtubeUrl: 'https://www.youtube.com/',
    thumbnailUrl: '/images/course_thumb_systems_1798199661665.jpg',
    thumbType: 'image',
    chapters: [
      { index: '01', title: 'Forming falsifiable debugging hypotheses', length: '31 min' },
      { index: '02', title: 'Binary searching complex state regressions', length: '38 min' },
      { index: '03', title: 'Reading stack traces, memory, and event loops', length: '44 min' },
      { index: '04', title: 'Writing post-mortems that prevent repeat bugs', length: '29 min' },
    ],
    takeaways: [
      'Diagnose unfamiliar failures faster without guesswork edits.',
      'Build minimal reproduction scripts for stubborn race conditions.',
      'Separate symptoms from root causes across frontend and backend.',
    ],
  },
  {
    id: 'course-architecture-basics',
    title: 'Architecture Basics for Real Apps',
    duration: '7.2 hrs',
    lessonCount: 11,
    level: 'Intermediate',
    description:
      'Practical rules for module boundaries, data ownership, failure resilience, and keeping codebases changeable over time.',
    youtubeUrl: 'https://www.youtube.com/',
    thumbType: 'architecture-svg',
    chapters: [
      { index: '01', title: 'Cohesion, coupling, and clean module seams', length: '35 min' },
      { index: '02', title: 'Owning state across client, cache, and database', length: '42 min' },
      { index: '03', title: 'Designing resilient retries and idempotent writes', length: '39 min' },
      { index: '04', title: 'When to keep a monolith boring and simple', length: '33 min' },
    ],
    takeaways: [
      'Avoid premature abstraction and over-engineered folder trees.',
      'Spot ownership conflicts before they turn into subtle bugs.',
      'Evaluate architectural choices against maintenance reality.',
    ],
  },
];

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    index: '01',
    title: 'Learners stuck in tutorial loops',
    description:
      'You can follow a video step by step, yet freeze when staring at a blank editor without instructions.',
  },
  {
    index: '02',
    title: 'Self-taught builders seeking depth',
    description:
      'You ship small things already, but want disciplined engineering judgment and fewer guesswork fixes.',
  },
  {
    index: '03',
    title: 'Career switchers who value rigor',
    description:
      'You prefer honest effort and clear thinking over shortcuts, hype, or memorized interview scripts.',
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'proj-01',
    stack: 'TypeScript · Node.js · HTTP Tracing',
    title: 'Diagnostic Request Inspector',
    summary:
      'Built from scratch without heavy boilerplate to inspect malformed payloads, latency spikes, and retry loops locally.',
    problem:
      'Developers often treat API failures as opaque errors because request timing and headers are scattered across tools.',
    architecture:
      'Lightweight streaming proxy with structured ring-buffer storage, deterministic replay snapshots, and zero-dependency filtering.',
    tradeoffs: [
      'Chose bounded in-memory ring buffer over SQLite to keep capture overhead sub-millisecond.',
      'Limited concurrent replay bursts to prevent accidental downstream load amplification.',
    ],
    outcome: 'Taught learners to reason directly about sockets, timeouts, headers, and streaming backpressure.',
  },
  {
    id: 'proj-02',
    stack: 'Go / Node.js · Queues · PostgreSQL',
    title: 'Concurrent Event Pipeline',
    summary:
      'A reliable worker pipeline engineered around throughput bottlenecks, idempotency keys, and graceful shutdown trade-offs.',
    problem:
      'Naive async job handlers silently drop work on crashes or double-process events during network retries.',
    architecture:
      'Worker pool pulling from a leased job table with exponential backoff, dead-letter inspection, and structured metrics.',
    tradeoffs: [
      'Accepted slight polling latency in exchange for transactional consistency inside a single database.',
      'Prioritized idempotent consumer logic over fragile exactly-once delivery assumptions.',
    ],
    outcome: 'Grounded learners in real failure modes: partial writes, poisoned messages, and shutdown races.',
  },
  {
    id: 'proj-03',
    stack: 'React · TypeScript · ARIA Semantics',
    title: 'Accessible Interface Workbench',
    summary:
      'Keyboard-first interactive data explorer built for screen-reader clarity, focus management, and mobile layout parity.',
    problem:
      'Many flashy web interfaces break completely when operated without a mouse or inspected with assistive technology.',
    architecture:
      'Composable headless state hooks powering dialogs, roving tabindex grids, live-region announcements, and high-contrast tokens.',
    tradeoffs: [
      'Avoided third-party widget suites to understand native ARIA semantics and focus traps directly.',
      'Balanced subtle motion feedback with full prefers-reduced-motion compliance.',
    ],
    outcome: 'Showed learners that accessibility improves usability and code architecture for every user.',
  },
  {
    id: 'proj-04',
    stack: 'Full-Stack · Observability · Review',
    title: 'End-to-End Capstone System',
    summary:
      'An open-ended production specification built independently and reviewed line by line for resilience and maintainability.',
    problem:
      'Guided courses rarely require making real scope cuts, documenting assumptions, and defending every pull request.',
    architecture:
      'Student-designed API, persistence layer, automated failure tests, and clean client interface paired with an architecture decision log.',
    tradeoffs: [
      'Required explicit ADR write-ups documenting rejected alternatives and known limitations.',
      'Evaluated on defect resilience and clarity under change rather than raw feature count.',
    ],
    outcome: 'Bridged the gap between learning syntax and owning software that other engineers can maintain.',
  },
];

export const SHOULD_JOIN_ITEMS = [
  'You want to understand why a solution works, not just copy a snippet.',
  'You are willing to wrestle with hard problems before checking hints.',
  'You value direct, constructive critique on your code and reasoning.',
];

export const SHOULDNT_JOIN_ITEMS = [
  'You are looking for a guaranteed job offer or placement shortcut.',
  'You want passive video lectures without writing and defending your own code.',
  'You prefer memorizing frameworks over learning underlying principles.',
];

export const COMPANIES_CONTEXT: CompanyContext[] = [
  {
    id: 'comp-01',
    name: 'Payments Infrastructure',
    sector: 'FinTech & Ledgers',
    roles: 'Backend & Reliability Engineers',
    focus: 'Idempotency, auditability, and strict consistency under load.',
  },
  {
    id: 'comp-02',
    name: 'Developer Platforms',
    sector: 'Tooling & Cloud DX',
    roles: 'Full-Stack & Systems Engineers',
    focus: 'Predictable APIs, clear error diagnostics, and low-latency UIs.',
  },
  {
    id: 'comp-03',
    name: 'Cloud Telemetry',
    sector: 'Observability & Infra',
    roles: 'Data Pipeline Engineers',
    focus: 'High-volume ingestion, indexing trade-offs, and debugging speed.',
  },
  {
    id: 'comp-04',
    name: 'Logistics & Routing',
    sector: 'Real-Time Operations',
    roles: 'Platform Engineers',
    focus: 'Resilient event handling, state machines, and graceful degradation.',
  },
  {
    id: 'comp-05',
    name: 'Enterprise SaaS',
    sector: 'B2B Workflows',
    roles: 'Product & Frontend Engineers',
    focus: 'Accessible interfaces, maintainable permissions, and long-term rigor.',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    title: 'Learning Psychology',
    typical: 'Syntax speed-runs and quick wins.',
    dcg: 'Addresses cognitive overload and structured decomposition first.',
  },
  {
    title: 'Project Ownership',
    typical: 'Clone-along templates.',
    dcg: 'Open-ended specs requiring real architectural trade-offs.',
  },
];

export const LEARNER_REVIEWS: LearnerReview[] = [
  {
    id: 'rev-01',
    author: 'Siddharth Deshmukh',
    context: 'Software Developer · Pune',
    rating: 5,
    date: 'February 2026',
    comment:
      'The free debugging playlist alone changed how I approach production tickets. Honest teaching without dramatic hype or fake urgency.',
  },
  {
    id: 'rev-02',
    author: 'Meera Krishnan',
    context: 'Frontend Engineer · Bengaluru',
    rating: 5,
    date: 'January 2026',
    comment:
      'Code reviews are thorough and direct. It took a week to get comfortable with the feedback style, and after that my engineering clarity jumped sharply.',
  },
  {
    id: 'rev-03',
    author: 'Karan Malhotra',
    context: 'Career Switcher · Gurugram',
    rating: 5,
    date: 'December 2025',
    comment:
      'I appreciated the transparency right from the homepage. No placement promises — just structured practice, tough questions, and real mentorship.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Does DCode Gurukul guarantee placements or job offers?',
    answer:
      'No. We focus strictly on building real engineering capability, sound judgment, and problem-solving clarity. Outcomes depend on your consistency and effort.',
  },
  {
    id: 'faq-2',
    question: 'Are the YouTube courses really free?',
    answer:
      'Yes. Our free YouTube courses are open to everyone so you can evaluate our teaching style, depth, and pacing before committing to anything.',
  },
  {
    id: 'faq-3',
    question: 'What prerequisites do I need before requesting a callback?',
    answer:
      'Basic familiarity with at least one programming language (loops, functions, data structures) is enough. You do not need years of production experience.',
  },
  {
    id: 'faq-4',
    question: 'How much weekly time commitment should I plan for?',
    answer:
      'Most learners who see lasting progress dedicate 10 to 14 focused hours each week across problem decomposition, building, and incorporating code review feedback.',
  },
];
