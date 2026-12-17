---
name: release
description: Use when asked to release, tag or publish a version of Better Mobile Dashboard — bumping the version, checking everything CI checks, committing and tagging so the release workflow publishes it.
---

# Releasing a version

The rules are CLAUDE.md section 12, "Releases and HACS"; this is the order to
apply them in. Commit and push only because the user asked for a release.

1. **Version**: plain `MAJOR.MINOR.PATCH`, the next patch unless told otherwise —
   never a `-beta.N` suffix, never a tag reused or moved. Set it in all three:
   `custom_components/better_mobile_dashboard/manifest.json`, `pyproject.toml`,
   `frontend/package.json` (and `npm install --package-lock-only` for the lockfile).
2. **README**: every change a user could notice since the last tag is in it.
3. **Run what CI runs**, all of it, and fix anything red:
   ```bash
   .venv/bin/ruff check custom_components tests
   .venv/bin/ruff format --check custom_components tests
   .venv/bin/python -m pytest tests -q
   cd frontend && npm run check && npm run build && cd ..
   git status --short custom_components/better_mobile_dashboard/frontend   # the build is committed with the source
   ```
4. **Commit** with a subject a user would want to read in the release notes —
   the notes are the commit subjects since the last tag. A bare bump is
   `Version X.Y.Z`, which the workflow leaves out. **No `Co-Authored-By` trailer,
   no "Generated with" line.**
5. **Tag** `vX.Y.Z` on that commit and push the branch, then the tag. The
   `Release` workflow writes the release ("Better Mobile Dashboard vX.Y.Z"), marks
   it latest and keeps the newest four.
6. **Check** `https://api.github.com/repos/Sweezy98/ha-better-mobile-dashboard/releases`
   lists it first before telling the user it is out. A backend change needs a Home
   Assistant restart after the HACS update; a frontend-only one a reload of the
   integration, then *Reload the dashboard* on the phone (System page).
