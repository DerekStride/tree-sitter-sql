# Agent review charter

This charter describes the standing tracks available for agent-assisted pull request review in tree-sitter-sql. Tracks are review rubrics, not a substitute for the project's normal review and CI requirements.

## Standing tracks

- [SQL compatibility](sql-compatibility.md): narrow grammar fixes for syntax already supported by a SQL dialect or standard, with corresponding corpus cases.

## Review principles

- Review the complete pull request against the selected track; a file-scope match alone is not a passing review.
- Ground conclusions in the diff, authoritative dialect references, and relevant trusted tests for the reviewed head commit. Identify missing evidence rather than assuming it exists.
- Route out-of-scope changes and unresolved findings to a human. Do not request changes or merge a pull request as part of this charter.
- Each track sets its own action ceiling: `advisory` allows non-blocking comments, while `approve` also permits a GitHub approval when the review passes.

Track files are the machine-readable entry points for the current agent-charter CLI. This document provides human context; it is not loaded by the CLI as an additional policy. Adding these files does not itself install an agent, grant credentials, or enable automated reviews.
