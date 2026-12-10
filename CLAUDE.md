# CLAUDE.md

@AGENTS.md

[`AGENTS.md`](AGENTS.md), imported above, holds the rules and takes precedence. This file adds only how Claude should work here.

- Inspect before acting: `git status`, the branch, and the files involved. Recalled context about either archived application is not evidence of this site's state.
- For interface changes, compare against the design at 1280 px and 390 px before reporting them done, and say how you compared.
- Ask the owner before adding pages, features, or hosting; give a short plan with acceptance criteria for multi-step work.
- The archived applications' project skills (in `archive/*/.claude/skills/`) describe those applications only and are not active at the root.
- Before reporting completion, run `pnpm check` and read the diff.
