window.DOJO_LANGUAGES = {
  java: {
    id: "java",
    name: "Java",
    badge: "☕",
    ext: ".java",
    tagline: "Learn • Practice • Master",
    description: "Full 5-tier Java workspace: 21 manual chapters, 26 coding tasks, 4 cheat sheets, and 15 quizzes."
  },
  python: {
    id: "python",
    name: "Python",
    badge: "🐍",
    ext: ".py",
    tagline: "Clean • Idiomatic • Fast",
    description: "Starter workspace covering Fundamentals, OOP, Data Science/APIs, Async, and Distributed Python.",
    manual: [
      {
        id: "py-basics-types",
        level: "beginner",
        category: "Fundamentals",
        title: "Variables, Types & List Comprehensions",
        readTime: "4 min",
        overview: "Python is dynamically typed with strong runtime types. Prefer list comprehensions and f-strings for concise, readable code.",
        sections: [
          {
            heading: "List Comprehensions",
            body: "Replace verbose append loops with a single expressive comprehension.",
            code: "evens = [n * 2 for n in range(10) if n % 2 == 0]\nprint(f\"Evens: {evens}\")"
          }
        ],
        videos: [
          { title: "Python Full Course", url: "https://www.youtube.com/results?search_query=python+full+course+beginners" }
        ]
      },
      {
        id: "py-inter-decorators",
        level: "intermediate",
        category: "Functions & OOP",
        title: "Decorators, Generators & Context Managers",
        readTime: "5 min",
        overview: "Use yield for lazy generators, with-blocks for safe resource cleanup, and decorators to wrap reusable behavior.",
        sections: [
          {
            heading: "Context Managers (with)",
            body: "Always open files using with so handles are closed automatically even on exceptions.",
            code: "with open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:\n    lines = [line.strip() for line in f]"
          }
        ],
        videos: [
          { title: "Python Decorators & Generators", url: "https://www.youtube.com/results?search_query=python+decorators+generators+tutorial" }
        ]
      },
      {
        id: "py-adv-typing",
        level: "advanced",
        category: "Architecture & APIs",
        title: "Type Hints, Dataclasses & Protocols",
        readTime: "5 min",
        overview: "Modern Python uses dataclasses for clean value objects and type hints (mypy/pyright) for maintainability at scale.",
        sections: [
          {
            heading: "Immutable Dataclasses",
            body: "Use @dataclass(frozen=True) for immutable models with generated __init__, __repr__, and __eq__.",
            code: "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Money:\n    amount: float\n    currency: str"
          }
        ],
        videos: [
          { title: "Python Type Hints & Dataclasses", url: "https://www.youtube.com/results?search_query=python+dataclasses+type+hints" }
        ]
      },
      {
        id: "py-pro-async",
        level: "professional",
        category: "Concurrency & Testing",
        title: "asyncio, pytest & Packaging",
        readTime: "5 min",
        overview: "Use asyncio.gather for concurrent I/O and pytest for fast, readable unit tests.",
        sections: [
          {
            heading: "Concurrent Coroutines",
            body: "Run independent I/O-bound coroutines concurrently with asyncio.gather.",
            code: "import asyncio\n\nasync def fetch_all(urls):\n    return await asyncio.gather(*(fetch(u) for u in urls))"
          }
        ],
        videos: [
          { title: "Python asyncio Tutorial", url: "https://www.youtube.com/results?search_query=python+asyncio+tutorial" }
        ]
      },
      {
        id: "py-exp-perf",
        level: "expert",
        category: "Performance & Systems",
        title: "GIL, Multiprocessing & Profiling",
        readTime: "5 min",
        overview: "For CPU-bound Python work, use multiprocessing or native extensions (C/Rust via PyO3) to bypass the GIL.",
        sections: [
          {
            heading: "Process Pools for CPU Work",
            body: "Use ProcessPoolExecutor for parallel CPU-intensive computation across cores.",
            code: "from concurrent.futures import ProcessPoolExecutor\n\nwith ProcessPoolExecutor() as pool:\n    results = list(pool.map(compute, items))"
          }
        ],
        videos: [
          { title: "Python GIL & Multiprocessing", url: "https://www.youtube.com/results?search_query=python+gil+multiprocessing+explained" }
        ]
      }
    ],
    lessons: [
      {
        id: "py-sum-evens",
        level: "beginner",
        category: "Fundamentals",
        title: "Sum Even Numbers",
        difficulty: "beginner",
        fileName: "evens.py",
        summary: "Use a list comprehension or generator expression with sum().",
        prompt: "Implement sum_evens(nums) returning the sum of all even numbers in nums.",
        starterCode: "def sum_evens(nums: list[int]) -> int:\n    # TODO: return sum of even numbers\n    return 0\n",
        solution: "def sum_evens(nums: list[int]) -> int:\n    return sum(n for n in nums if n % 2 == 0)\n",
        hints: ["Use sum(n for n in nums if n % 2 == 0)."],
        checks: [
          { label: "Defines def sum_evens", pattern: "def\\s+sum_evens\\s*\\(", message: "Keep def sum_evens(nums)." },
          { label: "Uses sum() with % 2 == 0", pattern: "sum\\s*\\([\\s\\S]*?%\\s*2\\s*==\\s*0", message: "Filter even numbers with % 2 == 0 inside sum()." }
        ]
      },
      {
        id: "py-dataclass-money",
        level: "advanced",
        category: "Architecture & APIs",
        title: "Immutable Money Dataclass",
        difficulty: "intermediate",
        fileName: "money.py",
        summary: "Define a frozen dataclass with typed fields.",
        prompt: "Define a @dataclass(frozen=True) class Money with amount: float and currency: str.",
        starterCode: "from dataclasses import dataclass\n\n# TODO: @dataclass(frozen=True) class Money\n",
        solution: "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Money:\n    amount: float\n    currency: str\n",
        hints: ["Decorate class Money with @dataclass(frozen=True)."],
        checks: [
          { label: "Uses @dataclass(frozen=True)", pattern: "@dataclass\\s*\\(\\s*frozen\\s*=\\s*True\\s*\\)", message: "Use @dataclass(frozen=True)." },
          { label: "Defines class Money", pattern: "class\\s+Money", message: "Define class Money." }
        ]
      },
      {
        id: "py-generator-countdown",
        level: "intermediate",
        category: "Functions & OOP",
        title: "Lazy Generator Function",
        difficulty: "intermediate",
        fileName: "gen.py",
        summary: "Use yield to produce values lazily without allocating a full list.",
        prompt: "Implement countdown(n) yielding integers from n down to 1 using a while loop and yield.",
        starterCode: "def countdown(n: int):\n    # TODO: while n > 0: yield n; n -= 1\n    pass\n",
        solution: "def countdown(n: int):\n    while n > 0:\n        yield n\n        n -= 1\n",
        hints: ["Use while n > 0: yield n; n -= 1."],
        checks: [
          { label: "Defines def countdown", pattern: "def\\s+countdown\\s*\\(", message: "Keep def countdown(n)." },
          { label: "Uses yield keyword", pattern: "\\byield\\b", message: "Use yield to make it a generator." }
        ]
      },
      {
        id: "py-async-gather",
        level: "professional",
        category: "Concurrency & Testing",
        title: "Concurrent Coroutines (asyncio.gather)",
        difficulty: "intermediate",
        fileName: "fetch.py",
        summary: "Run multiple async tasks concurrently using asyncio.gather.",
        prompt: "Implement async def fetch_all(urls) returning await asyncio.gather(*(fetch(u) for u in urls)).",
        starterCode: "import asyncio\n\nasync def fetch_all(urls):\n    # TODO: await asyncio.gather(...)\n    return []\n",
        solution: "import asyncio\n\nasync def fetch_all(urls):\n    return await asyncio.gather(*(fetch(u) for u in urls))\n",
        hints: ["Use return await asyncio.gather(*(fetch(u) for u in urls))."],
        checks: [
          { label: "Uses async def", pattern: "async\\s+def\\s+fetch_all", message: "Keep async def fetch_all." },
          { label: "Calls await asyncio.gather(", pattern: "await\\s+asyncio\\.gather\\s*\\(", message: "Use await asyncio.gather(...)." }
        ]
      },
      {
        id: "py-process-pool",
        level: "expert",
        category: "Performance & Systems",
        title: "Parallel CPU Work (ProcessPoolExecutor)",
        difficulty: "advanced",
        fileName: "parallel.py",
        summary: "Bypass the GIL for CPU-bound work using ProcessPoolExecutor.",
        prompt: "Implement run_parallel(fn, items) using with ProcessPoolExecutor() as pool: return list(pool.map(fn, items)).",
        starterCode: "from concurrent.futures import ProcessPoolExecutor\n\ndef run_parallel(fn, items):\n    # TODO: use ProcessPoolExecutor context manager\n    return []\n",
        solution: "from concurrent.futures import ProcessPoolExecutor\n\ndef run_parallel(fn, items):\n    with ProcessPoolExecutor() as pool:\n        return list(pool.map(fn, items))\n",
        hints: ["Use with ProcessPoolExecutor() as pool: return list(pool.map(fn, items))."],
        checks: [
          { label: "Uses with ProcessPoolExecutor()", pattern: "with\\s+ProcessPoolExecutor\\s*\\(", message: "Use ProcessPoolExecutor inside a with block." },
          { label: "Calls pool.map(", pattern: "pool\\.map\\s*\\(", message: "Call pool.map(fn, items)." }
        ]
      }
    ],
    quiz: [
      {
        id: "py-q-comp",
        level: "beginner",
        topic: "Fundamentals",
        question: "Which Python syntax creates a new list of squared numbers from nums?",
        options: ["[x*x for x in nums]", "nums.map(x => x*x)", "new List(nums)", "for x in nums: x*x"],
        answer: 0,
        explanation: "List comprehensions use [expr for item in iterable]."
      },
      {
        id: "py-q-gen",
        level: "intermediate",
        topic: "Generators",
        question: "Which keyword turns a Python function into a lazy generator?",
        options: ["return", "yield", "async", "emit"],
        answer: 1,
        explanation: "yield pauses the function and emits one value at a time without materializing a full list."
      },
      {
        id: "py-q-dataclass",
        level: "advanced",
        topic: "Architecture",
        question: "What does @dataclass(frozen=True) do?",
        options: [
          "Prevents instances from being created",
          "Makes instances immutable (read-only attributes)",
          "Compiles the class to C",
          "Runs methods on a background thread"
        ],
        answer: 1,
        explanation: "frozen=True rejects attribute reassignment, making the dataclass immutable."
      },
      {
        id: "py-q-asyncio",
        level: "professional",
        topic: "Concurrency",
        question: "Which function runs multiple asyncio coroutines concurrently and collects their results?",
        options: ["asyncio.sleep()", "asyncio.gather()", "os.fork()", "time.wait()"],
        answer: 1,
        explanation: "asyncio.gather() schedules multiple coroutines concurrently and returns their results in order."
      },
      {
        id: "py-q-gil",
        level: "expert",
        topic: "Performance",
        question: "What should you use for CPU-bound parallel work in standard CPython?",
        options: ["asyncio only", "multiprocessing / ProcessPoolExecutor", "global variables", "sleep()"],
        answer: 1,
        explanation: "Because of the GIL, CPU-bound work scales across cores using multiprocessing (or native extensions)."
      }
    ]
  },
  rust: {
    id: "rust",
    name: "Rust",
    badge: "🦀",
    ext: ".rs",
    tagline: "Safe • Fast • Fearless",
    description: "Starter workspace covering Ownership, Borrowing, Lifetimes, Traits, Async, and Systems Rust.",
    manual: [
      {
        id: "rs-ownership",
        level: "beginner",
        category: "Fundamentals",
        title: "Ownership & Borrowing",
        readTime: "5 min",
        overview: "Every value in Rust has a single owner. Pass references (&T or &mut T) to borrow without moving ownership.",
        sections: [
          {
            heading: "Immutable vs Mutable Borrows",
            body: "You can have many immutable references (&T) OR one mutable reference (&mut T) at a time.",
            code: "fn len_of(s: &str) -> usize {\n    s.len()\n}\nlet msg = String::from(\"dojo\");\nprintln!(\"{}\", len_of(&msg)); // msg is still valid"
          }
        ],
        videos: [
          { title: "Rust Ownership Explained", url: "https://www.youtube.com/results?search_query=rust+ownership+borrowing+explained" }
        ]
      },
      {
        id: "rs-inter-enums",
        level: "intermediate",
        category: "Type System",
        title: "Enums, Option & Result",
        readTime: "5 min",
        overview: "Rust replaces null and unchecked exceptions with Option<T> and Result<T, E>, enforced by exhaustive pattern matching.",
        sections: [
          {
            heading: "The ? Operator",
            body: "Propagate errors cleanly with ? instead of deeply nested match blocks.",
            code: "fn read_text(path: &str) -> std::io::Result<String> {\n    std::fs::read_to_string(path)\n}"
          }
        ],
        videos: [
          { title: "Rust Error Handling", url: "https://www.youtube.com/results?search_query=rust+option+result+question+mark" }
        ]
      },
      {
        id: "rs-adv-traits",
        level: "advanced",
        category: "Traits & Generics",
        title: "Traits, Generics & Trait Bounds",
        readTime: "5 min",
        overview: "Traits define shared behavior (like Java interfaces) with zero-cost static dispatch via generics or dynamic dispatch via dyn Trait.",
        sections: [
          {
            heading: "impl Trait Bounds",
            body: "Keep generic signatures readable with impl Trait or where clauses.",
            code: "pub trait Summarize {\n    fn summary(&self) -> String;\n}\n\npub fn print_summary(item: &impl Summarize) {\n    println!(\"{}\", item.summary());\n}"
          }
        ],
        videos: [
          { title: "Rust Traits & Generics", url: "https://www.youtube.com/results?search_query=rust+traits+generics+explained" }
        ]
      },
      {
        id: "rs-pro-async",
        level: "professional",
        category: "Concurrency & Async",
        title: "Fearless Concurrency & async/await",
        readTime: "5 min",
        overview: "Send and Sync traits guarantee thread safety at compile time. Use Arc<Mutex<T>> for shared state and async/await (Tokio) for high-concurrency I/O.",
        sections: [
          {
            heading: "Shared State with Arc<Mutex<T>>",
            body: "Wrap data in Arc for shared ownership across threads and Mutex for safe interior mutability.",
            code: "use std::sync::{Arc, Mutex};\nlet counter = Arc::new(Mutex::new(0));"
          }
        ],
        videos: [
          { title: "Rust Async & Tokio", url: "https://www.youtube.com/results?search_query=rust+async+tokio+tutorial" }
        ]
      },
      {
        id: "rs-exp-unsafe",
        level: "expert",
        category: "Systems & FFI",
        title: "Lifetimes, Smart Pointers & unsafe",
        readTime: "6 min",
        overview: "Explicit lifetimes ('a) help the borrow checker relate references. Keep unsafe blocks minimal, audited, and wrapped in safe abstractions.",
        sections: [
          {
            heading: "Explicit Lifetime Annotations",
            body: "Annotate return references when the compiler cannot infer which input borrow they come from.",
            code: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() >= y.len() { x } else { y }\n}"
          }
        ],
        videos: [
          { title: "Rust Lifetimes Explained", url: "https://www.youtube.com/results?search_query=rust+lifetimes+explained" }
        ]
      }
    ],
    lessons: [
      {
        id: "rs-result-match",
        level: "beginner",
        category: "Fundamentals",
        title: "Match on Option<T>",
        difficulty: "beginner",
        fileName: "main.rs",
        summary: "Handle optional values safely using match.",
        prompt: "Implement unwrap_or_default(opt: Option<i32>) -> i32 using match to return the inner value or 0.",
        starterCode: "pub fn unwrap_or_default(opt: Option<i32>) -> i32 {\n    // TODO: match opt { Some(v) => v, None => 0 }\n    0\n}\n",
        solution: "pub fn unwrap_or_default(opt: Option<i32>) -> i32 {\n    match opt {\n        Some(v) => v,\n        None => 0,\n    }\n}\n",
        hints: ["Use match opt with Some(v) => v and None => 0."],
        checks: [
          { label: "Uses match expression", pattern: "match\\s+opt", message: "Match on opt." },
          { label: "Handles Some and None", pattern: "Some\\s*\\([\\s\\S]*?None\\s*=>", message: "Handle both Some and None arms." }
        ]
      },
      {
        id: "rs-result-prop",
        level: "intermediate",
        category: "Type System",
        title: "Propagate Errors with ?",
        difficulty: "intermediate",
        fileName: "io.rs",
        summary: "Use the ? operator to propagate Result errors concisely.",
        prompt: "Implement parse_double(s: &str) -> Result<i32, std::num::ParseIntError> calling s.parse::<i32>()? and returning Ok(n * 2).",
        starterCode: "pub fn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    // TODO: let n = s.parse::<i32>()?; Ok(n * 2)\n    Ok(0)\n}\n",
        solution: "pub fn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n = s.parse::<i32>()?;\n    Ok(n * 2)\n}\n",
        hints: ["Use let n = s.parse::<i32>()?; and return Ok(n * 2)."],
        checks: [
          { label: "Uses ? operator", pattern: "\\?;", message: "Use the ? operator to propagate parse errors." },
          { label: "Returns Ok(...)", pattern: "Ok\\s*\\(", message: "Return Ok(n * 2)." }
        ]
      },
      {
        id: "rs-trait-impl",
        level: "advanced",
        category: "Traits & Generics",
        title: "Implement a Trait",
        difficulty: "intermediate",
        fileName: "traits.rs",
        summary: "Define and implement a Rust trait for a struct.",
        prompt: "Write impl Summarize for Article returning self.title.clone() from summary(&self) -> String.",
        starterCode: "pub trait Summarize {\n    fn summary(&self) -> String;\n}\n\npub struct Article {\n    pub title: String,\n}\n\n// TODO: impl Summarize for Article\n",
        solution: "pub trait Summarize {\n    fn summary(&self) -> String;\n}\n\npub struct Article {\n    pub title: String,\n}\n\nimpl Summarize for Article {\n    fn summary(&self) -> String {\n        self.title.clone()\n    }\n}\n",
        hints: ["Use impl Summarize for Article { fn summary(&self) -> String { self.title.clone() } }."],
        checks: [
          { label: "Implements Summarize for Article", pattern: "impl\\s+Summarize\\s+for\\s+Article", message: "Add impl Summarize for Article." },
          { label: "Defines fn summary(&self)", pattern: "fn\\s+summary\\s*\\(\\s*&self\\s*\\)", message: "Define fn summary(&self) -> String." }
        ]
      },
      {
        id: "rs-arc-mutex",
        level: "professional",
        category: "Concurrency & Async",
        title: "Shared Counter with Arc<Mutex<i32>>",
        difficulty: "intermediate",
        fileName: "counter.rs",
        summary: "Create thread-safe shared state using Arc and Mutex.",
        prompt: "Create a function new_counter() -> Arc<Mutex<i32>> returning Arc::new(Mutex::new(0)).",
        starterCode: "use std::sync::{Arc, Mutex};\n\npub fn new_counter() -> Arc<Mutex<i32>> {\n    // TODO: Arc::new(Mutex::new(0))\n    todo!()\n}\n",
        solution: "use std::sync::{Arc, Mutex};\n\npub fn new_counter() -> Arc<Mutex<i32>> {\n    Arc::new(Mutex::new(0))\n}\n",
        hints: ["Return Arc::new(Mutex::new(0))."],
        checks: [
          { label: "Calls Arc::new(Mutex::new(", pattern: "Arc::new\\s*\\(\\s*Mutex::new\\s*\\(", message: "Wrap Mutex::new(0) inside Arc::new(...)." }
        ]
      },
      {
        id: "rs-lifetime-longest",
        level: "expert",
        category: "Systems & FFI",
        title: "Lifetime Annotation (longest)",
        difficulty: "advanced",
        fileName: "lifetimes.rs",
        summary: "Relate input and output reference lifetimes with 'a.",
        prompt: "Implement pub fn longest<'a>(x: &'a str, y: &'a str) -> &'a str returning the longer slice.",
        starterCode: "// TODO: pub fn longest<'a>(x: &'a str, y: &'a str) -> &'a str\n",
        solution: "pub fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() >= y.len() { x } else { y }\n}\n",
        hints: ["Declare <'a> after the function name and annotate x, y, and the return type."],
        checks: [
          { label: "Declares lifetime parameter <'a>", pattern: "fn\\s+longest\\s*<\\s*'a\\s*>", message: "Add <'a> lifetime parameter." },
          { label: "Annotates &'a str parameters", pattern: "&'a\\s+str", message: "Use &'a str." }
        ]
      }
    ],
    quiz: [
      {
        id: "rs-q-borrow",
        level: "beginner",
        topic: "Ownership",
        question: "How many mutable references (&mut T) can exist to the same value in the same scope?",
        options: ["Unlimited", "At most one", "Exactly two", "Zero"],
        answer: 1,
        explanation: "Rust's borrow checker enforces at most one mutable reference (or any number of immutable references) to prevent data races."
      },
      {
        id: "rs-q-question-mark",
        level: "intermediate",
        topic: "Error Handling",
        question: "What does the ? operator do on an Err(e) value inside a function returning Result?",
        options: ["Panics immediately", "Returns Err(e) early to the caller", "Ignores the error", "Converts it to null"],
        answer: 1,
        explanation: "? unwraps Ok(v) or returns Err(e) early from the enclosing function."
      },
      {
        id: "rs-q-trait",
        level: "advanced",
        topic: "Traits",
        question: "What is the closest Java equivalent to a Rust trait?",
        options: ["Package", "Interface", "Primitive int", "Comment"],
        answer: 1,
        explanation: "Traits define shared method contracts, much like Java interfaces."
      },
      {
        id: "rs-q-arc",
        level: "professional",
        topic: "Concurrency",
        question: "Why is Arc<Mutex<T>> used instead of Rc<RefCell<T>> across threads?",
        options: [
          "Arc uses atomic reference counting and is Send + Sync",
          "Rc is only for strings",
          "Mutex disables the borrow checker",
          "Arc avoids all heap allocation"
        ],
        answer: 0,
        explanation: "Arc uses atomic counters safe for multithreading, whereas Rc is single-threaded only."
      },
      {
        id: "rs-q-lifetime",
        level: "expert",
        topic: "Lifetimes",
        question: "What do lifetime annotations ('a) actually change at runtime?",
        options: [
          "They extend how long values stay on the heap",
          "Nothing — they are compile-time hints for the borrow checker",
          "They trigger garbage collection",
          "They allocate memory on the stack"
        ],
        answer: 1,
        explanation: "Lifetimes are erased at compile time; they only describe relationships between borrows."
      }
    ]
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    badge: "🟨",
    ext: ".js",
    tagline: "Modern • Async • Full-Stack",
    description: "Starter workspace covering ES6+, Closures, Promises/Async, DOM, Node.js, and Architecture.",
    manual: [
      {
        id: "js-async",
        level: "beginner",
        category: "Fundamentals",
        title: "const/let, Arrow Functions & async/await",
        readTime: "4 min",
        overview: "Use const by default, let when reassigning, and async/await for readable asynchronous code.",
        sections: [
          {
            heading: "Modern Array Pipelines",
            body: "Chain filter, map, and reduce instead of mutating arrays in place.",
            code: "const activeNames = users\n  .filter(u => u.active)\n  .map(u => u.name);"
          }
        ],
        videos: [
          { title: "Modern JavaScript Crash Course", url: "https://www.youtube.com/results?search_query=modern+javascript+async+await" }
        ]
      },
      {
        id: "js-inter-promises",
        level: "intermediate",
        category: "Async & Event Loop",
        title: "Promises & Promise.all",
        readTime: "5 min",
        overview: "Run independent async operations concurrently with Promise.all instead of awaiting them one by one.",
        sections: [
          {
            heading: "Concurrent Fetch",
            body: "Use Promise.all to avoid sequential waterfalls.",
            code: "const [user, posts] = await Promise.all([\n  fetchUser(id),\n  fetchPosts(id)\n]);"
          }
        ],
        videos: [
          { title: "JavaScript Event Loop Explained", url: "https://www.youtube.com/results?search_query=javascript+event+loop+promises" }
        ]
      },
      {
        id: "js-adv-closures",
        level: "advanced",
        category: "Language Internals",
        title: "Closures, Prototypes & Modules",
        readTime: "5 min",
        overview: "A closure lets an inner function retain access to variables from its outer scope even after the outer function returns.",
        sections: [
          {
            heading: "Private State with Closures",
            body: "Encapsulate state without exposing it on an object.",
            code: "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}"
          }
        ],
        videos: [
          { title: "JavaScript Closures Explained", url: "https://www.youtube.com/results?search_query=javascript+closures+explained" }
        ]
      },
      {
        id: "js-pro-testing",
        level: "professional",
        category: "Architecture & Testing",
        title: "AbortController, Error Handling & Vitest",
        readTime: "5 min",
        overview: "Always add timeouts to fetch() calls using AbortController and test behavior with fast unit tests.",
        sections: [
          {
            heading: "Fetch with Timeout",
            body: "Pass AbortSignal.timeout(3000) to avoid hanging requests.",
            code: "const res = await fetch(url, { signal: AbortSignal.timeout(3000) });"
          }
        ],
        videos: [
          { title: "Modern JS Error Handling & Testing", url: "https://www.youtube.com/results?search_query=javascript+abortcontroller+fetch+timeout" }
        ]
      },
      {
        id: "js-exp-perf",
        level: "expert",
        category: "Performance & Runtime",
        title: "Microtasks, Memory Leaks & Workers",
        readTime: "5 min",
        overview: "Promise callbacks run in the microtask queue before setTimeout macrotasks. Offload heavy CPU work to Web Workers or Node worker_threads.",
        sections: [
          {
            heading: "Event Loop Ordering",
            body: "Synchronous code runs first, then all microtasks (Promises), then the next macrotask (setTimeout).",
            code: "console.log('1');\nsetTimeout(() => console.log('3'), 0);\nPromise.resolve().then(() => console.log('2'));"
          }
        ],
        videos: [
          { title: "JS Microtasks vs Macrotasks", url: "https://www.youtube.com/results?search_query=javascript+microtasks+macrotasks" }
        ]
      }
    ],
    lessons: [
      {
        id: "js-filter-names",
        level: "beginner",
        category: "Fundamentals",
        title: "Filter & Map Active Users",
        difficulty: "beginner",
        fileName: "users.js",
        summary: "Transform arrays declaratively with .filter() and .map().",
        prompt: "Implement getActiveNames(users) returning an array of user.name for users where user.active is true.",
        starterCode: "function getActiveNames(users) {\n  // TODO: users.filter(...).map(...)\n  return [];\n}\n",
        solution: "function getActiveNames(users) {\n  return users.filter(u => u.active).map(u => u.name);\n}\n",
        hints: ["Chain .filter(u => u.active).map(u => u.name)."],
        checks: [
          { label: "Calls .filter(", pattern: "\\.filter\\s*\\(", message: "Use .filter()." },
          { label: "Calls .map(", pattern: "\\.map\\s*\\(", message: "Use .map()." }
        ]
      },
      {
        id: "js-promise-all",
        level: "intermediate",
        category: "Async & Event Loop",
        title: "Concurrent Fetch (Promise.all)",
        difficulty: "intermediate",
        fileName: "fetch.js",
        summary: "Avoid sequential await waterfalls using Promise.all.",
        prompt: "Implement async function loadAll(urls) returning await Promise.all(urls.map(u => fetch(u))).",
        starterCode: "async function loadAll(urls) {\n  // TODO: return await Promise.all(...)\n}\n",
        solution: "async function loadAll(urls) {\n  return await Promise.all(urls.map(u => fetch(u)));\n}\n",
        hints: ["Use Promise.all(urls.map(u => fetch(u)))."],
        checks: [
          { label: "Uses Promise.all(", pattern: "Promise\\.all\\s*\\(", message: "Use Promise.all(...)." },
          { label: "Uses await", pattern: "\\bawait\\b", message: "Await the Promise.all call." }
        ]
      },
      {
        id: "js-closure-counter",
        level: "advanced",
        category: "Language Internals",
        title: "Counter Closure",
        difficulty: "intermediate",
        fileName: "counter.js",
        summary: "Encapsulate private state inside a closure.",
        prompt: "Implement createCounter() with let count = 0 returning an arrow function () => ++count.",
        starterCode: "function createCounter() {\n  // TODO: let count = 0; return () => ++count;\n}\n",
        solution: "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\n",
        hints: ["Declare let count = 0 and return () => ++count."],
        checks: [
          { label: "Declares let count = 0", pattern: "let\\s+count\\s*=\\s*0", message: "Initialize let count = 0." },
          { label: "Returns a closure function", pattern: "return\\s*\\(\\s*\\)\\s*=>", message: "Return an arrow function closure." }
        ]
      },
      {
        id: "js-fetch-timeout",
        level: "professional",
        category: "Architecture & Testing",
        title: "Fetch with AbortSignal.timeout",
        difficulty: "intermediate",
        fileName: "http.js",
        summary: "Protect outgoing fetch calls with explicit timeouts.",
        prompt: "Implement async function safeFetch(url) calling fetch(url, { signal: AbortSignal.timeout(3000) }).",
        starterCode: "async function safeFetch(url) {\n  // TODO: fetch(url, { signal: AbortSignal.timeout(3000) })\n}\n",
        solution: "async function safeFetch(url) {\n  return await fetch(url, { signal: AbortSignal.timeout(3000) });\n}\n",
        hints: ["Pass { signal: AbortSignal.timeout(3000) } as the second argument to fetch()."],
        checks: [
          { label: "Uses AbortSignal.timeout(", pattern: "AbortSignal\\.timeout\\s*\\(", message: "Use AbortSignal.timeout(3000)." },
          { label: "Calls fetch(", pattern: "fetch\\s*\\(", message: "Call fetch(url, ...)." }
        ]
      },
      {
        id: "js-microtask-demo",
        level: "expert",
        category: "Performance & Runtime",
        title: "Schedule a Microtask",
        difficulty: "advanced",
        fileName: "microtask.js",
        summary: "Schedule work in the microtask queue before macrotasks.",
        prompt: "Implement deferMicrotask(fn) calling queueMicrotask(fn).",
        starterCode: "function deferMicrotask(fn) {\n  // TODO: queueMicrotask(fn)\n}\n",
        solution: "function deferMicrotask(fn) {\n  queueMicrotask(fn);\n}\n",
        hints: ["Call queueMicrotask(fn)."],
        checks: [
          { label: "Calls queueMicrotask(", pattern: "queueMicrotask\\s*\\(", message: "Use queueMicrotask(fn)." }
        ]
      }
    ],
    quiz: [
      {
        id: "js-q-const",
        level: "beginner",
        topic: "Fundamentals",
        question: "What does const guarantee in JavaScript?",
        options: [
          "The object contents are deeply immutable",
          "The variable binding cannot be reassigned",
          "The variable is hoisted with undefined",
          "The code runs on a background thread"
        ],
        answer: 1,
        explanation: "const prevents reassignment of the variable binding itself; objects/arrays referenced by it can still be mutated."
      },
      {
        id: "js-q-promise-all",
        level: "intermediate",
        topic: "Async",
        question: "Why use Promise.all([a(), b()]) instead of awaiting a() then b()?",
        options: ["To run independent promises concurrently", "To make errors disappear", "To sort arrays", "To avoid JSON"],
        answer: 0,
        explanation: "Promise.all executes independent async operations in parallel rather than sequentially."
      },
      {
        id: "js-q-closure",
        level: "advanced",
        topic: "Internals",
        question: "What is a closure in JavaScript?",
        options: [
          "A syntax error",
          "A function bundled with references to its lexical outer scope",
          "A CSS layout mode",
          "A built-in HTTP server"
        ],
        answer: 1,
        explanation: "Closures allow inner functions to remember and access variables from their outer scope."
      },
      {
        id: "js-q-timeout",
        level: "professional",
        topic: "HTTP",
        question: "Which built-in API attaches a timeout signal to fetch()?",
        options: ["AbortSignal.timeout()", "Math.random()", "JSON.parse()", "Date.now()"],
        answer: 0,
        explanation: "AbortSignal.timeout(ms) cancels fetch() automatically after the specified duration."
      },
      {
        id: "js-q-microtask",
        level: "expert",
        topic: "Event Loop",
        question: "Which callback runs first after synchronous code finishes?",
        options: ["setTimeout(fn, 0)", "Promise.resolve().then(fn)", "setInterval(fn, 0)", "Both at random"],
        answer: 1,
        explanation: "Microtasks (Promises/queueMicrotask) always drain before the next macrotask (setTimeout)."
      }
    ]
  },
  c: {
    id: "c",
    name: "C",
    badge: "⚙️",
    ext: ".c",
    tagline: "Low-Level • Pointers • Control",
    description: "C workspace covering Pointers, Memory Layout, Structs, POSIX, and Systems Programming.",
    manual: [
      {
        id: "c-pointers",
        level: "beginner",
        category: "Fundamentals",
        title: "Pointers, Addresses & Dereferencing",
        readTime: "5 min",
        overview: "A pointer stores a memory address. Use & to take an address and * to dereference it.",
        sections: [
          {
            heading: "Swap via Pointers",
            body: "Pass pointers to mutate caller variables in C.",
            code: "void swap(int *a, int *b) {\n    int tmp = *a;\n    *a = *b;\n    *b = tmp;\n}"
          }
        ],
        videos: [
          { title: "C Pointers Explained", url: "https://www.youtube.com/results?search_query=c+pointers+explained+clearly" }
        ]
      },
      {
        id: "c-inter-memory",
        level: "intermediate",
        category: "Memory Management",
        title: "malloc, calloc & free",
        readTime: "5 min",
        overview: "Every heap allocation with malloc/calloc must be matched with exactly one free() to prevent leaks and double-frees.",
        sections: [
          {
            heading: "Always Check for NULL",
            body: "malloc returns NULL if allocation fails. Always check before dereferencing.",
            code: "int *buf = malloc(n * sizeof(int));\nif (!buf) return -1;\n/* use buf */\nfree(buf);"
          }
        ],
        videos: [
          { title: "C Dynamic Memory Allocation", url: "https://www.youtube.com/results?search_query=c+malloc+free+tutorial" }
        ]
      },
      {
        id: "c-adv-structs",
        level: "advanced",
        category: "Data Structures",
        title: "Structs, typedef & Function Pointers",
        readTime: "5 min",
        overview: "Group related fields with struct and pass behavior dynamically using function pointers.",
        sections: [
          {
            heading: "Callback Pattern in C",
            body: "Function pointers enable qsort comparators and event callbacks.",
            code: "typedef int (*Op)(int, int);\nint apply(Op fn, int a, int b) { return fn(a, b); }"
          }
        ],
        videos: [
          { title: "C Function Pointers", url: "https://www.youtube.com/results?search_query=c+function+pointers+explained" }
        ]
      },
      {
        id: "c-pro-posix",
        level: "professional",
        category: "Systems Programming",
        title: "POSIX File I/O & Error Handling (errno)",
        readTime: "5 min",
        overview: "Check return codes on every syscall and inspect errno via perror/strerror.",
        sections: [
          {
            heading: "Safe File Open",
            body: "Always verify fopen() succeeded and fclose() when done.",
            code: "FILE *f = fopen(path, \"r\");\nif (!f) { perror(\"fopen\"); return -1; }\nfclose(f);"
          }
        ],
        videos: [
          { title: "POSIX File I/O in C", url: "https://www.youtube.com/results?search_query=c+posix+file+io+errno" }
        ]
      },
      {
        id: "c-exp-ub",
        level: "expert",
        category: "Performance & Safety",
        title: "Undefined Behavior & Sanitizers",
        readTime: "5 min",
        overview: "Compile with -Wall -Wextra -Werror and run tests under AddressSanitizer (-fsanitize=address,undefined) to catch memory bugs early.",
        sections: [
          {
            heading: "Catching Bugs with ASan",
            body: "AddressSanitizer detects buffer overflows and use-after-free bugs immediately.",
            code: "cc -g -O1 -Wall -Wextra -fsanitize=address,undefined main.c -o app"
          }
        ],
        videos: [
          { title: "AddressSanitizer & UBSan in C", url: "https://www.youtube.com/results?search_query=addresssanitizer+ubsan+c+tutorial" }
        ]
      }
    ],
    lessons: [
      {
        id: "c-swap",
        level: "beginner",
        category: "Fundamentals",
        title: "Swap Two Integers with Pointers",
        difficulty: "beginner",
        fileName: "swap.c",
        summary: "Use pointer dereferencing to swap values in place.",
        prompt: "Implement void swap(int *a, int *b) using a temporary int.",
        starterCode: "void swap(int *a, int *b) {\n    // TODO: swap *a and *b\n}\n",
        solution: "void swap(int *a, int *b) {\n    int tmp = *a;\n    *a = *b;\n    *b = tmp;\n}\n",
        hints: ["Save *a into int tmp, assign *a = *b, then *b = tmp."],
        checks: [
          { label: "Declares swap(int *a, int *b)", pattern: "void\\s+swap\\s*\\(\\s*int\\s*\\*a\\s*,\\s*int\\s*\\*b\\s*\\)", message: "Keep void swap(int *a, int *b)." },
          { label: "Dereferences *a and *b", pattern: "\\*a[\\s\\S]*?\\*b", message: "Dereference both pointers." }
        ]
      }
    ],
    quiz: [
      {
        id: "c-q-ptr",
        level: "beginner",
        topic: "Pointers",
        question: "Which operator gets the memory address of a variable in C?",
        options: ["*", "&", "->", "::"],
        answer: 1,
        explanation: "& is the address-of operator; * dereferences a pointer."
      }
    ]
  },
  cpp: {
    id: "cpp",
    name: "C++",
    badge: "🔷",
    ext: ".cpp",
    tagline: "Modern C++ • RAII • Performance",
    description: "C++ workspace covering Smart Pointers, RAII, Templates, STL, Move Semantics, and Concurrency.",
    manual: [
      {
        id: "cpp-raii",
        level: "beginner",
        category: "Modern C++",
        title: "RAII & Smart Pointers",
        readTime: "5 min",
        overview: "In modern C++, avoid manual new/delete. Use std::unique_ptr and std::shared_ptr so memory is released automatically.",
        sections: [
          {
            heading: "Prefer std::make_unique",
            body: "std::unique_ptr expresses exclusive ownership with zero runtime overhead.",
            code: "#include <memory>\nauto ptr = std::make_unique<int>(42);"
          }
        ],
        videos: [
          { title: "Modern C++ Smart Pointers", url: "https://www.youtube.com/results?search_query=cpp+unique_ptr+raii+tutorial" }
        ]
      },
      {
        id: "cpp-inter-stl",
        level: "intermediate",
        category: "STL & Algorithms",
        title: "std::vector, Maps & Ranges",
        readTime: "5 min",
        overview: "Prefer std::vector by default and iterate with const auto& to avoid accidental copies.",
        sections: [
          {
            heading: "Range-Based For Loops",
            body: "Use const auto& when reading elements.",
            code: "for (const auto& item : items) {\n    std::cout << item << '\\n';\n}"
          }
        ],
        videos: [
          { title: "C++ STL Essentials", url: "https://www.youtube.com/results?search_query=cpp+stl+vector+map+tutorial" }
        ]
      },
      {
        id: "cpp-adv-move",
        level: "advanced",
        category: "Performance",
        title: "Move Semantics & std::move",
        readTime: "5 min",
        overview: "Transfer ownership of heavy buffers instead of copying using rvalue references and std::move.",
        sections: [
          {
            heading: "Moving a Vector",
            body: "std::move casts an lvalue to an rvalue reference, allowing zero-copy transfer.",
            code: "std::vector<int> a = {1, 2, 3};\nstd::vector<int> b = std::move(a);"
          }
        ],
        videos: [
          { title: "C++ Move Semantics Explained", url: "https://www.youtube.com/results?search_query=cpp+move+semantics+explained" }
        ]
      },
      {
        id: "cpp-pro-concurrency",
        level: "professional",
        category: "Concurrency",
        title: "std::jthread, mutex & lock_guard",
        readTime: "5 min",
        overview: "Protect shared data with std::lock_guard or std::scoped_lock and prefer std::jthread (C++20) for automatic joining.",
        sections: [
          {
            heading: "RAII Locking",
            body: "std::lock_guard unlocks the mutex automatically when leaving scope.",
            code: "std::lock_guard<std::mutex> lock(mtx);\ncounter++;"
          }
        ],
        videos: [
          { title: "Modern C++ Concurrency", url: "https://www.youtube.com/results?search_query=cpp+jthread+mutex+lock_guard" }
        ]
      },
      {
        id: "cpp-exp-concepts",
        level: "expert",
        category: "Templates & C++20",
        title: "Templates, Concepts & constexpr",
        readTime: "5 min",
        overview: "C++20 concepts constrain templates with clear compiler errors; constexpr moves work to compile time.",
        sections: [
          {
            heading: "Compile-Time Evaluation",
            body: "Mark pure helper functions constexpr so they can be evaluated at compile time.",
            code: "constexpr int square(int x) { return x * x; }"
          }
        ],
        videos: [
          { title: "C++20 Concepts Explained", url: "https://www.youtube.com/results?search_query=cpp20+concepts+constexpr" }
        ]
      }
    ],
    lessons: [
      {
        id: "cpp-unique-ptr",
        level: "beginner",
        category: "Modern C++",
        title: "Create a std::unique_ptr",
        difficulty: "beginner",
        fileName: "main.cpp",
        summary: "Allocate heap objects safely using std::make_unique.",
        prompt: "Implement make_value(int v) returning std::unique_ptr<int> via std::make_unique<int>(v).",
        starterCode: "#include <memory>\n\nstd::unique_ptr<int> make_value(int v) {\n    // TODO: return std::make_unique<int>(v);\n    return nullptr;\n}\n",
        solution: "#include <memory>\n\nstd::unique_ptr<int> make_value(int v) {\n    return std::make_unique<int>(v);\n}\n",
        hints: ["Use return std::make_unique<int>(v);."],
        checks: [
          { label: "Uses std::make_unique<int>", pattern: "std::make_unique\\s*<\\s*int\\s*>", message: "Call std::make_unique<int>(v)." }
        ]
      }
    ],
    quiz: [
      {
        id: "cpp-q-raii",
        level: "beginner",
        topic: "Modern C++",
        question: "Which smart pointer represents exclusive ownership of a heap object in C++?",
        options: ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "raw pointer"],
        answer: 0,
        explanation: "std::unique_ptr enforces sole ownership and frees the resource automatically when it goes out of scope."
      }
    ]
  },
  csharp: {
    id: "csharp",
    name: "C#",
    badge: "🟣",
    ext: ".cs",
    tagline: ".NET • LINQ • Enterprise",
    description: "C# workspace covering Syntax, LINQ, async/await, Records, EF Core, and ASP.NET.",
    manual: [
      {
        id: "cs-linq",
        level: "beginner",
        category: "Core .NET",
        title: "LINQ & Records in C#",
        readTime: "4 min",
        overview: "LINQ brings declarative queries (Where, Select, Sum) directly into C#, much like Java Streams.",
        sections: [
          {
            heading: "Querying with LINQ",
            body: "Chain Where and Select with lambda expressions.",
            code: "var activeNames = users\n    .Where(u => u.IsActive)\n    .Select(u => u.Name)\n    .ToList();"
          }
        ],
        videos: [
          { title: "C# LINQ Tutorial", url: "https://www.youtube.com/results?search_query=csharp+linq+tutorial" }
        ]
      },
      {
        id: "cs-inter-records",
        level: "intermediate",
        category: "Modern C#",
        title: "Records, Pattern Matching & Nullable Types",
        readTime: "5 min",
        overview: "Use C# records for immutable DTOs and enable nullable reference types to catch null bugs at compile time.",
        sections: [
          {
            heading: "Concise Immutable Records",
            body: "Records generate value equality and deconstruction automatically.",
            code: "public record Money(decimal Amount, string Currency);"
          }
        ],
        videos: [
          { title: "C# Records & Pattern Matching", url: "https://www.youtube.com/results?search_query=csharp+records+pattern+matching" }
        ]
      },
      {
        id: "cs-adv-async",
        level: "advanced",
        category: "Async & Concurrency",
        title: "async/await, Task.WhenAll & CancellationToken",
        readTime: "5 min",
        overview: "Pass CancellationToken through async APIs and run independent tasks concurrently with Task.WhenAll.",
        sections: [
          {
            heading: "Concurrent Tasks",
            body: "Avoid sequential awaits for independent I/O calls.",
            code: "var results = await Task.WhenAll(fetchA(), fetchB());"
          }
        ],
        videos: [
          { title: "C# Async Await Best Practices", url: "https://www.youtube.com/results?search_query=csharp+async+await+task+whenall" }
        ]
      },
      {
        id: "cs-pro-di",
        level: "professional",
        category: "ASP.NET & Architecture",
        title: "Dependency Injection & Minimal APIs",
        readTime: "5 min",
        overview: "ASP.NET Core includes built-in DI lifetimes (Transient, Scoped, Singleton) and clean Minimal API endpoints.",
        sections: [
          {
            heading: "Minimal API Endpoint",
            body: "Map typed HTTP routes cleanly in Program.cs.",
            code: "app.MapGet(\"/health\", () => Results.Ok(new { status = \"ok\" }));"
          }
        ],
        videos: [
          { title: "ASP.NET Core Minimal APIs & DI", url: "https://www.youtube.com/results?search_query=aspnet+core+minimal+api+di" }
        ]
      },
      {
        id: "cs-exp-span",
        level: "expert",
        category: "Performance",
        title: "Span<T>, Memory<T> & Zero-Allocation Parsing",
        readTime: "5 min",
        overview: "Use Span<T> and ReadOnlySpan<char> to slice arrays and strings without heap allocations.",
        sections: [
          {
            heading: "Slicing Without Allocation",
            body: "ReadOnlySpan<char>.Slice avoids creating intermediate substring objects.",
            code: "ReadOnlySpan<char> span = \"2026-12-21\".AsSpan();\nvar year = span.Slice(0, 4);"
          }
        ],
        videos: [
          { title: "C# Span<T> Explained", url: "https://www.youtube.com/results?search_query=csharp+span+memory+zero+allocation" }
        ]
      }
    ],
    lessons: [
      {
        id: "cs-linq-filter",
        level: "beginner",
        category: "Core .NET",
        title: "Filter Even Numbers with LINQ",
        difficulty: "beginner",
        fileName: "Program.cs",
        summary: "Use Where() and Sum() from System.Linq.",
        prompt: "Implement SumEvens(IEnumerable<int> nums) using nums.Where(n => n % 2 == 0).Sum().",
        starterCode: "using System.Linq;\nusing System.Collections.Generic;\n\npublic class Stats {\n    public static int SumEvens(IEnumerable<int> nums) {\n        // TODO: use Where and Sum\n        return 0;\n    }\n}\n",
        solution: "using System.Linq;\nusing System.Collections.Generic;\n\npublic class Stats {\n    public static int SumEvens(IEnumerable<int> nums) {\n        return nums.Where(n => n % 2 == 0).Sum();\n    }\n}\n",
        hints: ["Chain .Where(n => n % 2 == 0).Sum()."],
        checks: [
          { label: "Calls .Where(", pattern: "\\.Where\\s*\\(", message: "Use .Where()." },
          { label: "Calls .Sum()", pattern: "\\.Sum\\s*\\(\\s*\\)", message: "Finish with .Sum()." }
        ]
      }
    ],
    quiz: [
      {
        id: "cs-q-linq",
        level: "beginner",
        topic: "LINQ",
        question: "Which LINQ method filters elements matching a predicate in C#?",
        options: ["Select", "Where", "GroupBy", "OrderBy"],
        answer: 1,
        explanation: "Where filters elements (like Java's .filter()); Select transforms them (like Java's .map())."
      }
    ]
  }
};
