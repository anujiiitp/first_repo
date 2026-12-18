#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const required = [
  ['requirements.md', ['# Requirements', '## 1. User story', '## 5. Acceptance criteria']],
  ['architecture.md', ['# High-Level Architecture', '## 3. Component diagram', '## 4. Components and responsibilities']],
  ['design-review.md', ['# Architecture Design Review', '## 3. Findings', '## 5. Agreed design decisions']],
  ['impl-plan.md', ['# Implementation Plan', '## 2. Dependency-ordered tasks']],
  ['testing-report.md', ['# Verification and Test Report', '## 3. Test execution evidence']]
];

let errors = 0;
for (const [file, markers] of required) {
  if (!fs.existsSync(file)) {
    console.error(`MISSING: ${file}`);
    errors++;
    continue;
  }
  const content = fs.readFileSync(file, 'utf8');
  for (const marker of markers) {
    if (!content.includes(marker)) {
      console.error(`MISSING SECTION: ${file}: ${marker}`);
      errors++;
    }
  }
  console.log(`OK: ${file}`);
}

const prAgent = '.github/agents/pr-generate.agent.md';
if (!fs.existsSync(prAgent)) {
  console.error(`MISSING: ${prAgent}`);
  errors++;
} else {
  const body = fs.readFileSync(prAgent, 'utf8');
  for (const section of ['Summary', 'Changes Made', 'Test Evidence', 'Known Limitations', 'Reviewer Checklist']) {
    if (!body.includes(section)) {
      console.error(`MISSING PR SECTION REQUIREMENT: ${section}`);
      errors++;
    }
  }
}

if (errors) {
  console.error(`Validation failed with ${errors} issue(s).`);
  process.exit(1);
}
console.log('Artifact structure validation passed. This does not validate content correctness or approval.');
