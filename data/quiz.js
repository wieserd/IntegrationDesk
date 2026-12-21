window.JAVA_DOJO_QUIZ = [
  {
    id: "q-sqli",
    level: "advanced",
    topic: "Database & Security",
    question: "How do you prevent SQL injection when executing dynamic queries with JDBC?",
    options: [
      "String concatenation with .trim()",
      "PreparedStatement with parameterized ? placeholders",
      "Calling System.gc() before the query",
      "Using HashMap instead of List"
    ],
    answer: 1,
    explanation: "PreparedStatement separates SQL structure from user-supplied values, preventing injection."
  },
  {
    id: "q-vthreads",
    level: "professional",
    topic: "Concurrency",
    question: "What is the main advantage of Java 21 virtual threads?",
    options: [
      "They run JavaScript inside the JVM",
      "They are lightweight threads that scale high-concurrency blocking I/O cheaply",
      "They eliminate the need for garbage collection",
      "They replace all interfaces"
    ],
    answer: 1,
    explanation: "Virtual threads let you write simple blocking I/O code while scaling to hundreds of thousands of concurrent tasks."
  },
  {
    id: "q-timeout",
    level: "expert",
    topic: "Distributed Systems",
    question: "Why should every outgoing HTTP/RPC call in a distributed Java service configure a timeout?",
    options: [
      "To make JSON parsing faster",
      "To prevent slow downstreams from exhausting threads and cascading failures",
      "Because Java refuses to compile without one",
      "To bypass TLS certificates"
    ],
    answer: 1,
    explanation: "Without timeouts, stalled remote calls pin threads indefinitely and can bring down the entire service."
  },
  {
    id: "q-pecs",
    level: "intermediate",
    topic: "Generics",
    question: "Which wildcard signature lets you safely READ Number values from a List<Integer> or List<Double>?",
    options: ["List<Number>", "List<? extends Number>", "List<? super Number>", "List<?>"],
    answer: 1,
    explanation: "Producer Extends: List<? extends Number> lets you read items as Number while accepting any subtype list."
  },
  {
    id: "q-stack-heap",
    level: "intermediate",
    topic: "JVM Internals",
    question: "Where are Java objects allocated at runtime?",
    options: ["On the thread stack", "On the heap", "In the CPU L1 cache only", "In .java source files"],
    answer: 1,
    explanation: "Objects live on the shared heap managed by the Garbage Collector; local references live on the stack."
  },
  {
    id: "q-arraydeque",
    level: "intermediate",
    topic: "Data Structures",
    question: "Which class is preferred over the legacy java.util.Stack for LIFO stacks?",
    options: ["Vector", "ArrayDeque", "Hashtable", "TreeSet"],
    answer: 1,
    explanation: "ArrayDeque is faster and avoids the legacy synchronization overhead of Stack/Vector."
  },
  {
    id: "q-jdk-jvm",
    level: "beginner",
    topic: "Fundamentals",
    question: "Which tool compiles Java source code (.java) into bytecode (.class)?",
    options: ["java", "javac", "jvm", "jdb"],
    answer: 1,
    explanation: "javac is the Java compiler. The java launcher runs the compiled .class bytecode on the JVM."
  },
  {
    id: "q-int-div",
    level: "beginner",
    topic: "Fundamentals",
    question: "What does System.out.println(5 / 2); print in Java?",
    options: ["2.5", "2", "3", "Compilation error"],
    answer: 1,
    explanation: "Dividing two int values performs integer division and truncates the decimal part, yielding 2."
  },
  {
    id: "q-stringbuilder",
    level: "beginner",
    topic: "Fundamentals",
    question: "Why should you use StringBuilder instead of String concatenation (+) inside a large loop?",
    options: [
      "String cannot contain numbers",
      "StringBuilder is immutable and thread-safe",
      "String is immutable, so + creates a new object on every iteration",
      "StringBuilder compiles directly to C"
    ],
    answer: 2,
    explanation: "String immutability causes repeated allocations in loops; StringBuilder mutates a single buffer."
  },
  {
    id: "q-string-eq",
    topic: "Fundamentals",
    question: "How should you compare two String objects for equal text content in Java?",
    options: ["a == b", "a.equals(b)", "a === b", "Objects.same(a, b)"],
    answer: 1,
    explanation: "== compares object references, not characters. Use .equals() (or Objects.equals(a, b) for null-safety)."
  },
  {
    id: "q-optional",
    topic: "Core Java APIs",
    question: "Which Optional method transforms a value only if it is present?",
    options: ["get()", "orElse()", "map()", "empty()"],
    answer: 2,
    explanation: "map() applies the mapping function only when the Optional holds a value; otherwise it returns Optional.empty()."
  },
  {
    id: "q-record",
    topic: "Core Java APIs",
    question: "What does a Java record automatically generate for you?",
    options: [
      "Mutable setters for every field",
      "Private final fields, constructor, accessors, equals, hashCode, toString",
      "Database ORM mappings",
      "A Singleton getInstance() method"
    ],
    answer: 1,
    explanation: "Records are concise immutable data carriers with generated canonical constructor, accessors, equals, hashCode, and toString."
  },
  {
    id: "q-builder",
    topic: "Design Patterns",
    question: "Which pattern is best for constructing an immutable object with many optional parameters?",
    options: ["Singleton", "Observer", "Builder", "Adapter"],
    answer: 2,
    explanation: "Builder avoids telescoping constructors and produces an immutable object via fluent setters and build()."
  },
  {
    id: "q-strategy",
    topic: "Design Patterns",
    question: "Which pattern lets you swap pricing or sorting algorithms at runtime via composition?",
    options: ["Strategy", "Singleton", "Decorator", "Factory Method"],
    answer: 0,
    explanation: "Strategy extracts interchangeable algorithms behind a common interface."
  },
  {
    id: "q-adapter",
    topic: "Design Patterns",
    question: "You have a legacy class with printText(String), but your app expects Printer.print(String). Which pattern fits?",
    options: ["Observer", "Adapter", "Builder", "Singleton"],
    answer: 1,
    explanation: "Adapter wraps the incompatible legacy class and translates calls to match the target interface."
  }
];
