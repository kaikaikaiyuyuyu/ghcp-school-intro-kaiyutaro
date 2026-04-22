# Project Guidelines

## Communication
- Use Japanese for all responses, pull request descriptions, and code review comments.
- Keep explanations concise and practical, focusing on actionable next steps.

## Code Style
- Prefer small, focused changes and avoid unrelated refactors.
- Match existing naming and file layout patterns before introducing new ones.
- Use ASCII by default unless the target file already uses non-ASCII text.

## Architecture
- Current repository is minimal and documentation-first.
- Add new implementation files only when the task explicitly requires them.
- Place project-wide agent behavior in this file and task-specific behavior in `.github/instructions/`.

## Build and Test
- There is no fixed build or test pipeline yet.
- If static web files are added, use `python3 -m http.server 8000` for local preview and verify in a browser.

## Conventions
- Link to existing docs instead of duplicating long instructions.
- When introducing new commands or workflows, update this file with only agent-critical rules.