# Archive: Refrain mixtape archive v4

**Status: retired from active development on 2026-12-10, and taken offline the same day. Not deleted from the repository. Read-only.**

This directory holds the complete Refrain mixtape archive (v4): a public, artistic, personal mixtape archive in Brazilian Portuguese, with a private Studio for its owner, on Next.js, TypeScript, Drizzle, and PostgreSQL. It was public at `refrain.raioviajante.com` from 2026-11-20 to 2026-12-10. The repository root now holds the next application, which will be frontend only, and shares nothing with this one: no code, no database, no hosting.

## What is preserved, and where

| What | Where |
| --- | --- |
| The exact final tree, at the repository root as it was | tag **`mixtapes-v4-final`** → `2af894679bcca61cfbdd367f00c57d5bc7b7141d` (merge of PR #146, CI green, run 45128817825) |
| The same commit, as a branch | **`archive/mixtapes-v4`** |
| Every tracked file, moved unchanged by `git mv` | this directory, `archive/mixtapes-v4/` |
| Unmerged work: the Studio trash (draft PR #147, closed unmerged) | branch **`feat/trash-module`** (`f6db322`), five commits ahead of the tag |
| History | intact: `git log --follow -- archive/mixtapes-v4/<path>` reaches each file's earlier commits |

The move changed no file's content. Only `.gitleaksignore` stayed at the repository root, because its fingerprint names a historical commit. `ARCHIVE.md` (this file) is the only file added here. The application's own documentation starts at [README.md](README.md) and [AGENTS.md](AGENTS.md) in this directory. Paths and links in it are relative to this directory, which was the repository root.

## What was taken offline (2026-12-10)

On the owner's instruction, every hosted resource of this application was deleted, after a verified backup:

- **Vercel project `refrain-mixtapes`**, with all its deployments and environment variables. Its last production deployments dated from the launch (see [the cutover record](docs/runbooks/cutover.md#execution-record-2026-11-20): `dpl_45fLXJubB9HxXcdjJ6q8X815ADeT`, built from `8899513`, an ancestor of the tag); later commits on `main` were never deployed to production. Deleting the project released the domain `refrain.raioviajante.com`, which now answers `404 DEPLOYMENT_NOT_FOUND` from Vercel. Its DNS record is managed outside Vercel and was not changed.
- **Neon database `refrain-mixtapes-db`** (Vercel Marketplace resource `store_C5CNGh5wuGDQ0twr`), which held all of the owner's content.

The same day, also on the owner's instruction, the archived music diary's hosting was deleted: the Vercel project `refrain` and its Neon databases `refrain-db` (`store_11nhKfLYlr4Vep6J`) and `refrain-v3-staging` (`store_4G5gDNhzR1fHfWLA`). [`archive/music-diary-v3/ARCHIVE.md`](../music-diary-v3/ARCHIVE.md) is read-only and still describes them as untouched; this section supersedes it on that point.

No hosting or database of any Refrain application remains.

## Backups

Each database was dumped with [`scripts/backup-database.sh`](scripts/backup-database.sh) (read-only at the server, `pg_dump --format=custom`), restored into a throwaway PostgreSQL 18 container, and compared table by table (row count and a content checksum over every row, photo bytes included). All three printed **"restore verified"**. The dumps are kept by the owner outside the repository, and are never committed.

| Database | Dump | Bytes | SHA-256 | Contents |
| --- | --- | --- | --- | --- |
| `refrain-mixtapes-db` (this application) | `refrain-mixtapes-v4-final-20261210T033638Z.dump` | 8 848 289 | `ec4c45e0b8b4f79ce28acf34d3275e33b6c3206b777e13fe70f27bd9fddb7f92` | 10 tables: 7 tapes, 174 songs, 174 tracks, 39 texts, 18 images with their files, 11 slots; migrations 0000–0003 (0004 was never applied there) |
| `refrain-db` (music diary v3) | `refrain-v3-dry-sunset-20261210T034034Z.dump` | 60 258 | `bdc473bb268cc2d6cb23167bc2637dc9d30d23388dfc8ff83f5695da753120f6` | 23 tables, v3 schema |
| `refrain-v3-staging` (music diary v3) | `refrain-v3-gentle-bread-20261210T034048Z.dump` | 75 749 | `8120fabc32d01aaa5a79ba966d3569128df1adb41dcbdce4dc879733f8b5583b` | 23 tables, v3 schema |

To restore one, create an empty PostgreSQL database and run `pg_restore --no-owner --no-privileges -d <url> <dump>`; check the digest first with `shasum -a 256`.

## How to restore the application

- **Read or run the exact final state:** check out the tag, `git switch --detach mixtapes-v4-final`, or the branch `archive/mixtapes-v4`. The application is back at the root with its CI workflow active, and it follows its own [README](README.md) and [AGENTS.md](AGENTS.md).
- **Run it from this directory:** it is self-contained, with its own lockfile, `pnpm-workspace.yaml`, `compose.yaml`, and configuration. From `archive/mixtapes-v4/`, `pnpm install --frozen-lockfile`, then the commands in its `package.json`, against the local Compose databases. Its CI workflow, `.github/workflows/ci.yml` here, does not run from this location: GitHub only runs workflows at the repository root.
- **Host it again:** a new Vercel project and database would have to be created and the backup restored into it; that is an owner decision. The runbook in [`docs/runbooks/cutover.md`](docs/runbooks/cutover.md) describes how it was hosted.

## Rules that still bind

The archived code and documentation are read-only. Do not edit, reformat, or delete them, or change their history. A fix to the archived application, if the owner ever wants one, goes on a branch from `archive/mixtapes-v4`, not into this directory. Its privacy, security, and licensing rules still apply to this directory and to the repository's history: see [SECURITY.md](SECURITY.md), [LICENSE-ARTWORK.md](LICENSE-ARTWORK.md), and [docs/assets.md](docs/assets.md) here.
