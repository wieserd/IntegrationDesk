/**
 * Lightweight client-side Java static checker ("fake compiler").
 * Validates delimiter balance, basic syntax sanity, and lesson-specific
 * API / design-pattern rules without needing a real JVM.
 */

function stripComments(source, lang = "java") {
  let out = "";
  let inLine = false;
  let inBlock = false;
  let inString = false;
  let inChar = false;
  const isPython = lang === "python";

  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (inLine) {
      if (ch === "\n") {
        inLine = false;
        out += "\n";
      } else {
        out += " ";
      }
      continue;
    }

    if (inBlock) {
      if (ch === "*" && next === "/") {
        inBlock = false;
        out += "  ";
        i++;
      } else {
        out += ch === "\n" ? "\n" : " ";
      }
      continue;
    }

    if (inString) {
      out += ch;
      if (ch === "\\" && next !== undefined) {
        out += next;
        i++;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (inChar) {
      out += ch;
      if (ch === "\\" && next !== undefined) {
        out += next;
        i++;
      } else if (ch === "'") {
        inChar = false;
      }
      continue;
    }

    if (isPython && ch === "#") {
      inLine = true;
      out += " ";
    } else if (!isPython && ch === "/" && next === "/") {
      inLine = true;
      out += "  ";
      i++;
    } else if (!isPython && ch === "/" && next === "*") {
      inBlock = true;
      out += "  ";
      i++;
    } else if (ch === '"') {
      inString = true;
      out += ch;
    } else if (ch === "'") {
      inChar = true;
      out += ch;
    } else {
      out += ch;
    }
  }

  return out;
}

function checkBalancedDelimiters(code) {
  const diagnostics = [];
  const stack = [];
  const pairs = { "{": "}", "(": ")", "[": "]" };
  const closing = { "}": "{", ")": "(", "]": "[" };

  let line = 1;
  let col = 0;
  let inString = false;
  let inChar = false;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1];

    if (ch === "\n") {
      line++;
      col = 0;
      continue;
    }
    col++;

    if (inString) {
      if (ch === "\\" && next !== undefined) {
        i++;
        col++;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (inChar) {
      if (ch === "\\" && next !== undefined) {
        i++;
        col++;
      } else if (ch === "'") {
        inChar = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "'") {
      inChar = true;
    } else if (pairs[ch]) {
      stack.push({ ch, line, col });
    } else if (closing[ch]) {
      if (stack.length === 0) {
        diagnostics.push({
          severity: "error",
          line,
          message: `Unmatched closing '${ch}' at line ${line}:${col}.`
        });
      } else {
        const top = stack.pop();
        if (pairs[top.ch] !== ch) {
          diagnostics.push({
            severity: "error",
            line,
            message: `Mismatched '${ch}' at line ${line}:${col} (expected '${pairs[top.ch]}' for '${top.ch}' opened at line ${top.line}).`
          });
        }
      }
    }
  }

  for (const unclosed of stack) {
    diagnostics.push({
      severity: "error",
      line: unclosed.line,
      message: `Unclosed '${unclosed.ch}' opened at line ${unclosed.line}:${unclosed.col}.`
    });
  }

  if (inString) {
    diagnostics.push({
      severity: "error",
      line,
      message: "Unterminated string literal."
    });
  }

  return diagnostics;
}

function checkJavaCode(source, lesson, lang = "java") {
  const cleaned = stripComments(source, lang);
  const syntaxDiagnostics = checkBalancedDelimiters(cleaned);

  if (lang === "java" && !/class\s+\w+|interface\s+\w+|record\s+\w+|enum\s+\w+/.test(cleaned)) {
    syntaxDiagnostics.push({
      severity: "error",
      line: 1,
      message: "No class, interface, record, or enum declaration found."
    });
  }

  const results = (lesson.checks || []).map((check) => {
    const regex = new RegExp(check.pattern, check.flags || "");
    const matched = regex.test(cleaned);
    const passed = check.negate ? !matched : matched;
    return {
      label: check.label,
      passed,
      message: check.message
    };
  });

  const failedChecks = results.filter((r) => !r.passed);
  const allPassed = syntaxDiagnostics.length === 0 && failedChecks.length === 0;

  return {
    passed: allPassed,
    syntaxDiagnostics,
    results,
    summary: allPassed
      ? `All ${results.length} checks passed! Syntax looks clean.`
      : `${syntaxDiagnostics.length} syntax issue(s), ${failedChecks.length} requirement(s) remaining.`
  };
}
