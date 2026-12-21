window.JAVA_DOJO_MANUAL = [
  {
    id: "adv-architecture",
    level: "advanced",
    category: "Software Architecture",
    title: "SOLID Principles & Clean Architecture",
    readTime: "6 min",
    overview: "SOLID keeps growing codebases modular and testable: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.",
    sections: [
      {
        heading: "Dependency Inversion in Practice",
        body: "High-level business logic should depend on interfaces, not concrete database or HTTP clients.",
        code: "public class OrderService {\n    private final OrderRepository repo;\n    public OrderService(OrderRepository repo) { this.repo = repo; }\n}"
      }
    ],
    videos: [
      { title: "SOLID Principles in Java", url: "https://www.youtube.com/results?search_query=solid+principles+in+java" }
    ]
  },
  {
    id: "adv-persistence",
    level: "advanced",
    category: "Database & Persistence",
    title: "JDBC, Transactions & PreparedStatements",
    readTime: "5 min",
    overview: "Always use parameterized PreparedStatements to prevent SQL injection, and wrap multi-step writes in explicit transactions.",
    sections: [
      {
        heading: "Safe Parameterized Queries",
        body: "Never concatenate user input into SQL strings.",
        code: "try (var ps = conn.prepareStatement(\"SELECT * FROM users WHERE email = ?\")) {\n    ps.setString(1, email);\n    try (var rs = ps.executeQuery()) { /* map row */ }\n}"
      }
    ],
    videos: [
      { title: "Java JDBC PreparedStatement Tutorial", url: "https://www.youtube.com/results?search_query=java+jdbc+preparedstatement+transactions" }
    ]
  },
  {
    id: "pro-testing",
    level: "professional",
    category: "Testing & QA",
    title: "JUnit 5 & Mockito Essentials",
    readTime: "5 min",
    overview: "Structure tests with Arrange-Act-Assert, isolate external dependencies with mocks, and test edge cases alongside happy paths.",
    sections: [
      {
        heading: "Arrange, Act, Assert",
        body: "Keep unit tests fast, deterministic, and focused on a single behavior.",
        code: "@Test\nvoid rejectsNegativeDeposit() {\n    var account = new BankAccount(\"Ada\", 100.0);\n    assertThrows(IllegalArgumentException.class, () -> account.deposit(-5));\n}"
      }
    ],
    videos: [
      { title: "JUnit 5 & Mockito Crash Course", url: "https://www.youtube.com/results?search_query=junit+5+mockito+tutorial" }
    ]
  },
  {
    id: "pro-concurrency",
    level: "professional",
    category: "Concurrency & Parallelism",
    title: "Executors, CompletableFuture & Virtual Threads",
    readTime: "6 min",
    overview: "Avoid raw Thread management. Use ExecutorService, CompletableFuture pipelines, and Java 21 virtual threads for high-throughput I/O.",
    sections: [
      {
        heading: "Virtual Threads (Java 21+)",
        body: "Virtual threads are lightweight JVM-managed threads that make blocking I/O scale cleanly without complex reactive callbacks.",
        code: "try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    executor.submit(() -> fetchRemoteData());\n}"
      }
    ],
    videos: [
      { title: "Java 21 Virtual Threads Explained", url: "https://www.youtube.com/results?search_query=java+21+virtual+threads+explained" }
    ]
  },
  {
    id: "exp-distributed",
    level: "expert",
    category: "Distributed Systems",
    title: "Resilience: Timeouts, Retries & Circuit Breakers",
    readTime: "6 min",
    overview: "In distributed systems, networks fail. Protect services with strict timeouts, bounded retries with exponential backoff, idempotency keys, and circuit breakers.",
    sections: [
      {
        heading: "Why Every Remote Call Needs a Timeout",
        body: "An unbounded remote call can exhaust every thread in your pool during a downstream slowdown. Combine timeouts with backoff retries and circuit breakers.",
        code: "HttpRequest req = HttpRequest.newBuilder()\n    .uri(URI.create(url))\n    .timeout(Duration.ofSeconds(3))\n    .GET()\n    .build();"
      }
    ],
    videos: [
      { title: "Distributed Systems Resilience Patterns", url: "https://www.youtube.com/results?search_query=circuit+breaker+retry+backoff+java" }
    ]
  },
  {
    id: "exp-devops",
    level: "expert",
    category: "DevOps & Deployment",
    title: "Docker, Observability & JVM Tuning",
    readTime: "5 min",
    overview: "Containerize Java apps with multi-stage Docker builds, emit structured JSON logs with correlation IDs, and expose OpenTelemetry traces and metrics.",
    sections: [
      {
        heading: "Container-Aware JVM",
        body: "Modern JVMs automatically respect container CPU/memory limits. Use -XX:MaxRAMPercentage to size the heap safely inside Docker/Kubernetes.",
        code: "FROM eclipse-temurin:21-jre\nCOPY target/app.jar /app.jar\nENTRYPOINT [\"java\", \"-XX:MaxRAMPercentage=75.0\", \"-jar\", \"/app.jar\"]"
      }
    ],
    videos: [
      { title: "Java in Docker & Kubernetes Best Practices", url: "https://www.youtube.com/results?search_query=java+docker+jvm+tuning+best+practices" }
    ]
  },
  {
    id: "inter-generics",
    level: "intermediate",
    category: "Advanced Language Features",
    title: "Generics & PECS Wildcards",
    readTime: "5 min",
    overview: "Generics give you compile-time type safety without casting. Use bounded wildcards following PECS: Producer Extends, Consumer Super.",
    sections: [
      {
        heading: "Producer Extends, Consumer Super",
        body: "Use List<? extends T> when you only read T values out of a list. Use List<? super T> when you only write T values into a list.",
        code: "double sum(List<? extends Number> nums) {\n    return nums.stream().mapToDouble(Number::doubleValue).sum();\n}"
      }
    ],
    videos: [
      { title: "Java Generics & Wildcards Explained", url: "https://www.youtube.com/results?search_query=java+generics+wildcards+pecs" }
    ]
  },
  {
    id: "inter-jvm",
    level: "intermediate",
    category: "JVM & Runtime Internals",
    title: "Stack, Heap & Garbage Collection",
    readTime: "5 min",
    overview: "Local primitives and object references live on each thread's stack; objects themselves live on the shared heap managed by the Garbage Collector.",
    sections: [
      {
        heading: "Generational GC Mental Model",
        body: "Most objects die young (in Eden/Young Gen). Long-lived objects get promoted to Old Gen. Modern JVMs default to G1GC, with ZGC available for ultra-low pause times.",
        code: "// Run with G1GC (default) and inspect GC logs:\n// java -Xlog:gc -jar app.jar"
      }
    ],
    videos: [
      { title: "JVM Memory & Garbage Collection", url: "https://www.youtube.com/results?search_query=jvm+memory+stack+heap+garbage+collection" }
    ]
  },
  {
    id: "inter-dsa",
    level: "intermediate",
    category: "Data Structures & Algorithms",
    title: "Big-O & Core Data Structures",
    readTime: "5 min",
    overview: "Choose data structures by operation cost: HashMap for O(1) lookup, ArrayDeque for fast stack/queue operations, PriorityQueue for min/max heaps.",
    sections: [
      {
        heading: "Stack & Queue with ArrayDeque",
        body: "Prefer ArrayDeque over the legacy Stack class for LIFO stacks and FIFO queues—it is faster and not needlessly synchronized.",
        code: "Deque<String> stack = new ArrayDeque<>();\nstack.push(\"a\");\nstack.push(\"b\");\nString top = stack.pop(); // \"b\""
      }
    ],
    videos: [
      { title: "Java Data Structures Big-O", url: "https://www.youtube.com/results?search_query=java+data+structures+big+o" }
    ]
  },
  {
    id: "basics-jdk-env",
    level: "beginner",
    category: "Fundamentals",
    title: "JDK, JRE, JVM & Running Code",
    readTime: "4 min",
    overview: "Understand how Java source code (.java) is compiled to bytecode (.class) by javac and executed on any platform by the Java Virtual Machine (JVM).",
    sections: [
      {
        heading: "JDK vs JRE vs JVM",
        body: "The JVM executes bytecode. The JRE provides the JVM plus standard libraries. The JDK (Java Development Kit) includes everything in the JRE plus development tools like javac, javadoc, and jdb.",
        code: "javac Main.java   // compiles source to Main.class bytecode\njava Main         // runs bytecode on the JVM"
      },
      {
        heading: "The main() Entry Point",
        body: "Every standalone Java application starts at public static void main(String[] args). Since Java 21+, preview/instance main simplifies learning.",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java Dojo!\");\n    }\n}"
      }
    ],
    videos: [
      { title: "JDK vs JRE vs JVM Explained", url: "https://www.youtube.com/results?search_query=jdk+vs+jre+vs+jvm+explained" }
    ]
  },
  {
    id: "basics-operators",
    level: "beginner",
    category: "Fundamentals",
    title: "Operators, Casting & Overflow",
    readTime: "4 min",
    overview: "Java supports arithmetic, assignment, comparison, logical, and bitwise operators, plus implicit widening and explicit narrowing type casts.",
    sections: [
      {
        heading: "Integer Division & Casting",
        body: "Dividing two ints truncates the decimal part. Cast one operand to double when you need fractional precision.",
        code: "int a = 5, b = 2;\nSystem.out.println(a / b);           // 2\nSystem.out.println((double) a / b);  // 2.5"
      },
      {
        heading: "Short-Circuit Logic",
        body: "Use && and || so Java stops evaluating as soon as the result is known—crucial for null guards.",
        code: "if (user != null && user.isActive()) {\n    process(user);\n}"
      }
    ],
    videos: [
      { title: "Java Operators & Type Casting", url: "https://www.youtube.com/results?search_query=java+operators+and+type+casting" }
    ]
  },
  {
    id: "basics-arrays-strings",
    level: "beginner",
    category: "Fundamentals",
    title: "Arrays, Strings & StringBuilder",
    readTime: "5 min",
    overview: "Arrays have a fixed length. Strings are immutable—use StringBuilder when concatenating inside loops.",
    sections: [
      {
        heading: "Immutable String vs StringBuilder",
        body: "Repeatedly doing s += part in a loop allocates a new String every iteration. StringBuilder mutates an internal buffer in O(1) amortized time.",
        code: "StringBuilder sb = new StringBuilder();\nfor (String word : words) {\n    sb.append(word).append(\" \");\n}\nString result = sb.toString().trim();"
      }
    ],
    videos: [
      { title: "Java Arrays & StringBuilder", url: "https://www.youtube.com/results?search_query=java+stringbuilder+vs+string" }
    ]
  },
  {
    id: "basics-collections",
    level: "beginner",
    category: "Core Java APIs",
    title: "Collections: List, Set & Map",
    readTime: "5 min",
    overview: "The Java Collections Framework gives you dynamic, type-safe containers: List (ordered), Set (unique), and Map (key-value).",
    sections: [
      {
        heading: "Choosing the Right Container",
        body: "Default to ArrayList for ordered lists, HashSet for unique membership checks, and HashMap for fast key→value lookups.",
        code: "List<String> names = new ArrayList<>(List.of(\"Ada\", \"Linus\"));\nSet<Integer> ids = new HashSet<>();\nMap<String, Integer> scores = new HashMap<>();\nscores.put(\"Ada\", 100);"
      }
    ],
    videos: [
      { title: "Java Collections Framework Tutorial", url: "https://www.youtube.com/results?search_query=java+collections+framework+tutorial" }
    ]
  },
  {
    id: "basics-types",
    category: "Fundamentals",
    title: "Variables & Data Types",
    readTime: "4 min",
    overview: "Java is statically typed: every variable has a declared type checked at compile time. Types fall into two groups: primitives (value stored directly) and reference types (pointers to objects on the heap).",
    sections: [
      {
        heading: "Primitives vs Reference Types",
        body: "Use primitives (int, long, double, boolean, char) for simple values and performance. Use reference types (String, List, Integer) for objects and nullable values. Since Java 10, var infers local variable types from the initializer.",
        code: "int count = 42;\ndouble price = 19.99;\nboolean active = true;\nfinal String currency = \"EUR\"; // cannot be reassigned\nvar greeting = \"Hello, Java\";  // inferred as String"
      },
      {
        heading: "Common Mistakes",
        body: "Using == to compare Strings checks reference identity, not text content. Always use .equals() for String and object comparison. Also avoid float/double for exact money calculations—prefer BigDecimal in production code.",
        code: "String a = new String(\"hi\");\nString b = new String(\"hi\");\nSystem.out.println(a == b);      // false!\nSystem.out.println(a.equals(b)); // true"
      }
    ],
    videos: [
      { title: "Java Variables & Data Types (Bro Code)", url: "https://www.youtube.com/results?search_query=java+variables+and+data+types" }
    ]
  },
  {
    id: "basics-control-flow",
    category: "Fundamentals",
    title: "Control Flow & Switch Expressions",
    readTime: "4 min",
    overview: "Control flow steers execution with if/else, modern switch expressions, and loops (for, enhanced for-each, while).",
    sections: [
      {
        heading: "Modern Switch Expressions (Java 14+)",
        body: "Arrow syntax (->) avoids accidental fall-through and lets switch return a value directly.",
        code: "String label = switch (status) {\n    case 200 -> \"OK\";\n    case 404 -> \"Not Found\";\n    default  -> \"Error: \" + status;\n};"
      },
      {
        heading: "Enhanced For-Each Loop",
        body: "When you don't need the numeric index, prefer the enhanced for-loop—it is shorter and eliminates off-by-one bugs.",
        code: "for (String item : items) {\n    System.out.println(item);\n}"
      }
    ],
    videos: [
      { title: "Java Switch Expressions & Loops", url: "https://www.youtube.com/results?search_query=java+switch+expressions+tutorial" }
    ]
  },
  {
    id: "basics-methods",
    category: "Fundamentals",
    title: "Methods, Overloading & Scope",
    readTime: "3 min",
    overview: "Methods encapsulate reusable logic. Java supports method overloading: multiple methods with the same name but different parameter lists.",
    sections: [
      {
        heading: "Method Signatures & Return Types",
        body: "A method declares visibility (public/private), optional static, return type (or void), name, and typed parameters.",
        code: "public static int add(int a, int b) {\n    return a + b;\n}\n\npublic static double add(double a, double b) {\n    return a + b;\n}"
      }
    ],
    videos: [
      { title: "Java Methods Explained", url: "https://www.youtube.com/results?search_query=java+methods+explained" }
    ]
  },
  {
    id: "oop-classes",
    category: "OOP",
    title: "Classes, Encapsulation & Constructors",
    readTime: "5 min",
    overview: "Classes bundle state (fields) and behavior (methods). Encapsulation hides internal fields behind private access and exposes safe constructors and methods.",
    sections: [
      {
        heading: "Immutability by Default",
        body: "Mark fields private final when they should not change after construction. Validate invariants inside the constructor so invalid objects can never exist.",
        code: "public class BankAccount {\n    private final String owner;\n    private double balance;\n\n    public BankAccount(String owner, double initialBalance) {\n        this.owner = owner;\n        this.balance = initialBalance;\n    }\n\n    public double getBalance() {\n        return balance;\n    }\n}"
      }
    ],
    videos: [
      { title: "Java OOP Crash Course", url: "https://www.youtube.com/results?search_query=java+oop+classes+constructors" }
    ]
  },
  {
    id: "oop-interfaces",
    category: "OOP",
    title: "Interfaces & Polymorphism",
    readTime: "5 min",
    overview: "Interfaces define a contract ('what') without dictating implementation ('how'). Coding against interfaces enables polymorphism and makes swapping implementations trivial.",
    sections: [
      {
        heading: "Program to an Interface",
        body: "Accept List<String> instead of ArrayList<String>, or your own Storage interface instead of FileStorage.",
        code: "interface Greeter {\n    String greet(String name);\n}\n\nclass FormalGreeter implements Greeter {\n    @Override\n    public String greet(String name) {\n        return \"Good day, \" + name;\n    }\n}"
      }
    ],
    videos: [
      { title: "Interfaces vs Abstract Classes in Java", url: "https://www.youtube.com/results?search_query=java+interfaces+vs+abstract+classes" }
    ]
  },
  {
    id: "oop-exceptions",
    category: "OOP",
    title: "Exceptions & Try-With-Resources",
    readTime: "4 min",
    overview: "Java distinguishes checked exceptions (must be declared or caught) from unchecked RuntimeExceptions. Always close resources safely with try-with-resources.",
    sections: [
      {
        heading: "Throwing & Catching Cleanly",
        body: "Never swallow exceptions with an empty catch block. Prefer specific exception types and try-with-resources for AutoCloseable objects.",
        code: "try (var reader = Files.newBufferedReader(path)) {\n    return reader.readLine();\n} catch (IOException e) {\n    throw new UncheckedIOException(e);\n}"
      }
    ],
    videos: [
      { title: "Java Exception Handling Best Practices", url: "https://www.youtube.com/results?search_query=java+exception+handling+best+practices" }
    ]
  },
  {
    id: "api-streams-theory",
    category: "Core Java APIs",
    title: "Streams, Optionals & Records",
    readTime: "6 min",
    overview: "Modern Java favors declarative data pipelines (Streams), explicit absence (Optional), and concise immutable data carriers (Records).",
    sections: [
      {
        heading: "Stream Pipelines",
        body: "A stream has a source, zero or more lazy intermediate operations (filter, map, sorted), and one terminal operation (collect, count, sum).",
        code: "var names = users.stream()\n    .filter(User::isActive)\n    .map(User::name)\n    .toList();"
      },
      {
        heading: "Optional Rules",
        body: "Use Optional as a return type for 'may be absent'—avoid Optional fields or parameters, and prefer map/orElse over calling .get() blindly.",
        code: "String city = Optional.ofNullable(user)\n    .map(User::address)\n    .map(Address::city)\n    .orElse(\"Unknown\");"
      }
    ],
    videos: [
      { title: "Java Streams API Tutorial", url: "https://www.youtube.com/results?search_query=java+streams+api+tutorial" }
    ]
  },
  {
    id: "patterns-overview",
    category: "Design Patterns",
    title: "GoF Patterns Mental Model",
    readTime: "5 min",
    overview: "Design patterns are reusable solutions to recurring object-oriented design problems. They fall into three groups: Creational, Structural, and Behavioral.",
    sections: [
      {
        heading: "The Three Families",
        body: "Creational patterns control how objects are instantiated (Singleton, Builder, Factory Method). Structural patterns compose classes and objects (Adapter, Decorator). Behavioral patterns organize communication and algorithms (Strategy, Observer, Command).",
        code: "// Strategy: swap behavior at runtime\nCheckout checkout = new Checkout(amount -> amount * 0.9);\ndouble total = checkout.calculate(100.0); // 90.0"
      }
    ],
    videos: [
      { title: "Design Patterns in Java Explained", url: "https://www.youtube.com/results?search_query=design+patterns+in+java+explained" }
    ]
  }
];
