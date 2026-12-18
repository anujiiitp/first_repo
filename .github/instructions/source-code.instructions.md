---
description: "Security and maintainability rules for application source"
applyTo: "src/**,app/**,lib/**,**/*.ts,**/*.tsx,**/*.js,**/*.py,**/*.java,**/*.cs"
---

- Follow the repository's existing language and framework conventions.
- Validate untrusted input at boundaries; authorize every protected operation.
- Never log secrets, tokens, credentials, or unnecessary personal data.
- Handle expected failures explicitly and avoid swallowing exceptions.
- Prefer small cohesive functions and shared logic over duplication.
- Add tests for success, failure, boundary, and missing-data cases.
- Avoid adding dependencies without approval and a security/maintenance rationale.
