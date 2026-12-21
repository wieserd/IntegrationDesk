window.JAVA_DOJO_LESSONS = [
  {
    "id": "basics-array-max",
    "level": "beginner",
    "category": "Fundamentals",
    "title": "Max Value in an Array",
    "difficulty": "beginner",
    "fileName": "ArrayUtils.java",
    "summary": "Safely scan an int array and guard against empty inputs.",
    "prompt": "Implement max(int[] numbers) throwing IllegalArgumentException if numbers is empty, then scanning with a loop to return the largest value.",
    "starterCode": "public class ArrayUtils {\n    public static int max(int[] numbers) {\n        // TODO: guard against empty array, loop, return max\n        return 0;\n    }\n}\n",
    "solution": "public class ArrayUtils {\n    public static int max(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"Array must not be empty\");\n        }\n        int best = numbers[0];\n        for (int n : numbers) {\n            if (n > best) best = n;\n        }\n        return best;\n    }\n}\n",
    "hints": [
      "Check if (numbers == null || numbers.length == 0) and throw IllegalArgumentException.",
      "Initialize best = numbers[0] and iterate with for (int n : numbers)."
    ],
    "checks": [
      {
        "label": "Guards against empty array",
        "pattern": "numbers\\.length\\s*==\\s*0",
        "message": "Check numbers.length == 0."
      },
      {
        "label": "Throws IllegalArgumentException",
        "pattern": "IllegalArgumentException",
        "message": "Throw IllegalArgumentException for empty input."
      },
      {
        "label": "Iterates with a for loop",
        "pattern": "for\\s*\\(",
        "message": "Loop through numbers to find the max."
      }
    ]
  },
  {
    "id": "inter-arraydeque-stack",
    "level": "intermediate",
    "category": "Data Structures & Algorithms",
    "title": "Balanced Parentheses (ArrayDeque)",
    "difficulty": "intermediate",
    "fileName": "ParenChecker.java",
    "summary": "Use ArrayDeque as a modern LIFO stack to validate matching parentheses.",
    "prompt": "Implement isBalanced(String s) using Deque<Character> stack = new ArrayDeque<>() to push '(' and pop on ')', returning stack.isEmpty().",
    "starterCode": "import java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class ParenChecker {\n    public static boolean isBalanced(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n        // TODO: push on '(', pop on ')', return stack.isEmpty()\n        return false;\n    }\n}\n",
    "solution": "import java.util.ArrayDeque;\nimport java.util.Deque;\n\npublic class ParenChecker {\n    public static boolean isBalanced(String s) {\n        Deque<Character> stack = new ArrayDeque<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') {\n                stack.push(c);\n            } else if (c == ')') {\n                if (stack.isEmpty()) return false;\n                stack.pop();\n            }\n        }\n        return stack.isEmpty();\n    }\n}\n",
    "hints": [
      "Loop with for (char c : s.toCharArray()).",
      "Return false immediately if ')' is seen when stack.isEmpty()."
    ],
    "checks": [
      {
        "label": "Uses ArrayDeque",
        "pattern": "new\\s+ArrayDeque\\s*<",
        "message": "Use new ArrayDeque<>()."
      },
      {
        "label": "Calls push() and pop()",
        "pattern": "\\.push\\s*\\([\\s\\S]*?\\.pop\\s*\\(",
        "message": "Use stack.push(...) and stack.pop()."
      },
      {
        "label": "Checks stack.isEmpty()",
        "pattern": "\\.isEmpty\\s*\\(\\s*\\)",
        "message": "Check stack.isEmpty()."
      }
    ]
  },
  {
    "id": "adv-jdbc-prepared",
    "level": "advanced",
    "category": "Database & Persistence",
    "title": "Safe JDBC PreparedStatement",
    "difficulty": "intermediate",
    "fileName": "UserDao.java",
    "summary": "Prevent SQL injection using parameterized queries and try-with-resources.",
    "prompt": "Implement findByEmail(Connection conn, String email) using conn.prepareStatement(...) with a ? placeholder inside try-with-resources and ps.setString(1, email).",
    "starterCode": "import java.sql.Connection;\nimport java.sql.PreparedStatement;\nimport java.sql.ResultSet;\nimport java.sql.SQLException;\n\npublic class UserDao {\n    public boolean existsByEmail(Connection conn, String email) throws SQLException {\n        // TODO: use try-with-resources and PreparedStatement with ? placeholder\n        return false;\n    }\n}\n",
    "solution": "import java.sql.Connection;\nimport java.sql.PreparedStatement;\nimport java.sql.ResultSet;\nimport java.sql.SQLException;\n\npublic class UserDao {\n    public boolean existsByEmail(Connection conn, String email) throws SQLException {\n        String sql = \"SELECT 1 FROM users WHERE email = ?\";\n        try (PreparedStatement ps = conn.prepareStatement(sql)) {\n            ps.setString(1, email);\n            try (ResultSet rs = ps.executeQuery()) {\n                return rs.next();\n            }\n        }\n    }\n}\n",
    "hints": [
      "Use try (PreparedStatement ps = conn.prepareStatement(sql)).",
      "Bind the parameter with ps.setString(1, email)."
    ],
    "checks": [
      {
        "label": "Uses try-with-resources",
        "pattern": "try\\s*\\(",
        "message": "Close JDBC resources with try-with-resources."
      },
      {
        "label": "Uses conn.prepareStatement(...)",
        "pattern": "\\.prepareStatement\\s*\\(",
        "message": "Use conn.prepareStatement(...)."
      },
      {
        "label": "Binds parameter with setString(1, ...)",
        "pattern": "\\.setString\\s*\\(\\s*1\\s*,",
        "message": "Bind the email using ps.setString(1, email)."
      }
    ]
  },
  {
    "id": "pro-junit-test",
    "level": "professional",
    "category": "Testing & QA",
    "title": "JUnit 5 Exception Test",
    "difficulty": "intermediate",
    "fileName": "BankAccountTest.java",
    "summary": "Write clean JUnit 5 unit tests verifying error handling with assertThrows.",
    "prompt": "Write a @Test method rejectsNegativeDeposit() that creates a BankAccount and uses assertThrows(IllegalArgumentException.class, ...) when depositing -5.",
    "starterCode": "import org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.assertThrows;\n\npublic class BankAccountTest {\n    // TODO: @Test void rejectsNegativeDeposit()\n}\n",
    "solution": "import org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.assertThrows;\n\npublic class BankAccountTest {\n    @Test\n    void rejectsNegativeDeposit() {\n        var account = new BankAccount(\"Ada\", 100.0);\n        assertThrows(IllegalArgumentException.class, () -> account.deposit(-5));\n    }\n}\n",
    "hints": [
      "Annotate the method with @Test.",
      "Pass () -> account.deposit(-5) as the lambda to assertThrows."
    ],
    "checks": [
      {
        "label": "Annotated with @Test",
        "pattern": "@Test",
        "message": "Annotate the test method with @Test."
      },
      {
        "label": "Uses assertThrows(IllegalArgumentException.class, ...)",
        "pattern": "assertThrows\\s*\\(\\s*IllegalArgumentException\\.class",
        "message": "Use assertThrows(IllegalArgumentException.class, ...)."
      }
    ]
  },
  {
    "id": "exp-retry-backoff",
    "level": "expert",
    "category": "Distributed Systems",
    "title": "Retry Loop with Backoff",
    "difficulty": "advanced",
    "fileName": "RetryHelper.java",
    "summary": "Handle transient failures with bounded retries and increasing delay.",
    "prompt": "Implement runWithRetry(Runnable action, int maxAttempts) with a loop up to maxAttempts, catching RuntimeException, calling Thread.sleep(delay), and doubling delay on failure.",
    "starterCode": "public class RetryHelper {\n    public static void runWithRetry(Runnable action, int maxAttempts) throws InterruptedException {\n        long delay = 100;\n        // TODO: loop up to maxAttempts, catch RuntimeException, sleep & backoff\n    }\n}\n",
    "solution": "public class RetryHelper {\n    public static void runWithRetry(Runnable action, int maxAttempts) throws InterruptedException {\n        long delay = 100;\n        for (int attempt = 1; attempt <= maxAttempts; attempt++) {\n            try {\n                action.run();\n                return;\n            } catch (RuntimeException ex) {\n                if (attempt == maxAttempts) throw ex;\n                Thread.sleep(delay);\n                delay *= 2;\n            }\n        }\n    }\n}\n",
    "hints": [
      "Loop from attempt = 1 to maxAttempts.",
      "On RuntimeException, rethrow on the final attempt; otherwise Thread.sleep(delay) and double delay."
    ],
    "checks": [
      {
        "label": "Loops up to maxAttempts",
        "pattern": "for\\s*\\(",
        "message": "Use a bounded for loop up to maxAttempts."
      },
      {
        "label": "Catches RuntimeException",
        "pattern": "catch\\s*\\(\\s*RuntimeException",
        "message": "Catch RuntimeException to retry transient failures."
      },
      {
        "label": "Sleeps with backoff delay",
        "pattern": "Thread\\.sleep\\s*\\(",
        "message": "Pause between retries using Thread.sleep(delay)."
      }
    ]
  },
  {
    "id": "pro-virtual-threads",
    "level": "professional",
    "category": "Concurrency & Parallelism",
    "title": "Virtual Thread Executor",
    "difficulty": "intermediate",
    "fileName": "ParallelRunner.java",
    "summary": "Submit concurrent I/O tasks using Java 21 virtual threads inside try-with-resources.",
    "prompt": "Implement runAll(List<Runnable> tasks) using Executors.newVirtualThreadPerTaskExecutor() inside a try-with-resources block and submit every task.",
    "starterCode": "import java.util.List;\nimport java.util.concurrent.Executors;\n\npublic class ParallelRunner {\n    public static void runAll(List<Runnable> tasks) {\n        // TODO: try (var executor = Executors.newVirtualThreadPerTaskExecutor())\n    }\n}\n",
    "solution": "import java.util.List;\nimport java.util.concurrent.Executors;\n\npublic class ParallelRunner {\n    public static void runAll(List<Runnable> tasks) {\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            for (Runnable task : tasks) {\n                executor.submit(task);\n            }\n        }\n    }\n}\n",
    "hints": [
      "Wrap Executors.newVirtualThreadPerTaskExecutor() in a try (...) block.",
      "Loop through tasks and call executor.submit(task)."
    ],
    "checks": [
      {
        "label": "Uses try-with-resources for executor",
        "pattern": "try\\s*\\(",
        "message": "Use try-with-resources to close the executor cleanly."
      },
      {
        "label": "Creates newVirtualThreadPerTaskExecutor()",
        "pattern": "Executors\\.newVirtualThreadPerTaskExecutor\\s*\\(\\s*\\)",
        "message": "Call Executors.newVirtualThreadPerTaskExecutor()."
      },
      {
        "label": "Submits tasks with .submit(...)",
        "pattern": "\\.submit\\s*\\(",
        "message": "Submit each Runnable using executor.submit(task)."
      }
    ]
  },
  {
    "id": "exp-http-timeout",
    "level": "expert",
    "category": "Distributed Systems",
    "title": "Resilient HTTP Request with Timeout",
    "difficulty": "advanced",
    "fileName": "SafeHttpClient.java",
    "summary": "Configure explicit request timeouts using java.net.http.HttpRequest.",
    "prompt": "Implement buildGet(String url) returning an HttpRequest with URI.create(url), a timeout of Duration.ofSeconds(3), and .GET().",
    "starterCode": "import java.net.URI;\nimport java.net.http.HttpRequest;\nimport java.time.Duration;\n\npublic class SafeHttpClient {\n    public static HttpRequest buildGet(String url) {\n        // TODO: HttpRequest.newBuilder().uri(...).timeout(...).GET().build()\n        return null;\n    }\n}\n",
    "solution": "import java.net.URI;\nimport java.net.http.HttpRequest;\nimport java.time.Duration;\n\npublic class SafeHttpClient {\n    public static HttpRequest buildGet(String url) {\n        return HttpRequest.newBuilder()\n            .uri(URI.create(url))\n            .timeout(Duration.ofSeconds(3))\n            .GET()\n            .build();\n    }\n}\n",
    "hints": [
      "Start with HttpRequest.newBuilder().uri(URI.create(url)).",
      "Chain .timeout(Duration.ofSeconds(3)).GET().build()."
    ],
    "checks": [
      {
        "label": "Uses HttpRequest.newBuilder()",
        "pattern": "HttpRequest\\.newBuilder\\s*\\(\\s*\\)",
        "message": "Start with HttpRequest.newBuilder()."
      },
      {
        "label": "Configures explicit timeout",
        "pattern": "\\.timeout\\s*\\(\\s*Duration\\.",
        "message": "Set .timeout(Duration.ofSeconds(3))."
      },
      {
        "label": "Builds GET request",
        "pattern": "\\.GET\\s*\\(\\s*\\)[\\s\\S]*?\\.build\\s*\\(\\s*\\)",
        "message": "Finish with .GET().build()."
      }
    ]
  },
  {
    "id": "basics-stringbuilder",
    "level": "beginner",
    "category": "Fundamentals",
    "title": "Build CSV with StringBuilder",
    "difficulty": "beginner",
    "fileName": "CsvFormatter.java",
    "summary": "Avoid O(n²) string concatenation inside loops by using StringBuilder.",
    "prompt": "Implement joinWithComma(List<String> items) using a StringBuilder to append each item separated by \",\" and return sb.toString().",
    "starterCode": "import java.util.List;\n\npublic class CsvFormatter {\n    public static String joinWithComma(List<String> items) {\n        // TODO: use StringBuilder in a loop\n        return \"\";\n    }\n}\n",
    "solution": "import java.util.List;\n\npublic class CsvFormatter {\n    public static String joinWithComma(List<String> items) {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < items.size(); i++) {\n            if (i > 0) sb.append(\",\");\n            sb.append(items.get(i));\n        }\n        return sb.toString();\n    }\n}\n",
    "hints": [
      "Create new StringBuilder() before the loop.",
      "Append \",\" when i > 0 and return sb.toString()."
    ],
    "checks": [
      {
        "label": "Creates a StringBuilder",
        "pattern": "new\\s+StringBuilder\\s*\\(",
        "message": "Instantiate a StringBuilder."
      },
      {
        "label": "Uses .append(...)",
        "pattern": "\\.append\\s*\\(",
        "message": "Append elements with .append(...)."
      },
      {
        "label": "Returns .toString()",
        "pattern": "\\.toString\\s*\\(\\s*\\)",
        "message": "Return sb.toString()."
      }
    ]
  },
  {
    "id": "basics-map-counter",
    "level": "beginner",
    "category": "Core Java APIs",
    "title": "Word Frequency with HashMap",
    "difficulty": "beginner",
    "fileName": "WordCounter.java",
    "summary": "Count occurrences using Map.getOrDefault or Map.merge.",
    "prompt": "Implement countWords(List<String> words) returning a Map<String, Integer> where each word maps to its count.",
    "starterCode": "import java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic class WordCounter {\n    public static Map<String, Integer> countWords(List<String> words) {\n        Map<String, Integer> counts = new HashMap<>();\n        // TODO: loop over words and update counts using getOrDefault or merge\n        return counts;\n    }\n}\n",
    "solution": "import java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic class WordCounter {\n    public static Map<String, Integer> countWords(List<String> words) {\n        Map<String, Integer> counts = new HashMap<>();\n        for (String word : words) {\n            counts.put(word, counts.getOrDefault(word, 0) + 1);\n        }\n        return counts;\n    }\n}\n",
    "hints": [
      "Use an enhanced for-loop: for (String word : words).",
      "Update with counts.put(word, counts.getOrDefault(word, 0) + 1); or counts.merge(word, 1, Integer::sum);"
    ],
    "checks": [
      {
        "label": "Iterates through words with a for loop",
        "pattern": "for\\s*\\(",
        "message": "Use a for loop to iterate over words."
      },
      {
        "label": "Updates map using getOrDefault or merge",
        "pattern": "(getOrDefault|merge)\\s*\\(",
        "message": "Use counts.getOrDefault(...) or counts.merge(...)."
      }
    ]
  },
  {
    "id": "basics-strings",
    "category": "Fundamentals",
    "title": "String Equality & Validation",
    "difficulty": "beginner",
    "fileName": "StringUtils.java",
    "summary": "Check strings safely without == bugs or NullPointerExceptions.",
    "prompt": "Implement isValidEmail(String email) returning true when email is non-null, not blank, and contains \"@\". Do not use == to compare strings.",
    "starterCode": "public class StringUtils {\n    public static boolean isValidEmail(String email) {\n        // TODO: check null, isBlank(), and contains(\"@\")\n        return false;\n    }\n}\n",
    "solution": "public class StringUtils {\n    public static boolean isValidEmail(String email) {\n        return email != null && !email.isBlank() && email.contains(\"@\");\n    }\n}\n",
    "hints": [
      "Guard against null first: email != null.",
      "Combine with !email.isBlank() && email.contains(\"@\")."
    ],
    "checks": [
      {
        "label": "Guards against null",
        "pattern": "email\\s*!=\\s*null|Objects\\.nonNull\\s*\\(\\s*email\\s*\\)",
        "message": "Check email != null before calling methods on it."
      },
      {
        "label": "Uses isBlank()",
        "pattern": "\\.isBlank\\s*\\(\\s*\\)",
        "message": "Use email.isBlank() to reject whitespace-only strings."
      },
      {
        "label": "Checks contains(\"@\")",
        "pattern": "\\.contains\\s*\\(\\s*\"@\"\\s*\\)",
        "message": "Check email.contains(\"@\")."
      }
    ]
  },
  {
    "id": "basics-switch-expr",
    "category": "Fundamentals",
    "title": "Switch Expression",
    "difficulty": "beginner",
    "fileName": "HttpStatus.java",
    "summary": "Use modern arrow switch expressions instead of fall-through switch statements.",
    "prompt": "Implement label(int code) returning a String using a switch expression: 200 -> \"OK\", 404 -> \"Not Found\", and default -> \"Unknown\".",
    "starterCode": "public class HttpStatus {\n    public static String label(int code) {\n        // TODO: return switch (code) { ... };\n        return \"\";\n    }\n}\n",
    "solution": "public class HttpStatus {\n    public static String label(int code) {\n        return switch (code) {\n            case 200 -> \"OK\";\n            case 404 -> \"Not Found\";\n            default -> \"Unknown\";\n        };\n    }\n}\n",
    "hints": [
      "Use return switch (code) { ... };",
      "Use arrow cases (->) with default."
    ],
    "checks": [
      {
        "label": "Uses switch expression returning a value",
        "pattern": "return\\s+switch\\s*\\(\\s*code\\s*\\)",
        "message": "Return a switch (code) expression."
      },
      {
        "label": "Uses arrow syntax (->)",
        "pattern": "case\\s+200\\s*->[\\s\\S]*?case\\s+404\\s*->",
        "message": "Use arrow syntax for case 200 and case 404."
      },
      {
        "label": "Includes default branch",
        "pattern": "default\\s*->",
        "message": "Include a default -> \"Unknown\" branch."
      }
    ]
  },
  {
    "id": "oop-encapsulation",
    "category": "OOP",
    "title": "Encapsulated BankAccount",
    "difficulty": "beginner",
    "fileName": "BankAccount.java",
    "summary": "Protect mutable state behind private fields and validated methods.",
    "prompt": "Implement BankAccount with a private final String owner, a private double balance, a constructor initializing both, and deposit(double amount) rejecting non-positive amounts.",
    "starterCode": "public class BankAccount {\n    // TODO: private final String owner;\n    // TODO: private double balance;\n    // TODO: constructor & deposit(double amount)\n}\n",
    "solution": "public class BankAccount {\n    private final String owner;\n    private double balance;\n\n    public BankAccount(String owner, double balance) {\n        this.owner = owner;\n        this.balance = balance;\n    }\n\n    public void deposit(double amount) {\n        if (amount <= 0) {\n            throw new IllegalArgumentException(\"Amount must be positive\");\n        }\n        this.balance += amount;\n    }\n\n    public double getBalance() {\n        return balance;\n    }\n}\n",
    "hints": [
      "Keep owner private final and balance private.",
      "Throw IllegalArgumentException if amount <= 0 in deposit()."
    ],
    "checks": [
      {
        "label": "Declares private final String owner",
        "pattern": "private\\s+final\\s+String\\s+owner",
        "message": "Add: private final String owner;"
      },
      {
        "label": "Declares private double balance",
        "pattern": "private\\s+double\\s+balance",
        "message": "Add: private double balance;"
      },
      {
        "label": "Defines deposit(double) with validation",
        "pattern": "public\\s+void\\s+deposit\\s*\\(\\s*double\\s+\\w+\\s*\\)",
        "message": "Define public void deposit(double amount)."
      },
      {
        "label": "Rejects invalid deposit amount",
        "pattern": "IllegalArgumentException",
        "message": "Throw IllegalArgumentException when amount <= 0."
      }
    ]
  },
  {
    "id": "api-streams",
    "category": "Core Java APIs",
    "title": "Streams & Collectors",
    "difficulty": "beginner",
    "fileName": "OrderStats.java",
    "summary": "Transform, filter, and aggregate a List using java.util.stream without manual loops.",
    "prompt": "Implement groupActiveTotals(List<Order> orders) to keep only orders where isActive() is true, group them by getCategory(), and sum their getAmount() values into a Map<String, Double>.",
    "starterCode": "import java.util.List;\nimport java.util.Map;\nimport java.util.stream.Collectors;\n\npublic class OrderStats {\n    public Map<String, Double> groupActiveTotals(List<Order> orders) {\n        // TODO: Use stream(), filter(), and Collectors.groupingBy()\n        return null;\n    }\n}\n",
    "solution": "import java.util.List;\nimport java.util.Map;\nimport java.util.stream.Collectors;\n\npublic class OrderStats {\n    public Map<String, Double> groupActiveTotals(List<Order> orders) {\n        return orders.stream()\n            .filter(Order::isActive)\n            .collect(Collectors.groupingBy(\n                Order::getCategory,\n                Collectors.summingDouble(Order::getAmount)\n            ));\n    }\n}\n",
    "hints": [
      "Start with orders.stream() and chain .filter(Order::isActive).",
      "End with .collect(Collectors.groupingBy(Order::getCategory, Collectors.summingDouble(Order::getAmount)))."
    ],
    "checks": [
      {
        "label": "Uses orders.stream() pipeline",
        "pattern": "\\.stream\\s*\\(",
        "message": "Call .stream() on the orders list."
      },
      {
        "label": "Filters active orders with .filter(...)",
        "pattern": "\\.filter\\s*\\([^)]*isActive",
        "message": "Filter orders using isActive()."
      },
      {
        "label": "Collects using Collectors.groupingBy(...)",
        "pattern": "Collectors\\.groupingBy\\s*\\(",
        "message": "Use Collectors.groupingBy(...) to build the Map."
      },
      {
        "label": "Aggregates amounts with Collectors.summingDouble(...)",
        "pattern": "Collectors\\.summingDouble\\s*\\(",
        "message": "Pass Collectors.summingDouble(Order::getAmount) as the downstream collector."
      }
    ]
  },
  {
    "id": "api-optional",
    "category": "Core Java APIs",
    "title": "Optional Chaining",
    "difficulty": "beginner",
    "fileName": "UserLookup.java",
    "summary": "Replace nested null checks with Optional.ofNullable, map/flatMap, and orElse.",
    "prompt": "Implement findCity(User user) returning user.getAddress().getCity() if present, otherwise \"Unknown\". Do not use if-null checks.",
    "starterCode": "import java.util.Optional;\n\npublic class UserLookup {\n    public String findCity(User user) {\n        // TODO: Use Optional.ofNullable, flatMap/map, and orElse\n        return null;\n    }\n}\n",
    "solution": "import java.util.Optional;\n\npublic class UserLookup {\n    public String findCity(User user) {\n        return Optional.ofNullable(user)\n            .map(User::getAddress)\n            .map(Address::getCity)\n            .orElse(\"Unknown\");\n    }\n}\n",
    "hints": [
      "Wrap the nullable user with Optional.ofNullable(user).",
      "Chain .map(User::getAddress).map(Address::getCity).orElse(\"Unknown\")."
    ],
    "checks": [
      {
        "label": "Wraps input with Optional.ofNullable(...)",
        "pattern": "Optional\\.ofNullable\\s*\\(",
        "message": "Start the chain with Optional.ofNullable(user)."
      },
      {
        "label": "Maps to address and city",
        "pattern": "\\.map\\s*\\([^)]*getAddress[\\s\\S]*?\\.map\\s*\\([^)]*getCity",
        "message": "Chain .map(...) for both getAddress and getCity."
      },
      {
        "label": "Provides fallback with .orElse(\"Unknown\")",
        "pattern": "\\.orElse\\s*\\(\\s*\"Unknown\"\\s*\\)",
        "message": "Finish with .orElse(\"Unknown\")."
      },
      {
        "label": "Avoids manual == null / != null checks",
        "pattern": "(==|!=)\\s*null",
        "negate": true,
        "message": "Remove manual null checks and rely on Optional."
      }
    ]
  },
  {
    "id": "api-completable-future",
    "category": "Core Java APIs",
    "title": "CompletableFuture Pipeline",
    "difficulty": "intermediate",
    "fileName": "PriceService.java",
    "summary": "Compose asynchronous computations without blocking prematurely.",
    "prompt": "Implement fetchDisplayPrice(String sku) using CompletableFuture.supplyAsync to call fetchPrice(sku), transform the result with thenApply to format it, and recover from failures with exceptionally returning \"N/A\".",
    "starterCode": "import java.util.concurrent.CompletableFuture;\n\npublic class PriceService {\n    public CompletableFuture<String> fetchDisplayPrice(String sku) {\n        // TODO: supplyAsync -> thenApply -> exceptionally\n        return null;\n    }\n}\n",
    "solution": "import java.util.concurrent.CompletableFuture;\n\npublic class PriceService {\n    public CompletableFuture<String> fetchDisplayPrice(String sku) {\n        return CompletableFuture.supplyAsync(() -> fetchPrice(sku))\n            .thenApply(price -> String.format(\"$%.2f\", price))\n            .exceptionally(ex -> \"N/A\");\n    }\n}\n",
    "hints": [
      "Use CompletableFuture.supplyAsync(() -> fetchPrice(sku)).",
      "Chain .thenApply(...) for formatting and .exceptionally(ex -> \"N/A\") for fallback."
    ],
    "checks": [
      {
        "label": "Starts async task with CompletableFuture.supplyAsync",
        "pattern": "CompletableFuture\\.supplyAsync\\s*\\(",
        "message": "Use CompletableFuture.supplyAsync(...)."
      },
      {
        "label": "Transforms result with .thenApply(...)",
        "pattern": "\\.thenApply\\s*\\(",
        "message": "Chain .thenApply(...) to format the price."
      },
      {
        "label": "Handles errors with .exceptionally(...)",
        "pattern": "\\.exceptionally\\s*\\(",
        "message": "Add .exceptionally(...) to return \"N/A\" on failure."
      },
      {
        "label": "Returns the future without calling .get()/.join()",
        "pattern": "\\.(get|join)\\s*\\(",
        "negate": true,
        "message": "Do not block inside fetchDisplayPrice with .get() or .join()."
      }
    ]
  },
  {
    "id": "api-generics",
    "category": "Core Java APIs",
    "title": "Bounded Generics & Wildcards",
    "difficulty": "intermediate",
    "fileName": "MathUtils.java",
    "summary": "Apply PECS (Producer Extends, Consumer Super) for flexible generic APIs.",
    "prompt": "Write a static method sum(List<? extends Number> numbers) returning double by iterating through the list and summing doubleValue().",
    "starterCode": "import java.util.List;\n\npublic class MathUtils {\n    // TODO: public static double sum(List<? extends Number> numbers)\n}\n",
    "solution": "import java.util.List;\n\npublic class MathUtils {\n    public static double sum(List<? extends Number> numbers) {\n        return numbers.stream()\n            .mapToDouble(Number::doubleValue)\n            .sum();\n    }\n}\n",
    "hints": [
      "The parameter type must be List<? extends Number> so callers can pass List<Integer> or List<Double>.",
      "Use numbers.stream().mapToDouble(Number::doubleValue).sum()."
    ],
    "checks": [
      {
        "label": "Declares static method sum returning double",
        "pattern": "public\\s+static\\s+double\\s+sum\\s*\\(",
        "message": "Declare: public static double sum(...)"
      },
      {
        "label": "Uses upper-bounded wildcard List<? extends Number>",
        "pattern": "List\\s*<\\s*\\?\\s+extends\\s+Number\\s*>",
        "message": "Use List<? extends Number> as the parameter type."
      },
      {
        "label": "Converts elements with doubleValue",
        "pattern": "doubleValue",
        "message": "Use Number::doubleValue or n.doubleValue()."
      }
    ]
  },
  {
    "id": "pattern-singleton",
    "category": "Design Patterns",
    "title": "Singleton (Double-Checked Locking)",
    "difficulty": "beginner",
    "fileName": "AppConfig.java",
    "summary": "Ensure a class has a single thread-safe instance with lazy initialization.",
    "prompt": "Implement AppConfig as a thread-safe Singleton using a private static volatile instance field, a private constructor, and getInstance() with double-checked locking.",
    "starterCode": "public class AppConfig {\n    // TODO: private static volatile instance\n    // TODO: private constructor\n    // TODO: public static AppConfig getInstance()\n}\n",
    "solution": "public class AppConfig {\n    private static volatile AppConfig instance;\n\n    private AppConfig() {}\n\n    public static AppConfig getInstance() {\n        if (instance == null) {\n            synchronized (AppConfig.class) {\n                if (instance == null) {\n                    instance = new AppConfig();\n                }\n            }\n        }\n        return instance;\n    }\n}\n",
    "hints": [
      "Mark the static instance field volatile to prevent instruction reordering.",
      "Check instance == null both outside and inside synchronized (AppConfig.class)."
    ],
    "checks": [
      {
        "label": "Declares private static volatile AppConfig instance",
        "pattern": "private\\s+static\\s+volatile\\s+AppConfig\\s+\\w+",
        "message": "Add: private static volatile AppConfig instance;"
      },
      {
        "label": "Has a private constructor",
        "pattern": "private\\s+AppConfig\\s*\\(\\s*\\)",
        "message": "Add a private AppConfig() constructor."
      },
      {
        "label": "Defines public static AppConfig getInstance()",
        "pattern": "public\\s+static\\s+AppConfig\\s+getInstance\\s*\\(\\s*\\)",
        "message": "Define public static AppConfig getInstance()."
      },
      {
        "label": "Uses synchronized (AppConfig.class)",
        "pattern": "synchronized\\s*\\(\\s*AppConfig\\.class\\s*\\)",
        "message": "Synchronize on AppConfig.class inside getInstance()."
      }
    ]
  },
  {
    "id": "pattern-builder",
    "category": "Design Patterns",
    "title": "Builder Pattern",
    "difficulty": "beginner",
    "fileName": "HttpRequest.java",
    "summary": "Construct immutable objects step-by-step using a fluent static inner Builder.",
    "prompt": "Implement HttpRequest with final fields (url, method), a private constructor taking Builder, a public static class Builder with fluent setters returning this, and a build() method.",
    "starterCode": "public class HttpRequest {\n    private final String url;\n    private final String method;\n\n    // TODO: private HttpRequest(Builder builder)\n\n    // TODO: public static class Builder with url(), method(), and build()\n}\n",
    "solution": "public class HttpRequest {\n    private final String url;\n    private final String method;\n\n    private HttpRequest(Builder builder) {\n        this.url = builder.url;\n        this.method = builder.method;\n    }\n\n    public static class Builder {\n        private String url;\n        private String method = \"GET\";\n\n        public Builder url(String url) {\n            this.url = url;\n            return this;\n        }\n\n        public Builder method(String method) {\n            this.method = method;\n            return this;\n        }\n\n        public HttpRequest build() {\n            return new HttpRequest(this);\n        }\n    }\n}\n",
    "hints": [
      "The constructor should be private HttpRequest(Builder builder).",
      "Each setter in Builder should return Builder and end with return this;."
    ],
    "checks": [
      {
        "label": "Private constructor accepts Builder",
        "pattern": "private\\s+HttpRequest\\s*\\(\\s*Builder\\s+\\w+\\s*\\)",
        "message": "Add: private HttpRequest(Builder builder)"
      },
      {
        "label": "Declares public static class Builder",
        "pattern": "public\\s+static\\s+class\\s+Builder",
        "message": "Add: public static class Builder { ... }"
      },
      {
        "label": "Fluent setters return this",
        "pattern": "return\\s+this\\s*;",
        "message": "Return this from Builder setter methods."
      },
      {
        "label": "Defines build() returning HttpRequest",
        "pattern": "public\\s+HttpRequest\\s+build\\s*\\(\\s*\\)",
        "message": "Add: public HttpRequest build()"
      }
    ]
  },
  {
    "id": "pattern-factory",
    "category": "Design Patterns",
    "title": "Factory Method",
    "difficulty": "intermediate",
    "fileName": "NotificationFactory.java",
    "summary": "Decouple object creation from callers behind a common interface.",
    "prompt": "Define a Notification interface with send(String message), an abstract NotificationCreator with abstract Notification createNotification(), and a concrete EmailCreator subclass overriding createNotification().",
    "starterCode": "interface Notification {\n    void send(String message);\n}\n\n// TODO: abstract class NotificationCreator\n// TODO: class EmailCreator extends NotificationCreator\n",
    "solution": "interface Notification {\n    void send(String message);\n}\n\nabstract class NotificationCreator {\n    public abstract Notification createNotification();\n\n    public void notifyUser(String message) {\n        Notification notification = createNotification();\n        notification.send(message);\n    }\n}\n\nclass EmailNotification implements Notification {\n    @Override\n    public void send(String message) {\n        System.out.println(\"Email: \" + message);\n    }\n}\n\nclass EmailCreator extends NotificationCreator {\n    @Override\n    public Notification createNotification() {\n        return new EmailNotification();\n    }\n}\n",
    "hints": [
      "Declare abstract class NotificationCreator with abstract Notification createNotification().",
      "Have EmailCreator extend NotificationCreator and override createNotification()."
    ],
    "checks": [
      {
        "label": "Defines Notification interface with send(String)",
        "pattern": "interface\\s+Notification[\\s\\S]*?void\\s+send\\s*\\(\\s*String",
        "message": "Keep interface Notification with void send(String message)."
      },
      {
        "label": "Defines abstract class NotificationCreator",
        "pattern": "abstract\\s+class\\s+NotificationCreator",
        "message": "Create abstract class NotificationCreator."
      },
      {
        "label": "Declares abstract factory method createNotification()",
        "pattern": "abstract\\s+Notification\\s+createNotification\\s*\\(\\s*\\)",
        "message": "Declare abstract Notification createNotification() inside NotificationCreator."
      },
      {
        "label": "Concrete EmailCreator extends NotificationCreator",
        "pattern": "class\\s+EmailCreator\\s+extends\\s+NotificationCreator",
        "message": "Implement class EmailCreator extends NotificationCreator."
      }
    ]
  },
  {
    "id": "pattern-strategy",
    "category": "Design Patterns",
    "title": "Strategy Pattern",
    "difficulty": "intermediate",
    "fileName": "Checkout.java",
    "summary": "Swap algorithms at runtime via composition and an interface.",
    "prompt": "Define a PricingStrategy interface with double apply(double amount), then a Checkout class that accepts a PricingStrategy in its constructor and delegates calculate(double amount) to strategy.apply(amount).",
    "starterCode": "interface PricingStrategy {\n    double apply(double amount);\n}\n\npublic class Checkout {\n    // TODO: hold PricingStrategy field, accept via constructor, delegate in calculate()\n}\n",
    "solution": "interface PricingStrategy {\n    double apply(double amount);\n}\n\npublic class Checkout {\n    private final PricingStrategy strategy;\n\n    public Checkout(PricingStrategy strategy) {\n        this.strategy = strategy;\n    }\n\n    public double calculate(double amount) {\n        return strategy.apply(amount);\n    }\n}\n",
    "hints": [
      "Store private final PricingStrategy strategy; inside Checkout.",
      "Delegate calculate(double amount) to return strategy.apply(amount);."
    ],
    "checks": [
      {
        "label": "Declares PricingStrategy field",
        "pattern": "private\\s+(final\\s+)?PricingStrategy\\s+\\w+",
        "message": "Add a private final PricingStrategy field."
      },
      {
        "label": "Injects strategy through Checkout constructor",
        "pattern": "public\\s+Checkout\\s*\\(\\s*PricingStrategy\\s+\\w+\\s*\\)",
        "message": "Accept PricingStrategy in the Checkout constructor."
      },
      {
        "label": "Delegates calculate() to strategy.apply(...)",
        "pattern": "strategy\\.apply\\s*\\(",
        "message": "Call strategy.apply(amount) inside calculate()."
      }
    ]
  },
  {
    "id": "pattern-observer",
    "category": "Design Patterns",
    "title": "Observer Pattern",
    "difficulty": "intermediate",
    "fileName": "EventBus.java",
    "summary": "Maintain a list of listeners and broadcast events when state changes.",
    "prompt": "Create an EventBus class with a List<Listener> field, a subscribe(Listener listener) method, and a publish(String event) method that notifies every listener via onEvent(event).",
    "starterCode": "import java.util.ArrayList;\nimport java.util.List;\n\ninterface Listener {\n    void onEvent(String event);\n}\n\npublic class EventBus {\n    // TODO: listeners list, subscribe(), publish()\n}\n",
    "solution": "import java.util.ArrayList;\nimport java.util.List;\n\ninterface Listener {\n    void onEvent(String event);\n}\n\npublic class EventBus {\n    private final List<Listener> listeners = new ArrayList<>();\n\n    public void subscribe(Listener listener) {\n        listeners.add(listener);\n    }\n\n    public void publish(String event) {\n        for (Listener listener : listeners) {\n            listener.onEvent(event);\n        }\n    }\n}\n",
    "hints": [
      "Use private final List<Listener> listeners = new ArrayList<>();.",
      "In publish(String event), loop over listeners and call listener.onEvent(event)."
    ],
    "checks": [
      {
        "label": "Holds a List<Listener> collection",
        "pattern": "List\\s*<\\s*Listener\\s*>",
        "message": "Declare a List<Listener> field."
      },
      {
        "label": "Implements subscribe(Listener)",
        "pattern": "public\\s+void\\s+subscribe\\s*\\(\\s*Listener\\s+\\w+\\s*\\)",
        "message": "Add public void subscribe(Listener listener)."
      },
      {
        "label": "Implements publish(String)",
        "pattern": "public\\s+void\\s+publish\\s*\\(\\s*String\\s+\\w+\\s*\\)",
        "message": "Add public void publish(String event)."
      },
      {
        "label": "Calls onEvent(...) to notify listeners",
        "pattern": "\\.onEvent\\s*\\(",
        "message": "Call listener.onEvent(event) inside publish()."
      }
    ]
  },
  {
    "id": "pattern-decorator",
    "category": "Design Patterns",
    "title": "Decorator Pattern",
    "difficulty": "advanced",
    "fileName": "LoggingNotifier.java",
    "summary": "Wrap an object implementing the same interface to layer extra behavior.",
    "prompt": "Implement LoggingNotifier implementing Notifier. It must wrap another Notifier passed to its constructor, log before sending, and delegate to the wrapped send(message).",
    "starterCode": "interface Notifier {\n    void send(String message);\n}\n\npublic class LoggingNotifier implements Notifier {\n    // TODO: wrap a Notifier and delegate in send(String message)\n}\n",
    "solution": "interface Notifier {\n    void send(String message);\n}\n\npublic class LoggingNotifier implements Notifier {\n    private final Notifier wrapped;\n\n    public LoggingNotifier(Notifier wrapped) {\n        this.wrapped = wrapped;\n    }\n\n    @Override\n    public void send(String message) {\n        System.out.println(\"Sending: \" + message);\n        wrapped.send(message);\n    }\n}\n",
    "hints": [
      "Keep a private final Notifier wrapped; field.",
      "Inject Notifier in the constructor and call wrapped.send(message) inside send()."
    ],
    "checks": [
      {
        "label": "Implements Notifier interface",
        "pattern": "class\\s+LoggingNotifier\\s+implements\\s+Notifier",
        "message": "LoggingNotifier must implement Notifier."
      },
      {
        "label": "Wraps a Notifier field",
        "pattern": "private\\s+(final\\s+)?Notifier\\s+\\w+",
        "message": "Add a private final Notifier field."
      },
      {
        "label": "Accepts wrapped Notifier in constructor",
        "pattern": "public\\s+LoggingNotifier\\s*\\(\\s*Notifier\\s+\\w+\\s*\\)",
        "message": "Add constructor public LoggingNotifier(Notifier wrapped)."
      },
      {
        "label": "Delegates send() to wrapped instance",
        "pattern": "\\w+\\.send\\s*\\(\\s*\\w+\\s*\\)",
        "message": "Delegate to wrapped.send(message)."
      }
    ]
  },
  {
    "id": "api-records",
    "category": "Core Java APIs",
    "title": "Records & Compact Constructors",
    "difficulty": "beginner",
    "fileName": "Money.java",
    "summary": "Model immutable value objects with Java records and validate invariants in a compact constructor.",
    "prompt": "Define a public record Money(double amount, String currency) with a compact constructor that throws IllegalArgumentException if amount < 0 or currency is null/blank.",
    "starterCode": "public record Money(double amount, String currency) {\n    // TODO: compact constructor validation\n}\n",
    "solution": "public record Money(double amount, String currency) {\n    public Money {\n        if (amount < 0 || currency == null || currency.isBlank()) {\n            throw new IllegalArgumentException(\"Invalid money value\");\n        }\n    }\n}\n",
    "hints": [
      "A compact constructor omits the parameter list: public Money { ... }.",
      "Throw new IllegalArgumentException(...) when validation fails."
    ],
    "checks": [
      {
        "label": "Declares record Money(double, String)",
        "pattern": "record\\s+Money\\s*\\(\\s*double\\s+\\w+\\s*,\\s*String\\s+\\w+\\s*\\)",
        "message": "Declare: public record Money(double amount, String currency)"
      },
      {
        "label": "Uses a compact constructor",
        "pattern": "public\\s+Money\\s*\\{",
        "message": "Add a compact constructor: public Money { ... }"
      },
      {
        "label": "Throws IllegalArgumentException on invalid input",
        "pattern": "throw\\s+new\\s+IllegalArgumentException",
        "message": "Throw new IllegalArgumentException(...) for invalid values."
      }
    ]
  },
  {
    "id": "api-sealed",
    "category": "Core Java APIs",
    "title": "Sealed Classes & Switch",
    "difficulty": "intermediate",
    "fileName": "PaymentResult.java",
    "summary": "Restrict type hierarchies with sealed interfaces and handle all subtypes exhaustively.",
    "prompt": "Define a sealed interface PaymentResult permitting Success and Failure records, then write a describe(PaymentResult result) method using a switch expression.",
    "starterCode": "public sealed interface PaymentResult permits Success, Failure {}\n\n// TODO: record Success(String txId) implements PaymentResult\n// TODO: record Failure(String reason) implements PaymentResult\n",
    "solution": "public sealed interface PaymentResult permits Success, Failure {}\n\nrecord Success(String txId) implements PaymentResult {}\nrecord Failure(String reason) implements PaymentResult {}\n\nclass PaymentFormatter {\n    String describe(PaymentResult result) {\n        return switch (result) {\n            case Success s -> \"Paid: \" + s.txId();\n            case Failure f -> \"Failed: \" + f.reason();\n        };\n    }\n}\n",
    "hints": [
      "Use sealed interface PaymentResult permits Success, Failure {}.",
      "Match both Success and Failure inside a switch (result) expression."
    ],
    "checks": [
      {
        "label": "Declares sealed interface with permits",
        "pattern": "sealed\\s+interface\\s+PaymentResult\\s+permits\\s+Success\\s*,\\s*Failure",
        "message": "Declare: public sealed interface PaymentResult permits Success, Failure"
      },
      {
        "label": "Defines Success and Failure records",
        "pattern": "record\\s+Success[\\s\\S]*?record\\s+Failure",
        "message": "Define both record Success and record Failure."
      },
      {
        "label": "Uses switch expression over result",
        "pattern": "switch\\s*\\(\\s*result\\s*\\)",
        "message": "Use switch (result) to handle both cases."
      }
    ]
  },
  {
    "id": "pattern-adapter",
    "category": "Design Patterns",
    "title": "Adapter Pattern",
    "difficulty": "beginner",
    "fileName": "LegacyPrinterAdapter.java",
    "summary": "Bridge an incompatible legacy API to the interface your client code expects.",
    "prompt": "Implement LegacyPrinterAdapter implementing Printer by wrapping LegacyPrinter and delegating print(String text) to legacy.printText(text).",
    "starterCode": "interface Printer {\n    void print(String text);\n}\n\nclass LegacyPrinter {\n    void printText(String text) {}\n}\n\npublic class LegacyPrinterAdapter implements Printer {\n    // TODO: wrap LegacyPrinter and adapt print() -> printText()\n}\n",
    "solution": "interface Printer {\n    void print(String text);\n}\n\nclass LegacyPrinter {\n    void printText(String text) {}\n}\n\npublic class LegacyPrinterAdapter implements Printer {\n    private final LegacyPrinter legacy;\n\n    public LegacyPrinterAdapter(LegacyPrinter legacy) {\n        this.legacy = legacy;\n    }\n\n    @Override\n    public void print(String text) {\n        legacy.printText(text);\n    }\n}\n",
    "hints": [
      "Store private final LegacyPrinter legacy; and accept it in the constructor.",
      "Inside print(String text), call legacy.printText(text)."
    ],
    "checks": [
      {
        "label": "Implements Printer interface",
        "pattern": "class\\s+LegacyPrinterAdapter\\s+implements\\s+Printer",
        "message": "LegacyPrinterAdapter must implement Printer."
      },
      {
        "label": "Wraps LegacyPrinter field",
        "pattern": "private\\s+(final\\s+)?LegacyPrinter\\s+\\w+",
        "message": "Add a private final LegacyPrinter field."
      },
      {
        "label": "Delegates to printText(...)",
        "pattern": "\\.printText\\s*\\(",
        "message": "Call legacy.printText(text) inside print()."
      }
    ]
  },
  {
    "id": "pattern-command",
    "category": "Design Patterns",
    "title": "Command Pattern",
    "difficulty": "intermediate",
    "fileName": "CommandRunner.java",
    "summary": "Encapsulate actions as objects so they can be queued, logged, or undone.",
    "prompt": "Define a Command interface with void execute() and a CommandRunner class with a executeCommand(Command command) method that invokes command.execute().",
    "starterCode": "interface Command {\n    void execute();\n}\n\npublic class CommandRunner {\n    // TODO: public void executeCommand(Command command)\n}\n",
    "solution": "interface Command {\n    void execute();\n}\n\npublic class CommandRunner {\n    public void executeCommand(Command command) {\n        command.execute();\n    }\n}\n",
    "hints": [
      "Keep Command as a functional interface with void execute().",
      "Inside executeCommand(Command command), call command.execute()."
    ],
    "checks": [
      {
        "label": "Defines Command interface with execute()",
        "pattern": "interface\\s+Command[\\s\\S]*?void\\s+execute\\s*\\(\\s*\\)",
        "message": "Keep interface Command with void execute()."
      },
      {
        "label": "Declares executeCommand(Command)",
        "pattern": "public\\s+void\\s+executeCommand\\s*\\(\\s*Command\\s+\\w+\\s*\\)",
        "message": "Add public void executeCommand(Command command)."
      },
      {
        "label": "Calls command.execute()",
        "pattern": "\\w+\\.execute\\s*\\(\\s*\\)",
        "message": "Invoke command.execute()."
      }
    ]
  }
]
;
