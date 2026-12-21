window.JAVA_DOJO_LEVELS = [
  {
    id: "beginner",
    label: "Beginner",
    range: "Levels 1–4",
    focus: "Programming Fundamentals, Java Syntax, OOP, Core APIs",
    modules: [
      "1. Computer & Programming Fundamentals",
      "2. Java Development Environment",
      "3. Basic Programming Concepts",
      "4. Control Flow",
      "5. Object-Oriented Programming",
      "6. Core Java & Standard APIs"
    ]
  },
  {
    id: "intermediate",
    label: "Intermediate",
    range: "Levels 5–8",
    focus: "Intermediate Java, Advanced Language Features, JVM Basics, DSA",
    modules: [
      "7. Intermediate Java Development",
      "8. Advanced Language Features (Generics, Records, Sealed)",
      "9. JVM & Runtime Internals",
      "10. Data Structures & Algorithms"
    ]
  },
  {
    id: "advanced",
    label: "Advanced",
    range: "Levels 9–12",
    focus: "Design Patterns, Architecture, Databases/Persistence, Networking & APIs",
    modules: [
      "11. Design Patterns (Creational, Structural, Behavioral)",
      "12. Software Architecture & Engineering",
      "13. Database & Persistence (JDBC / JPA)",
      "14. Networking & Web APIs"
    ]
  },
  {
    id: "professional",
    label: "Professional",
    range: "Levels 13–16",
    focus: "Testing & QA, Concurrency & Parallelism, Security, Enterprise Frameworks",
    modules: [
      "15. Testing & Quality Assurance (JUnit, Mockito)",
      "16. Concurrency & Parallel Programming",
      "17. Security (OWASP, Auth, Crypto)",
      "18. Frameworks & Enterprise Development (Spring)"
    ]
  },
  {
    id: "expert",
    label: "Expert",
    range: "Levels 17–20",
    focus: "DevOps & Deployment, Distributed Systems, Specialized Domains, Capstone",
    modules: [
      "19. DevOps & Deployment (Docker, CI/CD, Observability)",
      "20. Distributed Systems (Messaging, Consensus, Resilience)",
      "21. Specialized Java Domains",
      "22. Professional Projects & Expert Topics"
    ]
  }
];

window.getJavaDojoLevel = function (item) {
  if (item.level) return item.level;
  const cat = (item.category || item.topic || item.title || "").toLowerCase();
  if (cat.includes("fundamental") || cat.includes("oop") || item.difficulty === "beginner") {
    return "beginner";
  }
  if (cat.includes("pattern") || cat.includes("design pattern")) {
    return "advanced";
  }
  if (item.id && (item.id.includes("completable") || item.id.includes("future"))) {
    return "professional";
  }
  if (item.difficulty === "intermediate") {
    return "intermediate";
  }
  if (item.difficulty === "advanced") {
    return "expert";
  }
  return "beginner";
};
