# CLAUDE.md

@AGENTS.md

[`AGENTS.md`](AGENTS.md), imported above, holds the rules and takes precedence. This file adds only how Claude should work here.

- Inspect before acting: `git status`, the branch, and the files involved. Recalled context about either archived application is not evidence of the next application's state.
- The product is undefined, apart from being frontend only. Ask the owner before choosing a stack or designing features; give a short plan with acceptance criteria for multi-step work.
- The archived applications' project skills (in `archive/*/.claude/skills/`) describe those applications only and are not active at the root.
- Before reporting completion, run the checks that apply and read the diff.
