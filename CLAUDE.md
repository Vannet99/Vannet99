# CLAUDE.md

Guidance for AI assistants (Claude Code) working in this repository.

## What this repository is

This is the special GitHub **profile README repository** for the user
`Vannet99` (repo name matches the username: `vannet99/vannet99`). GitHub
renders the `README.md` from this repo on the user's public profile page.

There is **no application code, build system, package manager, test suite,
or CI/CD** here — just a single Markdown file.

## Repository structure

```
.
└── README.md   # Rendered on https://github.com/Vannet99 — the only file that matters
```

## Working conventions

- Treat this as a documentation/content repo, not a software project. Don't
  add scaffolding (package.json, CI workflows, linters, etc.) unless the
  user explicitly asks for it — there's nothing to build, test, or lint.
- Edits are almost always changes to `README.md` content/formatting (profile
  bio, About Me sections, badges, links, etc.).
- Preserve the GitHub-generated HTML comment block at the bottom of
  `README.md` (the one explaining this is a "special" profile repo) unless
  the user asks to remove it.
- Since the README is publicly visible on the user's GitHub profile, double
  check content for accuracy and tone before committing — small wording
  changes have visible, public effect.

## Git workflow

- Standard git flow: branch, commit, push as requested by the user.
- No build/test commands exist to run before committing.
