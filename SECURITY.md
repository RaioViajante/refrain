# Security Policy

Refrain's source code is public, so its security never depends on keeping the code secret.

## Status

- **Repository root:** Refrain, a static website with no JavaScript, no server-side code, no accounts, and no data collection. It is served at <https://refrain.raioviajante.com>, with a Content-Security-Policy that allows no scripts.
- **Archived applications:** the mixtape archive (v4) in [`archive/mixtapes-v4/`](archive/mixtapes-v4/ARCHIVE.md) and the music diary (v3) in [`archive/music-diary-v3/`](archive/music-diary-v3/ARCHIVE.md). Both are retired and their hosting was deleted on 2026-12-10. A domain or URL that once served them is not a target: do not probe it.

There are no releases, so no version is supported.

## Reporting a vulnerability

**Do not report a suspected vulnerability in a public issue, pull request, discussion, or commit message.**

Use **GitHub's private vulnerability reporting**: open the repository's **Security** tab, choose **Report a vulnerability**, and fill in the form. Only the maintainer and you can see the report.

If the **Report a vulnerability** button is missing, do not describe the problem anywhere public. Open an issue titled "Security contact request", with no details, and the maintainer will reply with a private channel.

Include the affected commit, file, and line or behavior; steps to reproduce on a local instance with synthetic data; and the impact.
