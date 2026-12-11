# Agent guidelines

## Lint and formatting (whitespace)

This repo enforces a **single trailing newline** at EOF — not zero, not two.

Agents often leave an extra blank line at the end of a file (two trailing newlines). That fails CI:

- **ESLint** (`npm run lint`): `eol-last` + `no-multiple-empty-lines` (`maxEOF: 0`)
- **Prettier** (`npm run format` / `npm run format:check`): normalizes to one trailing newline

Before finishing a change:

```bash
npm run lint
npm run format:check   # or: npm run format
```

Auto-fix:

```bash
npm run lint:fix
npm run format
```

Do not add trailing spaces, extra blank lines at EOF, or CRLF line endings.

## Domain notes

Vehicle/building pack conventions: see `src/lib/agents.md`.
