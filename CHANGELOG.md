# Release Notes

## 2.0.0 (unreleased)

- Supports Nova 4 and Nova 5 (PHP 8.1+).
- Also sets `collapsedByDefault` on collapsable sections and groups (read by Nova 4.20+), in addition to the
  remembered state in localStorage; a state the user chose is still never overridden.
- Build: Vite 8 instead of Laravel Mix. Tests (node:test, PHPUnit with a Nova stub) and CI.
