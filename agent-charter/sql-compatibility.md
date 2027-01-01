+++
ceiling = "approve"

[paths]
allow = ["grammar.js", "grammar/*.js", "grammar/statements/*.js", "test/corpus/*.txt", "queries/highlights.scm", "test/highlight/*.sql"]
deny = ["src/scanner.c", "grammar/statements/create-function.js", "grammar/statements/create-procedure.js", "test/corpus/procedures.txt"]
require_each = [["test/corpus/*.txt", "queries/highlights.scm", "test/highlight/*.sql"]]
+++

# SQL compatibility

Review narrow compatibility fixes for SQL that an existing dialect or standard already accepts but `tree-sitter-sql` rejects, parses incorrectly, or highlights incorrectly. The track covers grammar fixes with corresponding corpus changes, corpus-only coverage or corrections, and highlighting-only changes. It covers one issue or a tightly related set of forms, not SQL execution or a new dialect. If any grammar file changes, the same PR must change a corresponding corpus case; a highlight or highlight-test change does not substitute for a corpus change.

## What a passing review must show

1. **The syntax already exists.** When a PR changes grammar or corpus cases, name the dialect (and version if relevant), link to its reference or the SQL standard, and cite the section or example that establishes the exact form. A PR description or a similar-looking syntax from another dialect is not evidence. For highlighting-only changes, identify the existing syntax and the intended captures, citing the relevant query and examples.
2. **The tests support the change.** For grammar and corpus changes, cite the affected SQL case, expected tree and grammar rule; a grammar change must include a corresponding corpus change. Assess whether the expected tree represents the documented syntax. For highlighting changes, cite the relevant query and highlight cases or other evidence establishing the intended captures. Verify that relevant trusted tests passed on the exact PR head. A base/head comparison is useful when the defect or impact is unclear, but is not required if the diff and passing tests provide sufficient evidence. Do not infer a base run or a test result from the patch.
3. **The change stays narrow.** Explain why the grammar, corpus, or highlight change only affects the intended syntax or captures. For shared rules or captures, cite a nearby alternative that should retain its existing behavior and the evidence that it does. Explain each intentional change to an existing expected tree or capture. Route unrelated or breaking public tree-shape changes to human review.
4. **Exclude scanner and procedural-language work.** Do not edit the scanner, change the external-token contract, or add or extend procedural-language syntax such as PL/pgSQL, PL/SQL, or T-SQL declarations, procedural control flow, or exception handling. Changes to stored function and procedure definition files remain excluded by the path rules. Ordinary SQL fixes remain in scope when their shared grammar rules are also used inside function or procedure bodies; that reachability alone is not a reason to reject a PR. Ordinary SQL trigger-body forms, including a single SQL statement or a documented `BEGIN … END` block, are not automatically out of scope merely because they appear in a trigger. Assess their dialect evidence, corpus coverage, and narrowness like other SQL syntax fixes. Route changes that target procedural-specific syntax or behavior to human review.

Highlight query and test updates must be directly related to the issue and should preserve unrelated captures. A PR is out of track if it needs broader work: scanner or tokenization changes, client meta-commands, other highlighting files, generated artifacts, build changes, or unrelated cleanup. Report the reason rather than reviewing only the eligible subset. If the PR fits but a necessary reference or test result is unavailable, report the evidence gap; do not call the review a pass.
