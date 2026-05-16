import type { Difficulty, InterviewQuestion, QuestionCategory } from '../types';

type TopicSeed = {
  topic: string;
  keywords: string[];
  focus: string;
};

const seeds: Record<QuestionCategory, TopicSeed[]> = {
  React: [
    { topic: 'component lifecycle with hooks', keywords: ['hooks', 'useEffect', 'cleanup', 'render'], focus: 'Explain render phases, effect timing, cleanup, and dependency arrays.' },
    { topic: 'state versus props', keywords: ['state', 'props', 'immutability', 'data flow'], focus: 'Separate owned mutable state from parent-provided inputs and one-way data flow.' },
    { topic: 'controlled forms', keywords: ['controlled', 'input', 'state', 'validation'], focus: 'Describe binding inputs to state, validation, and submit handling.' },
    { topic: 'memoization', keywords: ['memo', 'useMemo', 'useCallback', 'render'], focus: 'Use memoization only when render cost or referential stability matters.' },
    { topic: 'context API', keywords: ['context', 'provider', 'consumer', 'global state'], focus: 'Share cross-cutting state while avoiding broad re-render trees.' },
    { topic: 'error boundaries', keywords: ['error boundary', 'fallback', 'class component', 'recovery'], focus: 'Catch render errors and display recovery UI at clear boundaries.' },
    { topic: 'React reconciliation', keywords: ['reconciliation', 'keys', 'virtual DOM', 'diffing'], focus: 'Explain key stability and how React updates the UI efficiently.' },
    { topic: 'custom hooks', keywords: ['custom hook', 'reuse', 'composition', 'stateful logic'], focus: 'Extract reusable stateful behavior without sharing component state.' },
    { topic: 'lazy loading', keywords: ['lazy', 'Suspense', 'bundle', 'code splitting'], focus: 'Split bundles by route or heavy component and provide loading states.' },
    { topic: 'accessibility in React', keywords: ['accessibility', 'aria', 'semantic', 'keyboard'], focus: 'Use semantic HTML first, ARIA carefully, and keyboard-friendly interactions.' },
    { topic: 'React Router patterns', keywords: ['routing', 'nested routes', 'params', 'navigation'], focus: 'Model layouts and route state with nested routes and protected navigation.' },
    { topic: 'server state in React', keywords: ['server state', 'cache', 'loading', 'error'], focus: 'Treat fetched data differently from local UI state and model loading/error flows.' },
    { topic: 'React testing', keywords: ['testing', 'RTL', 'user event', 'assertions'], focus: 'Test behavior from the user perspective rather than implementation details.' },
    { topic: 'hydration concerns', keywords: ['hydration', 'SSR', 'mismatch', 'client'], focus: 'Keep server and client markup consistent and isolate browser-only work.' },
    { topic: 'performance profiling', keywords: ['profiler', 'render', 'bottleneck', 'optimization'], focus: 'Measure first, identify expensive renders, then optimize targeted paths.' },
    { topic: 'composition patterns', keywords: ['composition', 'children', 'slots', 'props'], focus: 'Prefer composition over deep inheritance-like prop branching.' },
    { topic: 'effect dependencies', keywords: ['dependency array', 'stale closure', 'useEffect', 'ref'], focus: 'Declare dependencies honestly and use refs or reducers for stable flows.' },
    { topic: 'React suspense boundaries', keywords: ['Suspense', 'fallback', 'async', 'boundary'], focus: 'Place boundaries around slow regions and keep fallbacks contextual.' }
  ],
  Redux: [
    { topic: 'Redux store architecture', keywords: ['store', 'slice', 'reducer', 'state tree'], focus: 'Explain a single predictable state tree organized by feature slices.' },
    { topic: 'Redux Toolkit slices', keywords: ['createSlice', 'reducers', 'actions', 'immer'], focus: 'Use createSlice to colocate reducers and action creators with immutable updates.' },
    { topic: 'async thunks', keywords: ['createAsyncThunk', 'pending', 'fulfilled', 'rejected'], focus: 'Model async lifecycle states and errors explicitly.' },
    { topic: 'selector design', keywords: ['selector', 'memoization', 'derived state', 'reselect'], focus: 'Keep derived data in selectors and memoize expensive computations.' },
    { topic: 'normalizing state', keywords: ['normalization', 'entities', 'ids', 'lookup'], focus: 'Store relational client data by id to avoid duplication and stale copies.' },
    { topic: 'middleware', keywords: ['middleware', 'dispatch', 'side effects', 'logging'], focus: 'Use middleware for cross-cutting side effects around dispatch.' },
    { topic: 'Redux DevTools', keywords: ['devtools', 'time travel', 'debugging', 'actions'], focus: 'Trace action history and state changes to debug predictable updates.' },
    { topic: 'RTK Query', keywords: ['RTK Query', 'cache', 'invalidation', 'endpoint'], focus: 'Use declarative endpoints, tags, and cache invalidation for server state.' },
    { topic: 'immutability', keywords: ['immutability', 'immer', 'copy', 'mutation'], focus: 'Avoid direct state mutation while using Immer safely in Toolkit reducers.' },
    { topic: 'local versus global state', keywords: ['local state', 'global state', 'scope', 'ownership'], focus: 'Keep transient UI state local and share only state needed across routes/components.' },
    { topic: 'optimistic updates', keywords: ['optimistic', 'rollback', 'latency', 'mutation'], focus: 'Apply temporary updates and rollback on failure with clear user feedback.' },
    { topic: 'Redux performance', keywords: ['selector', 'render', 'equality', 'memo'], focus: 'Use selectors, stable references, and narrow subscriptions.' },
    { topic: 'action naming', keywords: ['action', 'event', 'domain', 'payload'], focus: 'Name actions as domain events and keep payloads minimal and serializable.' },
    { topic: 'serializable state', keywords: ['serializable', 'date', 'function', 'middleware'], focus: 'Keep Redux state serializable for debugging and persistence.' },
    { topic: 'testing reducers', keywords: ['test', 'reducer', 'action', 'state'], focus: 'Test reducers as pure transformations and thunks with mocked APIs.' },
    { topic: 'state persistence', keywords: ['persistence', 'rehydration', 'storage', 'version'], focus: 'Persist only safe slices and handle schema version changes.' },
    { topic: 'entity adapters', keywords: ['entity adapter', 'ids', 'entities', 'sorting'], focus: 'Use adapters for CRUD-heavy normalized collections.' },
    { topic: 'Redux migration', keywords: ['migration', 'legacy', 'Toolkit', 'slice'], focus: 'Move legacy reducers toward Toolkit incrementally by feature boundary.' }
  ],
  JavaScript: [
    { topic: 'closures', keywords: ['closure', 'scope', 'lexical', 'function'], focus: 'Explain lexical scope and functions retaining access to outer variables.' },
    { topic: 'event loop', keywords: ['event loop', 'microtask', 'macrotask', 'promise'], focus: 'Distinguish call stack, task queues, microtasks, and rendering timing.' },
    { topic: 'promises and async await', keywords: ['promise', 'async', 'await', 'rejection'], focus: 'Describe promise states, async syntax, and error handling.' },
    { topic: 'prototype chain', keywords: ['prototype', 'inheritance', 'object', 'constructor'], focus: 'Explain property lookup through prototypes and modern class syntax.' },
    { topic: 'this binding', keywords: ['this', 'bind', 'arrow function', 'call'], focus: 'Explain how call site determines this and how arrows capture lexical this.' },
    { topic: 'hoisting', keywords: ['hoisting', 'var', 'let', 'const'], focus: 'Cover declarations, temporal dead zone, and function declaration behavior.' },
    { topic: 'modules', keywords: ['module', 'import', 'export', 'tree shaking'], focus: 'Use ES modules for dependency boundaries and bundler optimization.' },
    { topic: 'debounce and throttle', keywords: ['debounce', 'throttle', 'performance', 'events'], focus: 'Reduce event handler frequency based on desired user interaction.' },
    { topic: 'immutability patterns', keywords: ['immutability', 'spread', 'copy', 'reference'], focus: 'Avoid shared mutable references and update nested structures carefully.' },
    { topic: 'type coercion', keywords: ['coercion', 'equality', 'truthy', 'falsy'], focus: 'Explain implicit conversions and prefer strict equality.' },
    { topic: 'error handling', keywords: ['try catch', 'error', 'throw', 'finally'], focus: 'Capture expected failures and preserve useful error context.' },
    { topic: 'array methods', keywords: ['map', 'filter', 'reduce', 'iteration'], focus: 'Choose expressive array methods without sacrificing readability.' },
    { topic: 'memory leaks', keywords: ['memory leak', 'listener', 'timer', 'cleanup'], focus: 'Clean up subscriptions, timers, detached DOM references, and caches.' },
    { topic: 'fetch API', keywords: ['fetch', 'response', 'json', 'abort'], focus: 'Handle status checks, parsing, cancellation, and retries where needed.' },
    { topic: 'security basics', keywords: ['XSS', 'CSRF', 'sanitization', 'CSP'], focus: 'Validate inputs, escape output, and rely on browser/platform protections.' },
    { topic: 'ES2020 features', keywords: ['optional chaining', 'nullish', 'BigInt', 'dynamic import'], focus: 'Use modern syntax to simplify safe access and loading.' },
    { topic: 'functional programming', keywords: ['pure function', 'composition', 'side effect', 'higher order'], focus: 'Use pure functions and composition for predictable behavior.' },
    { topic: 'web storage', keywords: ['localStorage', 'sessionStorage', 'quota', 'serialization'], focus: 'Store small non-sensitive data and handle JSON serialization carefully.' }
  ],
  FastAPI: [
    { topic: 'path operations', keywords: ['route', 'path operation', 'decorator', 'response'], focus: 'Define typed route functions with decorators and clear response models.' },
    { topic: 'Pydantic models', keywords: ['Pydantic', 'validation', 'schema', 'model'], focus: 'Use models for validation, parsing, and OpenAPI documentation.' },
    { topic: 'dependency injection', keywords: ['Depends', 'dependency', 'injection', 'reuse'], focus: 'Factor shared auth, database, and configuration logic into dependencies.' },
    { topic: 'async endpoints', keywords: ['async', 'await', 'I/O', 'concurrency'], focus: 'Use async for non-blocking I/O and avoid blocking the event loop.' },
    { topic: 'middleware', keywords: ['middleware', 'request', 'response', 'CORS'], focus: 'Apply cross-cutting request behavior such as CORS, logging, and timing.' },
    { topic: 'authentication', keywords: ['OAuth2', 'JWT', 'security', 'token'], focus: 'Use standard token flows and dependency-protected routes.' },
    { topic: 'background tasks', keywords: ['background task', 'email', 'worker', 'response'], focus: 'Run lightweight post-response work while using queues for heavy jobs.' },
    { topic: 'exception handling', keywords: ['HTTPException', 'handler', 'status code', 'error'], focus: 'Return meaningful status codes and structured error messages.' },
    { topic: 'OpenAPI docs', keywords: ['OpenAPI', 'Swagger', 'schema', 'docs'], focus: 'Use type hints and metadata to produce accurate interactive docs.' },
    { topic: 'database sessions', keywords: ['database', 'session', 'SQLAlchemy', 'transaction'], focus: 'Manage session lifecycle per request and commit/rollback safely.' },
    { topic: 'response models', keywords: ['response_model', 'serialization', 'filtering', 'DTO'], focus: 'Shape output explicitly and avoid leaking internal fields.' },
    { topic: 'file uploads', keywords: ['UploadFile', 'multipart', 'stream', 'validation'], focus: 'Validate size/type and stream large uploads.' },
    { topic: 'testing FastAPI', keywords: ['TestClient', 'pytest', 'dependency override', 'fixture'], focus: 'Use TestClient and override dependencies for isolated tests.' },
    { topic: 'CORS configuration', keywords: ['CORS', 'origin', 'credentials', 'preflight'], focus: 'Allow only trusted origins and handle browser preflight requests.' },
    { topic: 'settings management', keywords: ['settings', 'environment', 'BaseSettings', 'configuration'], focus: 'Load configuration from environment with validation.' },
    { topic: 'routers', keywords: ['APIRouter', 'prefix', 'tags', 'module'], focus: 'Group endpoints by feature with prefixes and tags.' },
    { topic: 'deployment with Uvicorn', keywords: ['Uvicorn', 'workers', 'host', 'port'], focus: 'Run behind a production process manager and bind to the platform port.' },
    { topic: 'rate limiting', keywords: ['rate limit', 'abuse', 'middleware', 'quota'], focus: 'Protect endpoints with quotas, user identity, and clear failure responses.' }
  ],
  Python: [
    { topic: 'list comprehensions', keywords: ['comprehension', 'list', 'generator', 'readability'], focus: 'Use comprehensions for simple transformations and generators for lazy streams.' },
    { topic: 'decorators', keywords: ['decorator', 'wrapper', 'function', 'metadata'], focus: 'Wrap functions for reusable behavior while preserving metadata.' },
    { topic: 'generators', keywords: ['generator', 'yield', 'iterator', 'lazy'], focus: 'Produce values lazily and manage memory for large sequences.' },
    { topic: 'context managers', keywords: ['context manager', 'with', 'enter', 'exit'], focus: 'Manage resources reliably with with statements.' },
    { topic: 'GIL', keywords: ['GIL', 'threading', 'multiprocessing', 'CPU'], focus: 'Explain threading limits for CPU-bound work and alternatives.' },
    { topic: 'exception handling', keywords: ['exception', 'try', 'except', 'finally'], focus: 'Catch specific errors and keep cleanup predictable.' },
    { topic: 'dataclasses', keywords: ['dataclass', 'typing', 'default', 'immutability'], focus: 'Use dataclasses for simple typed data containers.' },
    { topic: 'typing', keywords: ['type hints', 'mypy', 'optional', 'generic'], focus: 'Improve readability and tooling with accurate annotations.' },
    { topic: 'virtual environments', keywords: ['venv', 'dependency', 'pip', 'isolation'], focus: 'Isolate project dependencies and lock versions for deployment.' },
    { topic: 'package structure', keywords: ['module', 'package', 'import', 'init'], focus: 'Organize modules around domain boundaries and clear imports.' },
    { topic: 'asyncio', keywords: ['asyncio', 'event loop', 'await', 'task'], focus: 'Run concurrent I/O with tasks and avoid blocking calls.' },
    { topic: 'unit testing', keywords: ['pytest', 'fixture', 'mock', 'assert'], focus: 'Use fixtures and focused assertions for maintainable tests.' },
    { topic: 'memory management', keywords: ['reference count', 'garbage collection', 'memory'], focus: 'Understand object lifetime, reference cycles, and profiling.' },
    { topic: 'collections module', keywords: ['Counter', 'defaultdict', 'deque', 'namedtuple'], focus: 'Use specialized containers for clearer algorithms.' },
    { topic: 'file handling', keywords: ['file', 'with', 'encoding', 'pathlib'], focus: 'Use pathlib and context managers with explicit encoding.' },
    { topic: 'serialization', keywords: ['json', 'pickle', 'schema', 'validation'], focus: 'Choose safe formats and validate untrusted data.' },
    { topic: 'performance profiling', keywords: ['profile', 'timeit', 'cProfile', 'bottleneck'], focus: 'Measure bottlenecks before optimizing.' },
    { topic: 'dependency injection', keywords: ['dependency injection', 'testability', 'interface', 'configuration'], focus: 'Pass collaborators explicitly to reduce coupling.' }
  ],
  OOP: [
    { topic: 'encapsulation', keywords: ['encapsulation', 'state', 'interface', 'privacy'], focus: 'Hide internal state and expose behavior through a stable interface.' },
    { topic: 'inheritance versus composition', keywords: ['inheritance', 'composition', 'reuse', 'coupling'], focus: 'Prefer composition when behavior varies independently.' },
    { topic: 'polymorphism', keywords: ['polymorphism', 'interface', 'override', 'subtype'], focus: 'Allow interchangeable implementations through common contracts.' },
    { topic: 'abstraction', keywords: ['abstraction', 'contract', 'implementation', 'complexity'], focus: 'Model essential behavior while hiding implementation details.' },
    { topic: 'SOLID principles', keywords: ['SOLID', 'single responsibility', 'dependency inversion', 'open closed'], focus: 'Use principles to manage change, not as rigid ceremony.' },
    { topic: 'design patterns', keywords: ['factory', 'strategy', 'observer', 'pattern'], focus: 'Apply patterns when they clarify recurring design problems.' },
    { topic: 'interfaces', keywords: ['interface', 'contract', 'implementation', 'mock'], focus: 'Define small contracts that make substitution and testing easy.' },
    { topic: 'constructors', keywords: ['constructor', 'initialization', 'invariant', 'dependency'], focus: 'Establish valid object state and required dependencies.' },
    { topic: 'coupling and cohesion', keywords: ['coupling', 'cohesion', 'module', 'responsibility'], focus: 'Keep related behavior together and reduce unnecessary dependencies.' },
    { topic: 'domain modeling', keywords: ['domain model', 'entity', 'value object', 'behavior'], focus: 'Represent business rules near the data they protect.' },
    { topic: 'immutability in OOP', keywords: ['immutability', 'value object', 'thread safety', 'state'], focus: 'Use immutable objects for safer sharing and predictable behavior.' },
    { topic: 'dependency inversion', keywords: ['dependency inversion', 'abstraction', 'injection', 'test'], focus: 'Depend on abstractions and inject concrete implementations.' },
    { topic: 'Liskov substitution', keywords: ['Liskov', 'substitution', 'contract', 'behavior'], focus: 'Subclasses must honor parent contracts without surprising callers.' },
    { topic: 'factory pattern', keywords: ['factory', 'creation', 'constructor', 'decoupling'], focus: 'Centralize complex creation and hide implementation choices.' },
    { topic: 'strategy pattern', keywords: ['strategy', 'algorithm', 'composition', 'runtime'], focus: 'Swap algorithms through a common interface.' },
    { topic: 'observer pattern', keywords: ['observer', 'event', 'publisher', 'subscriber'], focus: 'Decouple event producers from consumers.' },
    { topic: 'testing objects', keywords: ['unit test', 'mock', 'fixture', 'behavior'], focus: 'Test observable behavior and isolate collaborators when useful.' },
    { topic: 'anti-patterns', keywords: ['god object', 'anemic model', 'tight coupling', 'mutation'], focus: 'Recognize designs that concentrate too much responsibility or hide rules.' }
  ],
  DBMS: [
    { topic: 'normalization', keywords: ['normalization', '1NF', '2NF', '3NF'], focus: 'Reduce redundancy and anomalies through appropriate normal forms.' },
    { topic: 'indexes', keywords: ['index', 'B-tree', 'query', 'performance'], focus: 'Use indexes to speed lookups while understanding write overhead.' },
    { topic: 'transactions', keywords: ['transaction', 'ACID', 'commit', 'rollback'], focus: 'Protect consistency with atomic units of work.' },
    { topic: 'isolation levels', keywords: ['isolation', 'dirty read', 'phantom read', 'serializable'], focus: 'Balance consistency and concurrency through isolation choices.' },
    { topic: 'joins', keywords: ['join', 'inner', 'left', 'foreign key'], focus: 'Combine related tables with correct join semantics.' },
    { topic: 'query optimization', keywords: ['query plan', 'optimizer', 'index', 'scan'], focus: 'Read execution plans and remove unnecessary scans or joins.' },
    { topic: 'constraints', keywords: ['constraint', 'primary key', 'foreign key', 'unique'], focus: 'Enforce data integrity at the database boundary.' },
    { topic: 'views', keywords: ['view', 'materialized view', 'query', 'refresh'], focus: 'Use views to encapsulate queries and materialized views for cached results.' },
    { topic: 'replication', keywords: ['replication', 'primary', 'replica', 'lag'], focus: 'Improve read scale and availability while managing consistency lag.' },
    { topic: 'sharding', keywords: ['sharding', 'partition', 'key', 'scale'], focus: 'Distribute data by a shard key and handle cross-shard operations carefully.' },
    { topic: 'backup and recovery', keywords: ['backup', 'restore', 'point in time', 'recovery'], focus: 'Plan tested recovery objectives, not only backup creation.' },
    { topic: 'NoSQL tradeoffs', keywords: ['NoSQL', 'document', 'consistency', 'schema'], focus: 'Choose data models based on access patterns and consistency needs.' },
    { topic: 'CAP theorem', keywords: ['CAP', 'consistency', 'availability', 'partition'], focus: 'Explain tradeoffs under network partitions.' },
    { topic: 'deadlocks', keywords: ['deadlock', 'lock', 'transaction', 'retry'], focus: 'Prevent with ordering and handle with retries.' },
    { topic: 'connection pooling', keywords: ['connection pool', 'latency', 'resource', 'timeout'], focus: 'Reuse database connections and cap resource usage.' },
    { topic: 'migrations', keywords: ['migration', 'schema', 'rollback', 'version'], focus: 'Version schema changes and deploy backward-compatible migrations.' },
    { topic: 'stored procedures', keywords: ['stored procedure', 'logic', 'database', 'security'], focus: 'Use carefully for data-close operations while considering portability.' },
    { topic: 'data warehousing', keywords: ['warehouse', 'OLAP', 'ETL', 'analytics'], focus: 'Separate analytical workloads from transactional systems.' }
  ],
  'HR Questions': [
    { topic: 'introducing yourself', keywords: ['background', 'experience', 'strengths', 'role'], focus: 'Give a concise career story aligned with the role.' },
    { topic: 'strengths', keywords: ['strength', 'example', 'impact', 'evidence'], focus: 'Name a relevant strength and prove it with a concrete example.' },
    { topic: 'weaknesses', keywords: ['weakness', 'improvement', 'reflection', 'growth'], focus: 'Pick a real but manageable weakness and show active improvement.' },
    { topic: 'conflict resolution', keywords: ['conflict', 'communication', 'stakeholder', 'resolution'], focus: 'Use a structured story showing listening, tradeoffs, and outcome.' },
    { topic: 'leadership', keywords: ['leadership', 'ownership', 'influence', 'team'], focus: 'Show leadership through initiative and enabling others.' },
    { topic: 'failure story', keywords: ['failure', 'lesson', 'accountability', 'change'], focus: 'Own the mistake and explain what changed afterward.' },
    { topic: 'working under pressure', keywords: ['pressure', 'priority', 'deadline', 'calm'], focus: 'Describe prioritization, communication, and execution under constraints.' },
    { topic: 'team collaboration', keywords: ['team', 'collaboration', 'feedback', 'trust'], focus: 'Show how you work with others and handle feedback.' },
    { topic: 'career goals', keywords: ['goals', 'learning', 'growth', 'alignment'], focus: 'Connect goals to the role and the company direction.' },
    { topic: 'why this company', keywords: ['company', 'mission', 'product', 'fit'], focus: 'Give specific reasons tied to product, culture, or technical challenge.' },
    { topic: 'salary expectations', keywords: ['salary', 'market', 'range', 'flexible'], focus: 'Anchor calmly around market range and total compensation.' },
    { topic: 'remote work habits', keywords: ['remote', 'communication', 'documentation', 'ownership'], focus: 'Show proactive communication and clear written updates.' },
    { topic: 'receiving feedback', keywords: ['feedback', 'learning', 'iteration', 'humility'], focus: 'Show openness and an example of changed behavior.' },
    { topic: 'mentoring', keywords: ['mentor', 'coaching', 'knowledge sharing', 'growth'], focus: 'Describe helping others grow without taking over.' },
    { topic: 'prioritization', keywords: ['priority', 'impact', 'urgency', 'tradeoff'], focus: 'Explain impact-based prioritization and stakeholder alignment.' },
    { topic: 'adaptability', keywords: ['adaptability', 'change', 'learning', 'resilience'], focus: 'Show how you adjust when requirements or context shift.' },
    { topic: 'ownership', keywords: ['ownership', 'accountability', 'outcome', 'follow through'], focus: 'Demonstrate responsibility beyond assigned tasks.' },
    { topic: 'ethical decision making', keywords: ['ethics', 'integrity', 'transparency', 'risk'], focus: 'Show principled judgment and escalation when needed.' }
  ],
  'System Design': [
    { topic: 'URL shortener', keywords: ['URL shortener', 'hashing', 'database', 'cache'], focus: 'Cover requirements, key generation, storage, redirects, and scaling.' },
    { topic: 'chat application', keywords: ['chat', 'websocket', 'message queue', 'presence'], focus: 'Discuss real-time delivery, persistence, ordering, and online status.' },
    { topic: 'rate limiter', keywords: ['rate limit', 'token bucket', 'redis', 'quota'], focus: 'Explain algorithms, distributed counters, and failure modes.' },
    { topic: 'news feed', keywords: ['feed', 'fanout', 'ranking', 'cache'], focus: 'Compare fanout-on-write and fanout-on-read with ranking and caching.' },
    { topic: 'file storage service', keywords: ['object storage', 'metadata', 'upload', 'CDN'], focus: 'Separate binary storage from metadata and optimize upload/download paths.' },
    { topic: 'ride sharing', keywords: ['geo index', 'matching', 'real time', 'location'], focus: 'Use geospatial indexing, matching, dispatch, and consistency boundaries.' },
    { topic: 'notification system', keywords: ['notification', 'queue', 'preference', 'retry'], focus: 'Model channels, user preferences, retries, and idempotency.' },
    { topic: 'search autocomplete', keywords: ['autocomplete', 'trie', 'ranking', 'latency'], focus: 'Use prefix indexes, ranking, caching, and freshness tradeoffs.' },
    { topic: 'video streaming', keywords: ['video', 'transcoding', 'CDN', 'manifest'], focus: 'Cover upload, transcoding, adaptive bitrate, and delivery.' },
    { topic: 'payment system', keywords: ['payment', 'idempotency', 'ledger', 'webhook'], focus: 'Design for correctness, retries, auditability, and reconciliation.' },
    { topic: 'multi-tenant SaaS', keywords: ['tenant', 'isolation', 'authorization', 'schema'], focus: 'Choose tenant isolation, access control, and data partitioning.' },
    { topic: 'metrics platform', keywords: ['metrics', 'ingestion', 'aggregation', 'time series'], focus: 'Design high-throughput ingestion and downsampled queries.' },
    { topic: 'distributed cache', keywords: ['cache', 'consistent hashing', 'eviction', 'TTL'], focus: 'Handle partitioning, eviction, invalidation, and hot keys.' },
    { topic: 'booking system', keywords: ['booking', 'availability', 'lock', 'transaction'], focus: 'Prevent double booking with locks or transactional constraints.' },
    { topic: 'audit log', keywords: ['audit', 'append-only', 'immutability', 'retention'], focus: 'Capture tamper-resistant event history with queryable metadata.' },
    { topic: 'feature flag system', keywords: ['feature flag', 'targeting', 'rollout', 'evaluation'], focus: 'Support targeting rules, fast reads, and safe rollbacks.' },
    { topic: 'API gateway', keywords: ['gateway', 'routing', 'auth', 'rate limit'], focus: 'Centralize routing, policy, observability, and edge concerns.' },
    { topic: 'collaborative editor', keywords: ['collaboration', 'CRDT', 'operational transform', 'sync'], focus: 'Explain conflict resolution, presence, persistence, and offline edits.' }
  ]
};

const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard'];

function makeQuestion(category: QuestionCategory, seed: TopicSeed, difficulty: Difficulty, index: number): InterviewQuestion {
  const starter =
    difficulty === 'Easy'
      ? `Explain ${seed.topic} in ${category}.`
      : difficulty === 'Medium'
        ? `How would you apply ${seed.topic} in a production ${category} project?`
        : `Design a robust approach for ${seed.topic} in ${category}, including tradeoffs and edge cases.`;

  return {
    id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index + 1}`,
    category,
    difficulty,
    question: starter,
    keywords: seed.keywords,
    idealAnswer: `${seed.focus} A strong answer defines the concept, names the important tradeoffs, gives a practical example, and mentions risks or edge cases. It should use terms such as ${seed.keywords.join(', ')} naturally instead of listing them without context.`,
    followUps: [
      `What mistake do candidates commonly make with ${seed.topic}?`,
      `How would you test or validate a solution involving ${seed.topic}?`,
      `Tell me about a real project where ${seed.topic} mattered.`
    ]
  };
}

export const questionBank: InterviewQuestion[] = Object.entries(seeds).flatMap(([category, categorySeeds]) =>
  categorySeeds.map((seed, index) => makeQuestion(category as QuestionCategory, seed, difficulties[index % difficulties.length], index))
);

export const categories = Object.keys(seeds) as QuestionCategory[];

export function questionsByCategory(category: QuestionCategory) {
  return questionBank.filter((question) => question.category === category);
}

export function questionsByDifficulty(difficulty: Difficulty | 'All') {
  return difficulty === 'All' ? questionBank : questionBank.filter((question) => question.difficulty === difficulty);
}
