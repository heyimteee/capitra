# Git & GitHub Pull Request Cheatsheet

A 1-page reference for contributing to Meridian safely.

## One-Time Setup

```bash
git clone https://github.com/<owner>/meridian.git
cd meridian
git config user.name "Your Name"
git config user.email "you@example.com"
```

---

## Daily 5-Step Workflow

### 1. Start from an updated `main`
```bash
git checkout main
git pull origin main
```

### 2. Create a branch for your issue
Name the branch with the issue number (example: issue `#14`):
```bash
git checkout -b feat/14-cost-basis
```

### 3. Check your work & stage changes
```bash
git status
git add <file-or-folder>
```

### 4. Commit with a clear message
```bash
git commit -m "feat: implement calculate_cost_basis"
```

### 5. Push & open a Pull Request
```bash
git push -u origin feat/14-cost-basis
```
Then open the link GitHub prints in your terminal (or click **Compare & pull request** on GitHub):
* Write `Closes #14` in the PR description so GitHub closes the ticket automatically on merge.
* Move the issue card to **In Review** and request review.

---

## After Your PR Is Merged

```bash
git checkout main
git pull origin main
git branch -d feat/14-cost-basis
```

---

## Quick Fixes

* **Undo unstaged edits to one file:** `git checkout -- path/to/file`
* **Pull latest `main` into your current branch:** `git pull origin main`
* **Check which branch you are on:** `git branch`
