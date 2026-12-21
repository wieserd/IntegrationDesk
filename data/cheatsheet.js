window.JAVA_DOJO_CHEATSHEET = [
  {
    title: "Collections Quick Matrix",
    rows: [
      ["ArrayList", "Ordered, duplicates OK, O(1) index read, O(n) insert middle"],
      ["LinkedList", "Ordered, duplicates OK, O(1) head/tail insert, O(n) index read"],
      ["HashSet", "Unique items, unordered, O(1) avg add/contains"],
      ["TreeSet", "Unique items, sorted, O(log n) add/contains"],
      ["HashMap", "Key→Value, unordered, O(1) avg lookup"],
      ["TreeMap", "Key→Value, sorted keys, O(log n) lookup"]
    ]
  },
  {
    title: "Stream Operations",
    rows: [
      ["filter(pred)", "Intermediate — keeps elements matching predicate"],
      ["map(fn)", "Intermediate — transforms each element 1→1"],
      ["flatMap(fn)", "Intermediate — flattens nested streams"],
      ["sorted()", "Intermediate — sorts elements"],
      ["collect(collector)", "Terminal — reduces to List, Map, Set, etc."],
      ["groupingBy(fn)", "Collector — groups elements into Map<K, List<V>>"]
    ]
  },
  {
    title: "Design Patterns: When to Use What",
    rows: [
      ["Singleton", "Exactly one shared instance across the app"],
      ["Builder", "Many optional fields or immutable object construction"],
      ["Factory Method", "Subclasses decide which concrete object to create"],
      ["Adapter", "Wrap an incompatible API to match an expected interface"],
      ["Decorator", "Layer extra behavior without subclass explosion"],
      ["Strategy", "Swap algorithms at runtime via an interface"],
      ["Observer", "Notify multiple listeners when an event occurs"],
      ["Command", "Encapsulate actions as objects (queue, undo, log)"]
    ]
  },
  {
    title: "Concurrency & JVM Essentials",
    rows: [
      ["newVirtualThreadPerTaskExecutor()", "Java 21+ lightweight threads for blocking I/O"],
      ["CompletableFuture.supplyAsync()", "Run async computation returning a value"],
      ["synchronized (lock)", "Mutual exclusion on a monitor lock"],
      ["volatile", "Guarantees visibility across threads (not atomicity)"],
      ["-XX:MaxRAMPercentage=75.0", "Container-aware heap sizing inside Docker"],
      ["-Xlog:gc", "Inspect Garbage Collection pauses and activity"]
    ]
  }
];

window.DOJO_CHEATSHEETS = {
  java: window.JAVA_DOJO_CHEATSHEET,
  python: [
    {
      title: "Python Core Syntax & Idioms",
      rows: [
        ["[x*2 for x in nums if x>0]", "List comprehension with filter"],
        ["with open(p) as f:", "Context manager (auto-closes file)"],
        ["@dataclass(frozen=True)", "Immutable value object"],
        ["await asyncio.gather(...)", "Concurrent I/O coroutines"],
        ["ProcessPoolExecutor", "Parallel CPU-bound work (bypasses GIL)"]
      ]
    }
  ],
  rust: [
    {
      title: "Rust Ownership & Types",
      rows: [
        ["&T / &mut T", "Immutable borrow / exclusive mutable borrow"],
        ["Option<T>", "Some(v) or None (no null)"],
        ["Result<T, E>", "Ok(v) or Err(e) (explicit errors)"],
        ["?", "Propagate Err/None to caller"],
        ["match x { ... }", "Exhaustive pattern matching"]
      ]
    }
  ],
  javascript: [
    {
      title: "Modern JavaScript (ES6+)",
      rows: [
        ["const / let", "Block-scoped variables (prefer const)"],
        ["arr.filter().map()", "Immutable array pipelines"],
        ["async / await", "Readable Promise syntax"],
        ["Promise.all([...])", "Run independent promises concurrently"],
        ["a ?? b", "Nullish coalescing fallback"]
      ]
    }
  ],
  c: [
    {
      title: "C Pointers & Memory",
      rows: [
        ["&x", "Address of variable x"],
        ["*ptr", "Dereference pointer ptr"],
        ["malloc / free", "Manual heap allocation & release"],
        ["sizeof(T)", "Size of type T in bytes"],
        ["const char *", "Read-only string pointer"]
      ]
    }
  ],
  cpp: [
    {
      title: "Modern C++ Essentials",
      rows: [
        ["std::make_unique<T>()", "Exclusive-ownership smart pointer"],
        ["std::make_shared<T>()", "Reference-counted smart pointer"],
        ["std::vector<T>", "Dynamic contiguous array"],
        ["const auto& x", "Avoid unnecessary copies in loops"],
        ["RAII", "Bind resource lifetime to object scope"]
      ]
    }
  ],
  csharp: [
    {
      title: "C# & .NET Essentials",
      rows: [
        [".Where(pred)", "Filter elements (like Java filter)"],
        [".Select(fn)", "Transform elements (like Java map)"],
        ["record Money(...)", "Immutable value object"],
        ["async Task<T>", "Asynchronous method signature"],
        ["using var res = ...", "Dispose resource automatically"]
      ]
    }
  ]
};
