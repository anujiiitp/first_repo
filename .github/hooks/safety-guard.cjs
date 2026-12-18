'use strict';

// Copilot preToolUse hook. Denies a narrow set of high-impact commands so a
// human performs publication/destructive actions after reviewing the proposal.
// This is a guardrail, not a security boundary. Never log tool arguments.
const fs = require('node:fs');

function emit(value) {
  process.stdout.write(JSON.stringify(value));
}

let event;
try {
  event = JSON.parse(fs.readFileSync(0, 'utf8'));
} catch {
  // Fail closed for malformed hook input.
  emit({
    permissionDecision: 'deny',
    permissionDecisionReason: 'Safety guard could not parse the tool event; review the operation manually.'
  });
  process.exit(0);
}

const toolName = String(event.toolName || '').toLowerCase();
const args = event.toolArgs && typeof event.toolArgs === 'object'
  ? JSON.stringify(event.toolArgs)
  : String(event.toolArgs || '');
const haystack = `${toolName} ${args}`.toLowerCase();

// Only inspect likely command-execution tools. Other tools are unaffected.
const commandTool = /(terminal|run.?in.?terminal|execute|shell|command)/i.test(toolName);
if (!commandTool) {
  emit({});
  process.exit(0);
}

const patterns = [
  { re: /\bgit\s+push\b/i, reason: 'Git push requires explicit human execution after reviewing the branch and diff.' },
  { re: /\bgit\s+merge\b/i, reason: 'Git merge requires explicit human execution and review.' },
  { re: /\bgit\s+reset\s+--hard\b/i, reason: 'Destructive git reset requires explicit human execution.' },
  { re: /\bgit\s+clean\s+-[^\n]*f/i, reason: 'Destructive git clean requires explicit human execution.' },
  { re: /\bgh\s+pr\s+create\b/i, reason: 'PR publication requires explicit human execution after reviewing the PR body.' },
  { re: /\bgh\s+pr\s+merge\b/i, reason: 'PR merge requires explicit human execution.' },
  { re: /\brm\s+-rf\b/i, reason: 'Recursive forced deletion requires explicit human execution.' },
  { re: /\bRemove-Item\b(?=[\s\S]*-Recurse)(?=[\s\S]*-Force)/i, reason: 'Recursive forced deletion requires explicit human execution.' }
];

const match = patterns.find(item => item.re.test(haystack));
if (match) {
  emit({
    permissionDecision: 'deny',
    permissionDecisionReason: match.reason
  });
} else {
  emit({});
}
