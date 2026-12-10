# AGENTS.md

Instructions for anyone, human or agent, changing this repository. Tool-specific files such as [`CLAUDE.md`](CLAUDE.md) add to these and never override them.

## 1. State

- **The root holds no application yet.** The next Refrain will be **frontend only**: no database, no server-side data, no authentication. **Its product is not defined.** Do not choose a framework, design screens, or add features until the owner defines it and authorizes the work.
- **Two applications are archived**, each with its own `ARCHIVE.md`, final tag, and branch:
  - the mixtape archive (v4) in [`archive/mixtapes-v4/`](archive/mixtapes-v4/ARCHIVE.md): tag `mixtapes-v4-final`, branch `archive/mixtapes-v4`;
  - the music diary (v3) in [`archive/music-diary-v3/`](archive/music-diary-v3/ARCHIVE.md): tag `music-diary-v3-final`, branch `archive/music-diary-v3`.
  
  Their own `AGENTS.md` files apply only to work on their branches.

## 2. The archive boundary

- `archive/` is read-only. Do not edit, move, reformat, or delete it, and do not rewrite its history.
- The next application never imports, loads, or links code from `archive/`. Reading the archive for background is fine; its decisions do not bind the next application.

## 3. Hosting

- **No hosting exists.** Every Vercel project and Neon database of the archived applications was deleted on 2026-12-10 ([`archive/mixtapes-v4/ARCHIVE.md`](archive/mixtapes-v4/ARCHIVE.md)). Choosing hosting for the next application is an owner decision, recorded before it is set up.
- Database dumps of the archived applications are kept by the owner outside the repository. Never commit, upload, or deploy them.

## 4. Privacy and security

- The repository is public. Security never depends on the code being secret.
- Never commit secrets, `.env` files, database dumps, or real personal writing.
- Never fabricate the owner's words, memories, ratings, dates, or biographical claims. Use synthetic content labelled as tests (`[Test] …`).
- Report vulnerabilities privately ([SECURITY.md](SECURITY.md)).

## 5. Engineering

- Repository text is in English. Conventional Commits, one concern per commit, a focused branch per change; never commit directly to `main`, and never merge your own work automatically.
- Add a dependency only when a task needs it, at a version you have verified, with a committed lockfile.
- Destructive operations (deleting files or branches, rewriting history, deleting hosted resources or data) need the owner's explicit approval.
- Never report a check as passing unless you ran it and saw the output.

## 6. Handoff

End each session with: **State** (branch, last commit, PR, working tree), **Done**, **Verified** (commands and actual results), **Not verified / risks**, and **Next**.
