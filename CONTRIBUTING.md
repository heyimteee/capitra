# Contributing to Meridian

Thank you for contributing to Meridian. We follow a structured issue-driven Pull Request workflow so every change is traceable, reviewed, and tested.

## Workflow Overview

1. **Pick an issue** from the project board (`Todo`) and move it to `In Progress`.
2. **Create a branch** from an up-to-date `main` branch:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/12-short-description
   ```
   Use one of the standard prefixes: `feat/`, `fix/`, `docs/`, `test/`, `chore/`.
3. **Make small, focused commits** using [Conventional Commits](https://www.conventionalcommits.org/):
   * `feat: add calculate_cost_basis helper`
   * `test: add golden dataset cases for tracking`
   * `docs: update risk ratio thresholds`
   * `fix: guard zero volatility in sharpe calculation`
4. **Verify locally** before pushing:
   ```bash
   cd backend && uv run ruff check . && uv run ruff format --check . && uv run pytest
   cd ../frontend && npx tsc --noEmit && npm run build
   ```
5. **Open a Pull Request** against `main`, include `Closes #<issue-number>` in the description, and move the board card to `In Review`.
6. **Squash and merge** once CI passes and the PR is approved, then delete the feature branch.

## First-Time Contributors & Repetitive Coding Tasks

If you are new to Git or working on issues tagged `type:repetitive-coding`:

* Read the 1-page [Git & PR Cheatsheet](docs/git-cheatsheet.md) first.
* Every `type:repetitive-coding` issue links to a **Reference Example #1** implemented earlier in the repository. Mirror its structure, naming conventions, and docstring/test style.
* Never push commits directly to `main` — always open a PR so CI runs and your teammate can review.
