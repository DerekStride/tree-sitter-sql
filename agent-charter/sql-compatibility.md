+++
ceiling = "advisory"

[paths]
allow = ["grammar.js", "grammar/*.js", "grammar/statements/*.js", "test/corpus/*.txt", "queries/highlights.scm"]
deny = ["src/scanner.c", "grammar/statements/create-function.js", "grammar/statements/create-procedure.js", "test/corpus/procedures.txt"]
require_each = [["grammar.js", "grammar/*.js", "grammar/statements/*.js"], ["test/corpus/*.txt"]]
+++

# SQL compatibility

Review narrow grammar fixes for SQL that an existing dialect or standard already accepts but `tree-sitter-sql` rejects or parses incorrectly. The track covers one syntax issue or a tightly related set of forms, its corpus cases, and related `queries/highlights.scm` updates. It is about parsing existing SQL, not implementing SQL execution or introducing a new dialect.

## What a passing review must show

1. **The syntax already exists.** Name the dialect (and version if relevant), link to its reference or the SQL standard, and cite the section or example that establishes the exact form. A PR description or a similar-looking syntax from another dialect is not evidence.
2. **The corpus covers the fix.** Cite the new SQL case, its expected tree and the affected grammar rule. Verify that relevant trusted tests passed on the exact PR head, and assess whether the expected tree represents the documented syntax. A base/head comparison is useful when the defect or impact is unclear, but is not required if the diff and passing tests provide sufficient evidence. Do not infer an unobserved base run from the patch.
3. **The change stays narrow.** Explain why the rule, keyword, or precedence change only affects the intended syntax. For shared rules, cite a nearby alternative that should retain its existing parse and the evidence that it does. Existing expected trees may change only where they demonstrate the same fix, with an explanation for each intentional change. Route unrelated or breaking public tree-shape changes to human review.
4. **Exclude scanner and procedural-language work.** Do not edit the scanner, change the external-token contract, or add or extend procedural-language syntax such as PL/pgSQL, PL/SQL, or T-SQL declarations, procedural control flow, or exception handling. Changes to stored function and procedure definition files remain excluded by the path rules. Ordinary SQL fixes remain in scope when their shared grammar rules are also used inside function or procedure bodies; that reachability alone is not a reason to reject a PR. Ordinary SQL trigger-body forms, including a single SQL statement or a documented `BEGIN … END` block, are not automatically out of scope merely because they appear in a trigger. Assess their dialect evidence, corpus coverage, and narrowness like other SQL syntax fixes. Route changes that target procedural-specific syntax or behavior to human review.

Updates to `queries/highlights.scm` must be directly related to the syntax fix and should preserve existing highlight captures; cite the changed query and relevant evidence. A PR is out of track if it needs broader work: scanner or tokenization changes, client meta-commands, other highlighting files, generated artifacts, build changes, or unrelated cleanup. Report the reason rather than reviewing only the eligible subset. If the PR fits but a necessary reference or test result is unavailable, report the evidence gap; do not call the review a pass.
