/* Integration Desk — Offline Reference Library (v1.0)
 * Structured with metadata matching specs.md Section 7:
 * source_type: official | standards | verified | community | note | ai_draft
 */

window.ID_DATA = {
  references: [
    // SAP CX & Emarsys
    {
      id: "emarsys-auth-oidc",
      category: "SAP CX & Emarsys",
      product: "SAP Emarsys",
      title: "OAuth 2.0 / OIDC & JWT Authentication",
      content_type: "reference",
      version_scope: "Current OAuth 2.0 flow",
      source_type: "official",
      source_title: "SAP Help Portal — Emarsys API",
      source_date: "2026-01-15",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["emarsys", "oauth", "oidc", "jwt", "auth", "wsse"],
      summary: "Modern authentication concepts for SAP Emarsys APIs using OAuth 2.0 / OpenID Connect and short-lived JWT access tokens, replacing legacy WSSE.",
      sections: [
        {
          heading: "Key Concepts",
          body: "Authenticate using client credentials to acquire a bearer JWT access token. Cache tokens in memory/secure store until shortly before expiry (e.g., refresh 60 seconds early) rather than requesting a new token on every API call."
        },
        {
          heading: "Required Headers",
          code: "Authorization: Bearer <access_token>\nContent-Type: application/json\nAccept: application/json"
        },
        {
          heading: "WSSE Migration Note",
          body: "Legacy WSSE authentication has been deprecated in favor of OAuth 2.0 / OIDC. Always verify your tenant's current migration deadline and required endpoint permissions in the official SAP Emarsys documentation."
        }
      ]
    },
    {
      id: "emarsys-rate-limits",
      category: "SAP CX & Emarsys",
      product: "SAP Emarsys",
      title: "Rate Limits, Retries & Idempotency",
      content_type: "reference",
      version_scope: "General API Design",
      source_type: "official",
      source_title: "SAP Emarsys API Guidelines",
      source_date: "2026-02-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["emarsys", "rate-limit", "429", "retry", "backoff", "idempotency"],
      summary: "How to handle throttling (HTTP 429), transient 5xx failures, and duplicate contact/event processing safely.",
      sections: [
        {
          heading: "Backoff Strategy",
          body: "On HTTP 429 or transient 502/503/504 responses, honor the Retry-After header when present. Otherwise use exponential backoff with jitter (e.g., 1s, 2s, 4s, 8s capped) and limit total retry attempts."
        },
        {
          heading: "Idempotency & Deduplication",
          body: "Use external identifiers (external_id) or correlation IDs so retried contact updates or event triggers do not create duplicates or send duplicate messages."
        }
      ]
    },
    // SAP Integration Suite
    {
      id: "sap-ci-iflow-basics",
      category: "Integration Suite",
      product: "SAP Cloud Integration",
      title: "iFlow Lifecycle, Headers & Exchange Properties",
      content_type: "reference",
      version_scope: "SAP Cloud Integration",
      source_type: "official",
      source_title: "SAP Help Portal — Cloud Integration",
      source_date: "2026-03-10",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["iflow", "headers", "properties", "content-modifier", "cpi"],
      summary: "Understanding the difference between Message Headers (propagated across HTTP/adapters) and Exchange Properties (internal to the iFlow).",
      sections: [
        {
          heading: "Headers vs. Exchange Properties",
          body: "Message Headers are sent to receiver systems (unless filtered by Allowed Headers) and received from senders. Exchange Properties remain strictly inside the iFlow processing context for the lifetime of the exchange."
        },
        {
          heading: "Standard Steps First",
          body: "Prefer standard iFlow steps (Content Modifier, Router, Splitter/Gather, Message Mapping, Value Mapping) over custom Groovy scripts whenever possible for easier upgrades and supportability."
        }
      ]
    },
    {
      id: "sap-ci-script-safety",
      category: "Integration Suite",
      product: "SAP Cloud Integration",
      title: "Groovy & JavaScript Runtime Compatibility Warning",
      content_type: "reference",
      version_scope: "Script step 1.x / 2.x",
      source_type: "official",
      source_title: "SAP Cloud Integration Scripting Guide",
      source_date: "2026-04-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["groovy", "javascript", "runtime", "compatibility", "cpi"],
      summary: "Critical runtime compatibility guidance: general Groovy/Java/JS code is NOT automatically compatible with SAP Cloud Integration.",
      sections: [
        {
          heading: "Runtime Constraints",
          body: "SAP Cloud Integration executes scripts against pinned runtime versions and specific allowed APIs (e.g., com.sap.gateway.ip.core.customdev.util.Message). Always confirm your tenant's Groovy version before using modern syntax."
        },
        {
          heading: "Memory & Thread Safety",
          body: "Avoid loading huge payloads fully into memory (use streams/readers where possible). Never store mutable message state in static variables."
        }
      ]
    },
    // Integration Fundamentals
    {
      id: "fund-http-status",
      category: "Fundamentals",
      product: "Vendor-Neutral",
      title: "HTTP Status Codes & Lifecycle",
      content_type: "reference",
      version_scope: "RFC 9110",
      source_type: "standards",
      source_title: "IETF RFC 9110 — HTTP Semantics",
      source_date: "2022-06-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["http", "rest", "status", "400", "401", "403", "404", "429", "500"],
      summary: "Quick reference for diagnosing HTTP response codes in enterprise integrations.",
      sections: [
        {
          heading: "Common Codes",
          code: "200 OK           — Request succeeded\n201 Created      — Resource created\n202 Accepted     — Accepted for async processing\n400 Bad Request  — Malformed syntax or invalid payload\n401 Unauthorized — Missing/invalid/expired credentials\n403 Forbidden    — Authenticated, but lacks permission/scope\n404 Not Found    — Wrong endpoint path or missing ID\n409 Conflict     — Duplicate record or state conflict\n429 Too Many Req — Rate limit exceeded (check Retry-After)\n500/502/503/504  — Remote server or gateway failure"
        },
        {
          heading: "Common Misconception",
          body: "401 means authentication failed (who are you?). 403 means authorization failed (you are authenticated, but not allowed to do this)."
        }
      ]
    },
    {
      id: "fund-oauth-jwt",
      category: "Fundamentals",
      product: "Vendor-Neutral",
      title: "OAuth 2.0, OIDC & JWT Essentials",
      content_type: "reference",
      version_scope: "RFC 6749 / RFC 7519",
      source_type: "standards",
      source_title: "IETF RFC 6749 & RFC 7519",
      source_date: "2022-01-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["oauth", "oidc", "jwt", "token", "security"],
      summary: "Plain-language breakdown of OAuth 2.0 flows, JWT structure (header.payload.signature), and token expiry.",
      sections: [
        {
          heading: "JWT Structure",
          body: "A JWT has three Base64URL-encoded segments separated by dots: Header (alg, typ), Payload (iss, sub, aud, exp, scope), and Signature. Never put secrets inside a JWT payload—it is encoded, not encrypted."
        },
        {
          heading: "Clock Skew",
          body: "Token validation can fail if client and server clocks drift. Check exp (expiration) and nbf (not before) claims against UTC time."
        }
      ]
    },
    // Architecture Patterns
    {
      id: "pat-async-queue",
      category: "Architecture Patterns",
      product: "SAP Integration Suite / General",
      title: "Asynchronous Queue & Dead-Letter Pattern",
      content_type: "reference",
      version_scope: "Enterprise Pattern",
      source_type: "verified",
      source_title: "Integration Architecture Handbook",
      source_date: "2026-01-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["async", "queue", "jms", "dlq", "dead-letter", "retry"],
      summary: "Decouple sender and receiver with a durable queue (e.g., JMS) to absorb traffic spikes and isolate poison messages.",
      sections: [
        {
          heading: "Flow Sequence",
          code: "Sender -> Validate & Acknowledge (202)\n       -> Durable Queue (JMS)\n       -> Consumer iFlow -> Target API\n          |-- Success -> Done\n          |-- Transient Error -> Retry with backoff\n          +-- Exhausted/Poison -> Dead-Letter Queue + Alert"
        },
        {
          heading: "Trade-offs",
          body: "Improves resilience and throughput, but introduces eventual consistency and requires monitoring/reprocessing tooling for dead-letter queues."
        }
      ]
    },
    {
      id: "pat-delta-sync",
      category: "Architecture Patterns",
      product: "SAP CX / Emarsys",
      title: "Delta Contact Synchronization",
      content_type: "reference",
      version_scope: "Batch / Near-Real-Time",
      source_type: "verified",
      source_title: "SAP CX Integration Notes",
      source_date: "2026-02-10",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["emarsys", "sync", "delta", "batch", "watermark"],
      summary: "Sync only changed records since the last successful watermark timestamp to minimize API calls and rate-limit pressure.",
      sections: [
        {
          heading: "Watermark Rule",
          body: "Persist the last successful run timestamp (in UTC) only after the entire batch succeeds. Add a small overlap window (e.g., 2 minutes) combined with idempotent upserts to avoid missing late-committed updates."
        }
      ]
    },
    {
      id: "emarsys-contacts-events",
      category: "SAP CX & Emarsys",
      product: "SAP Emarsys",
      title: "Contacts, External IDs & External Events",
      content_type: "reference",
      version_scope: "General API Design",
      source_type: "official",
      source_title: "SAP Help Portal — Emarsys API",
      source_date: "2026-02-15",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["emarsys", "contacts", "events", "external_id", "mapping"],
      summary: "Best practices for matching contacts via external identifiers, updating contact fields, and triggering external events.",
      sections: [
        {
          heading: "Key Identifier Strategy",
          body: "Avoid relying solely on mutable email addresses when a stable external_id exists. Define a single system of record for contact creation, opt-in status, and consent fields."
        },
        {
          heading: "Privacy & Payload Minimization",
          body: "Send only the contact fields required for segmentation or personalization. Never log raw PII or customer payloads in debug traces."
        }
      ]
    },
    {
      id: "sap-ci-adapters",
      category: "Integration Suite",
      product: "SAP Cloud Integration",
      title: "Adapters, Externalized Parameters & Security Material",
      content_type: "reference",
      version_scope: "SAP Cloud Integration",
      source_type: "official",
      source_title: "SAP Help Portal — Cloud Integration",
      source_date: "2026-03-20",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["cpi", "adapters", "odata", "http", "security", "parameters"],
      summary: "Keep iFlows portable across DEV, QAS, and PRD using Externalized Parameters and Security Material credential aliases.",
      sections: [
        {
          heading: "Externalized Parameters",
          body: "Externalize host URLs, timeouts, credential aliases, and retry counts so you never edit iFlow logic during transport between environments."
        },
        {
          heading: "Exception Subprocess",
          body: "Wrap processing in an Exception Subprocess to capture camelExceptionCaught details, attach the correlation ID, and send structured alerts or route to JMS dead-letter storage."
        }
      ]
    },
    {
      id: "fund-idempotency-correlation",
      category: "Fundamentals",
      product: "Vendor-Neutral",
      title: "Correlation IDs, Retry & Idempotency",
      content_type: "reference",
      version_scope: "Enterprise Integration",
      source_type: "standards",
      source_title: "Enterprise Integration Patterns",
      source_date: "2025-01-01",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["correlation-id", "retry", "idempotency", "observability"],
      summary: "How to trace requests across multiple systems and retry safely without creating duplicate records.",
      sections: [
        {
          heading: "Correlation ID Propagation",
          body: "Generate a UUID at the entry point if none is supplied (e.g., X-Correlation-ID) and pass it through every downstream HTTP call, queue message, and log entry."
        },
        {
          heading: "Idempotent Writes",
          body: "Design writes as upserts keyed by a stable business ID or idempotency key so a retried request produces the same final state."
        }
      ]
    },
    {
      id: "emarsys-abandoned-cart",
      category: "SAP CX & Emarsys",
      product: "SAP Emarsys",
      title: "Abandoned Cart & Edge Cases (Implementation Guide)",
      content_type: "reference",
      version_scope: "Emarsys / Engagement Cloud",
      source_type: "verified",
      source_title: "SAP CX & Emarsys Implementation Prep",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["emarsys", "automation", "abandoned-cart", "edge-cases", "interview"],
      summary: "End-to-end 10-step abandoned-cart automation flow and the most common production edge cases.",
      sections: [
        {
          heading: "10-Step Flow",
          code: "1. Collect cart & product data from commerce\n2. Send cart event to Emarsys\n3. Identify customer via contact identifier\n4. Trigger automation program (Automation Center / Interactions)\n5. Apply wait period\n6. Check whether customer already purchased\n7. Exclude opted-out / ineligible contacts\n8. Send personalized reminder\n9. Track engagement & conversion\n10. Monitor failures & validate behavior"
        },
        {
          heading: "Key Edge Cases",
          body: "Duplicate contacts (dedupe via consistent external_id), email changes, duplicate events (idempotency), purchase during wait period (exit condition), missing product data (fallback content), invalid emails (bounce suppression), unsubscribes (consent check), delayed events, API 429 rate limits, and failed imports."
        }
      ]
    },
    {
      id: "sap-cdp-overview",
      category: "SAP CX & Emarsys",
      product: "SAP CDP",
      title: "SAP CDP: Data Modeling & Identity Resolution",
      content_type: "reference",
      version_scope: "SAP Customer Data Platform",
      source_type: "official",
      source_title: "SAP Learning — Customer Data Platform",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["cdp", "profile", "activity", "identity-resolution", "audience", "interview"],
      summary: "Complete CDP flow: Source systems -> Ingestion -> Schema -> Identity resolution -> Unified profiles -> Indicators & segments -> Audiences -> Activation.",
      sections: [
        {
          heading: "Core Concepts",
          code: "Profile      — Customer attributes & identity data\nActivity     — Behavioral / transactional event\nSchema       — Fields and data types\nMatching rule — Criteria linking records to the same customer\nMerge rule   — Logic for combining conflicting values\nIndicator    — Calculated customer metric\nSegment      — Group matching defined criteria\nAudience     — Selected population for outbound activation"
        },
        {
          heading: "Omnichannel Design Questions",
          body: "What is the primary identifier? How do you handle guest checkouts with a different email? How do you match online vs. offline customers, resolve conflicting profile values, and propagate consent changes?"
        }
      ]
    },
    {
      id: "sap-cdc-ciam",
      category: "SAP CX & Emarsys",
      product: "SAP CDC",
      title: "SAP CDC / CIAM: Identity, Authentication & Consent",
      content_type: "reference",
      version_scope: "SAP Customer Data Cloud (Gigya)",
      source_type: "official",
      source_title: "SAP Learning — Customer Data Cloud",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["cdc", "ciam", "gigya", "sso", "consent", "websdk", "interview"],
      summary: "Customer identity, registration/login, account schema, screensets, Web SDK, REST APIs, SSO, consent, and B2B CIAM.",
      sections: [
        {
          heading: "CDC vs. CDP (Classic Interview Question)",
          body: "CDC establishes and maintains authenticated/registered customer identity, account attributes, consent, and access rights. CDP aggregates data across systems, resolves identities with matching/merge rules, and builds a unified profile for analytics and activation."
        },
        {
          heading: "Core Implementation Areas",
          body: "Site console & API keys, account schema, lite vs. full registration, screensets, Web SDK events, REST APIs, OAuth/tokens, SSO & federation, auditable consent, and B2B organizations/roles."
        }
      ]
    },
    {
      id: "sap-transport-lifecycle",
      category: "Integration Suite",
      product: "SAP CX / CPI",
      title: "Transport, Deployment & Production Support (DEV -> PROD)",
      content_type: "reference",
      version_scope: "Project Lifecycle",
      source_type: "verified",
      source_title: "SAP CX & Emarsys Implementation Prep",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["transport", "deployment", "dev", "qa", "uat", "prod", "hypercare"],
      summary: "How real enterprise teams move artifacts safely from DEV -> QA -> UAT -> PROD -> Hypercare.",
      sections: [
        {
          heading: "Lifecycle Phases",
          code: "DEV       — Configure tenant, build iFlows, schemas & campaigns\nQA        — Deploy artifacts, test integrations & journeys\nUAT       — Business users validate functional requirements\nPROD      — Deploy approved artifacts, prod credentials, go-live\nHypercare — Monitor failures, fix issues & validate outcomes"
        },
        {
          heading: "Key Distinction",
          body: "Do not assume Emarsys tenant configuration is transported the same way as a CPI iFlow. Always separate environment-specific config (URLs, credentials) from deployable artifacts, and document rollback steps and smoke tests."
        }
      ]
    },
    {
      id: "sap-7day-prep-links",
      category: "SAP CX & Emarsys",
      product: "SAP Learning",
      title: "7-Day Prep Plan, Interview Q&A & Official Video Links",
      content_type: "reference",
      version_scope: "Career & Certification",
      source_type: "official",
      source_title: "SAP Learning & Certification",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["learning", "videos", "certification", "interview", "7-day"],
      summary: "Structured 7-day study plan, all 30 technical interview questions, official SAP Learning links, and honest positioning.",
      sections: [
        {
          heading: "7-Day Plan",
          code: "Day 1 — Emarsys fundamentals (contacts, segments, campaigns)\nDay 2 — Emarsys automation (abandoned cart & welcome journeys)\nDay 3 — SAP CDP (data model & identity resolution)\nDay 4 — SAP CDC (identity, registration, schema & consent)\nDay 5 — SAP CPI (iFlow, mapping, Groovy & error handling)\nDay 6 — End-to-end architecture & edge cases\nDay 7 — Mock interview & deployment/hypercare lifecycle"
        },
        {
          heading: "Official SAP Video & Product References",
          code: "SAP Learning (courses & videos): https://learning.sap.com/\nSAP Training & Certification:    https://training.sap.com/\nSAP Integration Suite:           https://www.sap.com/products/technology-platform/integration-suite.html\nSAP Customer Data Platform:      https://www.sap.com/products/customer-data-platform.html\nSAP Customer Data Cloud:         https://www.sap.com/products/customer-data-cloud.html\nSAP Emarsys Customer Engagement: https://www.sap.com/products/crm/emarsys-customer-engagement.html"
        },
        {
          heading: "All 30 Technical Interview Questions",
          code: "Emarsys:\n 1. How do you implement an abandoned-cart journey?\n 2. How do you synchronize contacts from an external CRM?\n 3. How do you prevent duplicate contacts?\n 4. What is the difference between Automation Center and Interactions?\n 5. How do you troubleshoot a campaign that is not sending?\n 6. How do you handle unsubscribed contacts and deliverability?\n\nCDP:\n 7. What is identity resolution?\n 8. Difference between a unified profile and a contextual profile?\n 9. How do you design a customer schema?\n10. How do matching and merge rules work?\n11. How do you activate a CDP audience in Emarsys?\n\nCDC:\n12. What is SAP CDC used for?\n13. How do registration and authentication flows work?\n14. How do you configure customer consent?\n15. How do you integrate CDC with an external application?\n\nCPI:\n16. How do you design an iFlow?\n17. How do you handle API authentication?\n18. How do you implement error handling and retries?\n19. How do you monitor and replay failed messages?\n20. How do you deploy an integration from DEV to QA to PROD?\n\nProject & Production Support:\n21. How do you validate source data before loading it?\n22. How do you handle a customer record that exists in multiple systems?\n23. How do you troubleshoot a campaign receiving no eligible contacts?\n24. How do you test an integration without sending real campaigns?\n25. What checks do you perform before production go-live?\n26. How do you handle a failed deployment or rollback?\n27. How do you monitor integration and campaign performance after go-live?\n28. How do you handle consent discrepancies across platforms?\n29. How do you document field mappings and interface contracts?\n30. How do you distinguish a data issue, configuration issue and integration issue?"
        }
      ]
    },
    {
      id: "sap-retail-e2e-exercise",
      category: "Architecture Patterns",
      product: "SAP CX Portfolio",
      title: "End-to-End Retail Architecture Exercise (All 4 Products)",
      content_type: "reference",
      version_scope: "CDC + CPI + CDP + Emarsys",
      source_type: "verified",
      source_title: "SAP CX & Emarsys Implementation Prep",
      source_date: "2026-12-21",
      verified_date: "2026-12-21",
      status: "current",
      tags: ["architecture", "cdc", "cdp", "cpi", "emarsys", "exercise"],
      summary: "Complete retail customer lifecycle blueprint connecting Web/Mobile/Commerce/CRM through CDC, CPI, CDP, and Emarsys.",
      sections: [
        {
          heading: "Example Architecture",
          code: "Web / Mobile / Commerce / CRM\n            |\n            v\n   SAP CDC / CIAM\n   Registration, login, identity & consent\n            |\n            v\n SAP Integration Suite / CPI\n Validation, transformation, routing, retries & monitoring\n            |\n       +----+----+\n       |         |\n       v         v\n   SAP CDP    SAP Emarsys\n   Ingestion  Contacts / events\n   Identity   Segments / campaigns\n   Audiences  Automation / personalization\n       |         ^\n       +---------+\n     Audience activation"
        },
        {
          heading: "What to Design & Document",
          body: "Customer identity & identifier strategy, profile & event schemas, source-to-target field mapping, consent & suppression logic, data ingestion, duplicate handling & idempotency, segment & audience logic, campaign/automation flow, API authentication, error handling & retries, monitoring & reconciliation, DEV/QA/UAT/PROD deployment plan, and test cases with acceptance criteria."
        }
      ]
    }
  ],

  recipes: [
    {
      id: "rec-groovy-body",
      title: "Read & Set Message Body Safely (Groovy)",
      language: "groovy",
      runtime: "SAP CI Groovy 2.4.x",
      tags: ["groovy", "cpi", "message-body"],
      source_type: "official",
      warning: "Verify your SAP Cloud Integration tenant Groovy version before deploying.",
      input: '{"email": "ada@example.com", "status": "active"}',
      code: `import com.sap.gateway.ip.core.customdev.util.Message
import groovy.json.JsonSlurper
import groovy.json.JsonOutput

def Message processData(Message message) {
    def body = message.getBody(String) as String
    def data = new JsonSlurper().parseText(body)

    def output = [
        contactEmail: data?.email?.trim()?.toLowerCase(),
        isActive    : data?.status == 'active'
    ]

    message.setHeader('Content-Type', 'application/json')
    message.setBody(JsonOutput.toJson(output))
    return message
}`,
      expected: '{"contactEmail":"ada@example.com","isActive":true}',
      explanation: "Reads the incoming body as a String, parses JSON safely with null-safe navigation (?.), normalizes the email, and writes the mapped JSON back to the message body."
    },
    {
      id: "rec-js-dedupe",
      title: "Deduplicate Contact Records by Key (JavaScript)",
      language: "javascript",
      runtime: "Node 18+ / Browser ES2020",
      tags: ["javascript", "dedupe", "array", "mapping"],
      source_type: "verified",
      warning: "For SAP CI JavaScript step, check ES5/ES6 compatibility of your runtime.",
      input: '[{"id":"1","email":"a@x.com"},{"id":"1","email":"a@x.com"},{"id":"2","email":"b@x.com"}]',
      code: `function dedupeById(records) {
  const seen = new Set();
  return records.filter((item) => {
    const key = String(item?.id ?? "").trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}`,
      expected: '[{"id":"1","email":"a@x.com"},{"id":"2","email":"b@x.com"}]',
      explanation: "Uses a Set for O(n) deduplication while preserving the first occurrence of each non-empty ID."
    },
    {
      id: "rec-python-diff",
      title: "Validate Required Fields in JSON (Python)",
      language: "python",
      runtime: "Python 3.10+",
      tags: ["python", "validation", "json"],
      source_type: "verified",
      warning: "Local utility script—cannot be executed directly inside SAP Cloud Integration.",
      input: '{"email": "test@example.com", "externalId": ""}',
      code: `def validate_required(payload: dict, required: list[str]) -> list[str]:
    missing = []
    for field in required:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
    return missing

# missing = validate_required(payload, ["email", "externalId"])
# -> ["externalId"]`,
      expected: '["externalId"]',
      explanation: "Checks both None values and whitespace-only strings to catch empty required fields before sending to a target API."
    },
    {
      id: "rec-xpath-ns",
      title: "Namespace-Safe XPath Expression",
      language: "xpath",
      runtime: "XPath 1.0 / 2.0",
      tags: ["xpath", "xml", "namespace"],
      source_type: "standards",
      warning: "Using local-name() avoids namespace prefix issues but can match unintended elements with identical names.",
      input: '<ns0:Order xmlns:ns0="urn:example:order"><ns0:Id>42</ns0:Id></ns0:Order>',
      code: `//*[local-name()='Order']/*[local-name()='Id']/text()`,
      expected: '42',
      explanation: "When XML prefixes vary between environments, local-name() helps inspect values quickly. In production iFlows, prefer binding the explicit namespace prefix."
    },
    {
      id: "rec-sql-dupe",
      title: "Find Duplicate External IDs (SQL)",
      language: "sql",
      runtime: "ANSI SQL",
      tags: ["sql", "dedupe", "reconciliation"],
      source_type: "verified",
      warning: "Use read-only replicas or staging tables for reconciliation queries.",
      input: "contacts(external_id, email)",
      code: `SELECT external_id, COUNT(*) AS cnt
FROM contacts
GROUP BY external_id
HAVING COUNT(*) > 1
ORDER BY cnt DESC;`,
      expected: "Rows where external_id appears more than once.",
      explanation: "Quick reconciliation query to detect duplicate customer identifiers before or after a batch synchronization."
    },
    {
      id: "rec-groovy-headers-props",
      title: "Read & Set Headers and Exchange Properties (Groovy)",
      language: "groovy",
      runtime: "SAP CI Groovy 2.4.x",
      tags: ["groovy", "cpi", "headers", "properties"],
      source_type: "official",
      warning: "Remember: Headers propagate to receivers (if allowed), Properties stay internal to the iFlow.",
      input: "Incoming HTTP header: X-Correlation-ID (optional)",
      code: `import com.sap.gateway.ip.core.customdev.util.Message

def Message processData(Message message) {
    def headers = message.getHeaders()
    def props = message.getProperties()

    def corrId = headers.get('X-Correlation-ID') ?: UUID.randomUUID().toString()
    message.setHeader('X-Correlation-ID', corrId)
    message.setProperty('correlationId', corrId)
    message.setProperty('sourceSystem', props.get('sourceSystem') ?: 'unknown')
    return message
}`,
      expected: "Header X-Correlation-ID and Exchange Property correlationId are both guaranteed to be populated.",
      explanation: "Propagates an existing correlation ID or generates a new UUID so every downstream call and log entry can be traced."
    },
    {
      id: "rec-groovy-exception-log",
      title: "Log Sanitized Exception Details (Groovy)",
      language: "groovy",
      runtime: "SAP CI Groovy 2.4.x",
      tags: ["groovy", "cpi", "exception", "logging", "mpl"],
      source_type: "official",
      warning: "Never attach raw payloads containing PII or credentials to Message Processing Logs (MPL).",
      input: "Exception Subprocess with CamelExceptionCaught property",
      code: `import com.sap.gateway.ip.core.customdev.util.Message

def Message processData(Message message) {
    def ex = message.getProperty('CamelExceptionCaught')
    def corrId = message.getProperty('correlationId') ?: 'n/a'
    def errMsg = ex ? ex.getMessage() : 'Unknown exception'

    def log = messageLogFactory.getMessageLog(message)
    if (log != null) {
        log.addAttachmentAsString(
            "ErrorSummary",
            "correlationId=\${corrId}\\nexception=\${ex?.class?.simpleName}\\nmessage=\${errMsg}",
            "text/plain"
        )
    }
    return message
}`,
      expected: "MPL attachment 'ErrorSummary' with correlation ID, exception class, and message.",
      explanation: "Safely captures diagnostic metadata inside an Exception Subprocess without leaking sensitive payloads."
    },
    {
      id: "rec-groovy-json-builder",
      title: "Build Nested JSON Payload (Groovy)",
      language: "groovy",
      runtime: "SAP CI Groovy 2.4.x",
      tags: ["groovy", "cpi", "json", "mapping"],
      source_type: "official",
      warning: "Check null-safety before calling .trim() or .toUpperCase() on input fields.",
      input: '{"firstName":"Ada","lastName":"Lovelace","country":"uk"}',
      code: `import com.sap.gateway.ip.core.customdev.util.Message
import groovy.json.JsonSlurper
import groovy.json.JsonBuilder

def Message processData(Message message) {
    def src = new JsonSlurper().parseText(message.getBody(String))
    def builder = new JsonBuilder()
    builder {
        externalId src.id ?: ''
        profile {
            firstName src.firstName?.trim()
            lastName  src.lastName?.trim()
            country   src.country?.toUpperCase()
        }
    }
    message.setHeader('Content-Type', 'application/json')
    message.setBody(builder.toString())
    return message
}`,
      expected: '{"externalId":"","profile":{"firstName":"Ada","lastName":"Lovelace","country":"UK"}}',
      explanation: "Uses Groovy's built-in JsonBuilder to construct clean nested JSON without manual string concatenation."
    },
    {
      id: "rec-groovy-xml-slurper",
      title: "Parse XML Safely with XmlSlurper (Groovy)",
      language: "groovy",
      runtime: "SAP CI Groovy 2.4.x",
      tags: ["groovy", "cpi", "xml", "xmlslurper"],
      source_type: "official",
      warning: "For very large XML files, prefer streaming/XSLT over parsing the whole DOM into memory.",
      input: '<Order><Id>10042</Id><Customer><Email>ada@example.com</Email></Customer></Order>',
      code: `import com.sap.gateway.ip.core.customdev.util.Message

def Message processData(Message message) {
    def xml = new XmlSlurper(false, false).parseText(message.getBody(String))
    def orderId = xml.Id.text()
    def email = xml.Customer.Email.text()

    message.setProperty('orderId', orderId)
    message.setProperty('customerEmail', email)
    return message
}`,
      expected: "Exchange properties orderId='10042' and customerEmail='ada@example.com'.",
      explanation: "Passing (false, false) disables validation and namespace awareness for simple quick extraction. Enable namespace awareness when strict schema handling is required."
    },
    {
      id: "rec-js-retry-backoff",
      title: "HTTP Retry with Exponential Backoff + Jitter (JS)",
      language: "javascript",
      runtime: "Node 18+ / Browser ES2020",
      tags: ["javascript", "retry", "backoff", "429", "http"],
      source_type: "verified",
      warning: "Only retry idempotent requests or transient status codes (429, 502, 503, 504).",
      input: "fetchWithRetry(() => fetch(url), 4, 500)",
      code: `async function fetchWithRetry(fn, maxAttempts = 4, baseMs = 500) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fn();
    if (res.ok || ![429, 502, 503, 504].includes(res.status) || attempt === maxAttempts) {
      return res;
    }
    const retryAfter = Number(res.headers.get("Retry-After"));
    const jitter = Math.random() * 200;
    const waitMs = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter * 1000
      : baseMs * Math.pow(2, attempt - 1) + jitter;
    await new Promise((r) => setTimeout(r, waitMs));
  }
}`,
      expected: "Retries transient HTTP failures while honoring Retry-After when present.",
      explanation: "Prevents thundering-herd retries during API throttling or brief downstream outages."
    },
    {
      id: "rec-js-flatten-json",
      title: "Flatten Nested JSON Object (JavaScript)",
      language: "javascript",
      runtime: "Node 18+ / Browser ES2020",
      tags: ["javascript", "json", "flatten", "mapping"],
      source_type: "verified",
      warning: "Arrays are kept as values by default; expand them explicitly if your target schema expects indexed keys.",
      input: '{"user":{"id":7,"address":{"city":"Berlin"}}}',
      code: `function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj || {})) {
    const key = prefix ? \`\${prefix}.\${k}\` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      flatten(v, key, out);
    } else {
      out[key] = v;
    }
  }
  return out;
}`,
      expected: '{"user.id":7,"user.address.city":"Berlin"}',
      explanation: "Useful for comparing payloads, exporting flat CSVs, or generating field-mapping catalogs."
    },
    {
      id: "rec-js-oauth-body",
      title: "Build OAuth 2.0 Client Credentials Body (JS)",
      language: "javascript",
      runtime: "Node 18+ / Browser ES2020",
      tags: ["javascript", "oauth", "token", "http"],
      source_type: "standards",
      warning: "Never hardcode client_secret in source code; read it from secure environment/secret storage.",
      input: "clientId, clientSecret, scope",
      code: `const body = new URLSearchParams({
  grant_type: "client_credentials",
  client_id: process.env.CLIENT_ID,
  client_secret: process.env.CLIENT_SECRET,
  scope: process.env.OAUTH_SCOPE || ""
});

// Header: Content-Type: application/x-www-form-urlencoded`,
      expected: "grant_type=client_credentials&client_id=...&client_secret=...",
      explanation: "Properly URL-encodes all OAuth 2.0 token request parameters using URLSearchParams."
    },
    {
      id: "rec-py-csv-jsonl",
      title: "Convert CSV to JSONL Stream (Python)",
      language: "python",
      runtime: "Python 3.10+",
      tags: ["python", "csv", "json", "batch"],
      source_type: "verified",
      warning: "Use utf-8-sig if the input CSV starts with a UTF-8 BOM from Excel.",
      input: "contacts.csv",
      code: `import csv, json

def csv_to_jsonl(src_path: str, dst_path: str) -> int:
    count = 0
    with open(src_path, newline="", encoding="utf-8-sig") as f_in, \\
         open(dst_path, "w", encoding="utf-8") as f_out:
        for row in csv.DictReader(f_in):
            f_out.write(json.dumps(row, ensure_ascii=False) + "\\n")
            count += 1
    return count`,
      expected: "One JSON object per line written to dst_path.",
      explanation: "Streams line-by-line so large batch exports never exhaust local memory."
    },
    {
      id: "rec-sql-watermark",
      title: "Delta Sync Watermark Query (SQL)",
      language: "sql",
      runtime: "ANSI SQL",
      tags: ["sql", "delta", "sync", "watermark"],
      source_type: "verified",
      warning: "Always store and compare timestamps in UTC and include a small overlap window with idempotent upserts.",
      input: ":last_sync_utc (timestamp)",
      code: `SELECT id, external_id, email, updated_at
FROM contacts
WHERE updated_at >= :last_sync_utc
ORDER BY updated_at ASC
LIMIT 1000;`,
      expected: "Changed rows since the last successful sync watermark, ordered for safe pagination.",
      explanation: "Avoids full-table syncs and keeps downstream API rate-limit usage predictable."
    },
    {
      id: "rec-sql-orphans",
      title: "Find Orphan Events Without Matching Contact (SQL)",
      language: "sql",
      runtime: "ANSI SQL",
      tags: ["sql", "reconciliation", "events", "join"],
      source_type: "verified",
      warning: "Ensure external_id is indexed on both tables before running on large datasets.",
      input: "events(id, external_id), contacts(external_id)",
      code: `SELECT e.id, e.external_id
FROM events e
LEFT JOIN contacts c ON c.external_id = e.external_id
WHERE c.external_id IS NULL;`,
      expected: "All events whose external_id does not exist in contacts.",
      explanation: "Helps diagnose failed event triggers or race conditions where events arrive before contact sync completes."
    },
    {
      id: "rec-xslt-strip-pii",
      title: "XSLT Identity Transform — Strip Sensitive Field",
      language: "xslt",
      runtime: "XSLT 1.0 / 2.0",
      tags: ["xslt", "xml", "privacy", "masking"],
      source_type: "standards",
      warning: "Adjust element names/namespaces to match your exact message schema.",
      input: "<Order><Id>1</Id><CreditCard>4111-XXXX</CreditCard></Order>",
      code: `<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="xml" indent="yes"/>
  <xsl:template match="@*|node()">
    <xsl:copy>
      <xsl:apply-templates select="@*|node()"/>
    </xsl:copy>
  </xsl:template>
  <!-- Drop sensitive element -->
  <xsl:template match="CreditCard"/>
</xsl:stylesheet>`,
      expected: "<Order><Id>1</Id></Order>",
      explanation: "Standard identity transform with an empty template rule to strip sensitive fields before logging or forwarding."
    }
  ],

  troubleshooting: [
    {
      id: "ts-401",
      code: "401",
      title: "HTTP 401 — Authentication Failure / Expired JWT",
      keywords: ["401", "unauthorized", "jwt", "expired", "token", "oauth", "wsse"],
      symptoms: "Receiver returns 401 Unauthorized or invalid_token.",
      causes: [
        "Access token expired or missing Bearer prefix",
        "Client ID / Client Secret mismatch between environments",
        "Legacy WSSE credentials used on an OAuth 2.0 endpoint",
        "Clock skew causing token nbf/exp check failure"
      ],
      checks: [
        "Confirm token endpoint URL and grant_type match target tenant.",
        "Check Authorization header format: Bearer <token> (no extra quotes/spaces).",
        "Verify credential alias in SAP Security Material.",
        "Decode JWT exp claim locally (never paste production secrets externally)."
      ],
      resolution: "Refresh the token prior to expiry, update the tenant-specific credential alias, and avoid hardcoding tokens."
    },
    {
      id: "ts-403",
      code: "403",
      title: "HTTP 403 — Authorization / Missing Permission",
      keywords: ["403", "forbidden", "permission", "scope", "role", "access denied"],
      symptoms: "Authentication succeeds, but API rejects the request with 403 Forbidden.",
      causes: [
        "API user/client lacks the required endpoint permission or OAuth scope",
        "IP allowlist blocks the middleware egress IP",
        "Wrong environment/tenant targeted"
      ],
      checks: [
        "Inspect granted scopes inside the JWT payload.",
        "Verify endpoint permissions in the target platform (e.g., Emarsys).",
        "Confirm outbound IP allowlisting if enabled."
      ],
      resolution: "Grant only the least-privilege scope required for the endpoint and re-test."
    },
    {
      id: "ts-429",
      code: "429",
      title: "HTTP 429 — Rate Limit / Throttling",
      keywords: ["429", "rate limit", "too many requests", "throttle", "retry-after"],
      symptoms: "Requests succeed intermittently and fail with 429 during batch loads.",
      causes: [
        "Concurrency too high during bulk sync",
        "Missing Retry-After handling",
        "Full sync running instead of delta sync"
      ],
      checks: [
        "Check Retry-After header in response.",
        "Review iFlow Splitter/parallelism settings.",
        "Check whether batch/bulk endpoints are available."
      ],
      resolution: "Reduce concurrency, implement exponential backoff with jitter, and switch to delta/batch synchronization."
    },
    {
      id: "ts-5xx",
      code: "500",
      title: "HTTP 5xx — Remote Service or Gateway Failure",
      keywords: ["500", "502", "503", "504", "timeout", "bad gateway", "internal server error"],
      symptoms: "Target system fails with 500/502/503/504 or connection timeout.",
      causes: [
        "Downstream outage or maintenance window",
        "Payload size or query exceeding remote timeout",
        "Unhandled exception in receiver service"
      ],
      checks: [
        "Check vendor status page or target system logs.",
        "Record correlation ID and timestamp for vendor support.",
        "Test with a minimal sanitized payload."
      ],
      resolution: "Queue failed messages for controlled retry with backoff and route exhausted messages to a dead-letter queue."
    },
    {
      id: "ts-json",
      code: "JSON",
      title: "Invalid JSON / Mapping / Type Conversion Error",
      keywords: ["json", "parse", "unexpected token", "null", "mapping", "type", "nan"],
      symptoms: "Script or mapping step throws parsing error, NullPointerException, or schema mismatch.",
      causes: [
        "HTML error page returned instead of JSON (check Content-Type)",
        "Unexpected null or missing optional field",
        "Trailing commas or invalid character encoding (non-UTF-8)"
      ],
      checks: [
        "Validate the sanitized payload in Payload Lab.",
        "Confirm HTTP Content-Type is application/json.",
        "Check null-handling and default values in mapping."
      ],
      resolution: "Validate incoming Content-Type and required fields early; use null-safe navigation."
    },
    {
      id: "ts-409",
      code: "409",
      title: "HTTP 409 — Conflict or Duplicate Record",
      keywords: ["409", "conflict", "duplicate", "already exists", "idempotency"],
      symptoms: "POST request fails because a record with the same external ID or email already exists.",
      causes: [
        "Retry after a network timeout where the first request actually succeeded",
        "Missing upsert logic",
        "Concurrent updates colliding on the same record"
      ],
      checks: [
        "Check whether the target API supports an upsert endpoint (PUT/PATCH).",
        "Verify correlation IDs and retry logs."
      ],
      resolution: "Switch to idempotent upsert semantics or query-then-update carefully."
    },
    {
      id: "ts-tls",
      code: "TLS",
      title: "TLS / SSL Certificate Handshake Failure",
      keywords: ["tls", "ssl", "certificate", "pkix", "handshake", "expired cert"],
      symptoms: "Adapter fails with PKIX path building failed or SSLHandshakeException.",
      causes: [
        "Receiver certificate expired or rotated",
        "Missing intermediate/root CA in middleware keystore",
        "Hostname mismatch between URL and certificate SAN"
      ],
      checks: [
        "Verify certificate chain and expiration date.",
        "Check SAP Cloud Integration Keystore entries."
      ],
      resolution: "Import the updated root/intermediate CA certificate into the keystore and re-test."
    }
  ],

  defaultChecklist: [
    { id: "chk-1", text: "Business purpose and trigger documented", done: false },
    { id: "chk-2", text: "Source and target systems identified", done: false },
    { id: "chk-3", text: "Data model, required fields, and null-handling defined", done: false },
    { id: "chk-4", text: "Authentication method and required scopes confirmed", done: false },
    { id: "chk-5", text: "Rate limits, pagination, and retry/backoff strategy set", done: false },
    { id: "chk-6", text: "Idempotency / duplicate-processing handling verified", done: false },
    { id: "chk-7", text: "Error handling, dead-letter queue, and alerting configured", done: false },
    { id: "chk-8", text: "No customer credentials or PII stored in logs/examples", done: false }
  ],

  interviewQuestions: [
    { id: "iq-1", cat: "Emarsys", q: "How do you implement an abandoned-cart journey?", a: "Capture cart & product events from commerce, send to Emarsys, identify contact via stable external_id, trigger an automation, wait, check if purchased (exit condition), exclude opted-out contacts, send personalized reminder, and monitor failures." },
    { id: "iq-2", cat: "Emarsys", q: "How do you synchronize contacts from an external CRM?", a: "Use delta sync (watermark timestamp in UTC) via REST API or SFTP/CSV import, keyed on a stable external_id, with field validation, consent mapping, and idempotent upserts." },
    { id: "iq-3", cat: "Emarsys", q: "How do you prevent duplicate contacts?", a: "Standardize on one primary identifier (e.g., external_id instead of mutable email), normalize casing/whitespace before sending, and enforce upsert semantics rather than blind inserts." },
    { id: "iq-4", cat: "Emarsys", q: "What is the difference between Automation Center and Interactions?", a: "Automation Center is ideal for scheduled/batch and recurring journeys; Interactions is event-driven for near-real-time reactions to external/transactional triggers." },
    { id: "iq-5", cat: "Emarsys", q: "How do you troubleshoot a campaign that is not sending?", a: "Check contact eligibility & segment size, opt-in/consent status, suppression/bounce lists, entry/exit criteria, trigger payload logs, and sender domain authentication." },
    { id: "iq-6", cat: "Emarsys", q: "How do you handle unsubscribed contacts and deliverability?", a: "Enforce opt-in/consent before every send, respect hard bounces & suppressions, authenticate sending domains (SPF/DKIM/DMARC), and keep unsubscribe sync bidirectional." },
    { id: "iq-7", cat: "CDP", q: "What is identity resolution?", a: "Linking fragmented customer records from multiple source systems (web, mobile, store, CRM) into a single unified profile using configured matching and merge rules." },
    { id: "iq-8", cat: "CDP", q: "What is the difference between a unified profile and a contextual profile?", a: "A contextual profile reflects data scoped to a single source/business unit; a unified profile merges multiple contextual profiles into one consolidated customer view." },
    { id: "iq-9", cat: "CDP", q: "How do you design a customer schema?", a: "Separate stable attributes (Profile: ID, email, language, country) from behavioral/transactional events (Activity: order ID, timestamp, SKU, total) and consent records (channel, purpose, status, source)." },
    { id: "iq-10", cat: "CDP", q: "How do matching and merge rules work?", a: "Matching rules define which identifiers link records (e.g., deterministic CRM ID or email). Merge rules define which value wins on conflict (e.g., most recent timestamp or trusted system priority)." },
    { id: "iq-11", cat: "CDP", q: "How do you activate a CDP audience in Emarsys?", a: "Define indicators and a segment in CDP, build an audience, configure Emarsys as an outbound application, map identifier & consent fields, and trigger sync/activation." },
    { id: "iq-12", cat: "CDC", q: "What is SAP CDC used for?", a: "Customer Identity and Access Management (CIAM): registration, login, logout, account schema, screensets, SSO, profile management, and auditable consent." },
    { id: "iq-13", cat: "CDC", q: "How do registration and authentication flows work?", a: "Via Screensets / Web SDK on the frontend or REST APIs on the backend. Users register (lite or full), verify identity, receive session/JWT tokens, and link accounts if needed." },
    { id: "iq-14", cat: "CDC", q: "How do you configure customer consent?", a: "Define consent statements/purposes in the schema, capture explicit opt-in/out with timestamp and source, keep an audit trail, and propagate changes downstream to CDP/Emarsys." },
    { id: "iq-15", cat: "CDC", q: "How do you integrate CDC with an external application?", a: "Use the Web SDK for client-side events, REST APIs for server-side profile operations, OAuth/OIDC/SSO for federation, and webhooks/CPI to sync profile & consent updates." },
    { id: "iq-16", cat: "CPI", q: "How do you design an iFlow?", a: "Pick sender/receiver adapters, externalize environment parameters, validate payload early, use standard steps (Content Modifier, Router, Message Mapping) before Groovy, and wrap errors in an Exception Subprocess." },
    { id: "iq-17", cat: "CPI", q: "How do you handle API authentication?", a: "Store credentials/secrets in SAP Security Material (never hardcoded), use OAuth 2.0 client credentials or certificate auth, and reference aliases via externalized parameters." },
    { id: "iq-18", cat: "CPI", q: "How do you implement error handling and retries?", a: "Use an Exception Subprocess to log correlation ID + sanitized error summary, honor Retry-After on HTTP 429, apply exponential backoff for transient 5xx, and route poison messages to a JMS dead-letter queue." },
    { id: "iq-19", cat: "CPI", q: "How do you monitor and replay failed messages?", a: "Monitor Message Processing Logs (MPL) by status and correlation ID. For async failures, persist payloads in JMS/Data Store so they can be replayed safely once the target recovers." },
    { id: "iq-20", cat: "CPI", q: "How do you deploy an integration from DEV to QA to PROD?", a: "Externalize host URLs, timeouts, and credential aliases; version/document the package; transport deployable artifacts through DEV -> QA -> UAT -> PROD; and run smoke tests post-deploy." },
    { id: "iq-21", cat: "Support", q: "How do you validate source data before loading it?", a: "Check required fields, data types, encoding (UTF-8), date/time format (UTC ISO-8601), identifier presence, and Content-Type before mapping or sending downstream." },
    { id: "iq-22", cat: "Support", q: "How do you handle a customer record that exists in multiple systems?", a: "Establish a system of record per attribute, use a consistent external_id/cross-reference mapping, and apply explicit merge rules for conflicting fields." },
    { id: "iq-23", cat: "Support", q: "How do you troubleshoot a campaign receiving no eligible contacts?", a: "Check segment criteria, consent/opt-in flags, data import timing/errors, identifier mismatches, and suppression lists." },
    { id: "iq-24", cat: "Support", q: "How do you test an integration without sending real campaigns?", a: "Use non-production tenants/sandboxes, test contact lists/allowlists, mocked receivers, and dry-run/staging flags before go-live." },
    { id: "iq-25", cat: "Support", q: "What checks do you perform before production go-live?", a: "Verify prod endpoints & credentials, externalized parameters, retry/DLQ alerts, consent handling, smoke tests, monitoring dashboards, and a documented rollback plan." },
    { id: "iq-26", cat: "Support", q: "How do you handle a failed deployment or rollback?", a: "Stop affected traffic/triggers, revert to the last known-good artifact version, check for partial writes using correlation IDs, reconcile data, and document root cause." },
    { id: "iq-27", cat: "Support", q: "How do you monitor integration and campaign performance after go-live?", a: "Track MPL error rates, latency, HTTP 429/5xx counts, queue depth, import reconciliation counts, bounce rates, and campaign delivery/conversion KPIs." },
    { id: "iq-28", cat: "Support", q: "How do you handle consent discrepancies across platforms?", a: "Treat the latest explicit opt-out as authoritative (fail-safe for compliance), reconcile timestamps across CDC/CDP/Emarsys, and fix the failing sync path." },
    { id: "iq-29", cat: "Support", q: "How do you document field mappings and interface contracts?", a: "Maintain a mapping table with source/target field, type, required/optional, transformation rule, default/null policy, plus sample sanitized request/response payloads." },
    { id: "iq-30", cat: "Support", q: "How do you distinguish a data issue, configuration issue and integration issue?", a: "Data issue: invalid/missing/duplicate source values. Config issue: wrong scope, credential alias, segment filter, or endpoint URL. Integration issue: timeout, mapping bug, HTTP 5xx/429, or broken iFlow logic." }
  ]
};
