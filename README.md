# Refrain

Refrain is starting over as a **frontend-only** application: no database and no server-side data. Its product is not defined yet, and the repository root holds no application code.

Two earlier applications are retired, not deleted. Each keeps its complete source in `archive/`, with its exact final state as a tag and a branch:

| Application | Directory | Final state | Hosting |
| --- | --- | --- | --- |
| Mixtape archive (v4) | [`archive/mixtapes-v4/`](archive/mixtapes-v4/ARCHIVE.md) | tag `mixtapes-v4-final`, branch `archive/mixtapes-v4` | deleted on 2026-12-10, after a verified backup |
| Music diary (v3) | [`archive/music-diary-v3/`](archive/music-diary-v3/ARCHIVE.md) | tag `music-diary-v3-final`, branch `archive/music-diary-v3` | deleted on 2026-12-10, after a verified backup |

No Vercel project, database, or deployment of any Refrain application exists. Read [`archive/mixtapes-v4/ARCHIVE.md`](archive/mixtapes-v4/ARCHIVE.md) for what was taken offline and how each backup can be restored.

## Boundaries

- `archive/` is read-only. The next application never imports, loads, or links code from it.
- Each archived application is self-contained (its own lockfile and configuration) and can be run from its directory. Their CI workflows are kept there, inert: GitHub only runs workflows at the repository root.

## Licence

The source code and documentation are under the [MIT License](LICENSE). The archived applications' artwork is not covered by it: see [`archive/mixtapes-v4/LICENSE-ARTWORK.md`](archive/mixtapes-v4/LICENSE-ARTWORK.md) and [`archive/music-diary-v3/LICENSE-ARTWORK.md`](archive/music-diary-v3/LICENSE-ARTWORK.md). To report a security problem, see [SECURITY.md](SECURITY.md).
