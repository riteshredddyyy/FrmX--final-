# Safe Git Push Guide

This guide will help you push your database and seed changes to GitHub without overwriting remote work.

## Prerequisites Check

```bash
# Verify you're on the right branch
git branch

# Check current status
git status
```

## Step-by-Step Push Process

### Step 1: Check for Remote Changes
**Purpose**: See if there are any commits on GitHub that you don't have locally.

```bash
# Fetch latest remote information (doesn't modify your files)
git fetch origin

# Check if remote has new commits
git status
```

**What to look for**:
- `Your branch is up to date` → Safe to proceed
- `Your branch is behind 'origin/main' by X commits` → Need to pull first
- `Your branch is ahead of 'origin/main' by X commits` → Ready to push

---

### Step 2A: If Remote Has New Changes - Pull with Rebase
**Purpose**: Get remote changes and apply your commits on top (cleaner history).

```bash
# Pull remote changes and rebase your commits on top
git pull --rebase origin main
```

**What happens**:
- Downloads remote commits
- Temporarily removes your local commits
- Applies remote commits
- Reapplies your commits on top

**If conflicts occur**:
```bash
# See which files have conflicts
git status

# After resolving conflicts in your editor, stage the resolved files
git add <conflicted-file>

# Continue the rebase
git rebase --continue

# Or abort if needed
git rebase --abort
```

---

### Step 2B: If Already Up to Date
**Purpose**: Skip to staging if no remote changes exist.

```bash
# Verify you're up to date
git status
```

---

### Step 3: Stage All New Files
**Purpose**: Prepare all your new database files for commit.

```bash
# See what will be staged
git status

# Stage all changes
git add .

# Or stage specific files
git add db/schema.ts db/seed.ts db/index.ts db/migrate.ts
git add drizzle.config.ts
git add package.json .gitignore .env.example
git add DATABASE_SETUP.md SEED_SUMMARY.md
git add db/README.md db/SEED_DATA.md
```

**Verify what's staged**:
```bash
git status
```

---

### Step 4: Commit Your Changes
**Purpose**: Create a commit with your database and seed work.

```bash
git commit -m "$(cat <<'EOF'
Add complete database schema and seed data

BACKEND:
- Add Drizzle ORM schema with 11 tables (users, farmers, produce, orders, order_items, cart, reviews, batches, payments, notifications, price_history)
- Add proper indexes, JSONB fields, and cascade deletes
- Add PostgreSQL enums for type safety
- Configure Neon serverless connection
- Add migration scripts and Drizzle config

SEED DATA:
- Add comprehensive seed script with bcrypt password hashing
- Seed 1 admin, 3 farmers, 5 buyers (retail/bulk/brand)
- Seed 20 realistic products (₹20-100/kg)
- Seed 10 orders with various statuses
- Seed 15 verified reviews (4-5 stars)
- Seed 5 batches for bulk orders

DEPENDENCIES:
- Add backend: helmet, express-rate-limit, bcryptjs, cors, dotenv, multer, sharp, nodemailer, razorpay, socket.io, winston
- Add dev: @types/*, vitest, @testing-library/react, supertest
- Add frontend: react-helmet-async, @sentry/react

CONFIGURATION:
- Update .gitignore (add .env, logs, dist)
- Add .env.example with all required variables
- Add npm scripts: db:generate, db:migrate, db:push, db:studio, db:seed, db:drop

DOCUMENTATION:
- Add DATABASE_SETUP.md (quick start guide)
- Add db/README.md (schema documentation)
- Add db/SEED_DATA.md (seed data details)
- Add SEED_SUMMARY.md (quick reference)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"
```

**Verify commit was created**:
```bash
# See the commit
git log -1

# Or see detailed changes
git show
```

---

### Step 5: Push to GitHub
**Purpose**: Upload your commit to GitHub.

```bash
# Push to main branch
git push origin main
```

**What happens**:
- Uploads your commit to GitHub
- Updates the remote main branch
- Makes your changes visible to collaborators

---

## Complete Command Sequence

Here's the full sequence you can copy-paste:

```bash
# 1. Check current status
git status

# 2. Fetch remote changes
git fetch origin

# 3. Check if pull is needed
git status

# 4. If behind, pull with rebase (skip if up to date)
git pull --rebase origin main

# 5. Stage all changes
git add .

# 6. Verify what's staged
git status

# 7. Commit with detailed message
git commit -m "$(cat <<'EOF'
Add complete database schema and seed data

BACKEND:
- Add Drizzle ORM schema with 11 tables (users, farmers, produce, orders, order_items, cart, reviews, batches, payments, notifications, price_history)
- Add proper indexes, JSONB fields, and cascade deletes
- Add PostgreSQL enums for type safety
- Configure Neon serverless connection
- Add migration scripts and Drizzle config

SEED DATA:
- Add comprehensive seed script with bcrypt password hashing
- Seed 1 admin, 3 farmers, 5 buyers (retail/bulk/brand)
- Seed 20 realistic products (₹20-100/kg)
- Seed 10 orders with various statuses
- Seed 15 verified reviews (4-5 stars)
- Seed 5 batches for bulk orders

DEPENDENCIES:
- Add backend: helmet, express-rate-limit, bcryptjs, cors, dotenv, multer, sharp, nodemailer, razorpay, socket.io, winston
- Add dev: @types/*, vitest, @testing-library/react, supertest
- Add frontend: react-helmet-async, @sentry/react

CONFIGURATION:
- Update .gitignore (add .env, logs, dist)
- Add .env.example with all required variables
- Add npm scripts: db:generate, db:migrate, db:push, db:studio, db:seed, db:drop

DOCUMENTATION:
- Add DATABASE_SETUP.md (quick start guide)
- Add db/README.md (schema documentation)
- Add db/SEED_DATA.md (seed data details)
- Add SEED_SUMMARY.md (quick reference)

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
EOF
)"

# 8. Verify commit
git log -1 --oneline

# 9. Push to GitHub
git push origin main
```

---

## Troubleshooting

### "Push Rejected" Error
If you see: `! [rejected] main -> main (fetch first)`

**Solution**:
```bash
# Fetch and rebase
git fetch origin
git pull --rebase origin main

# Resolve any conflicts if they appear
# Then push again
git push origin main
```

---

### "Merge Conflict" During Rebase
If you see conflict markers in files:

**Solution**:
```bash
# 1. Open conflicted files and resolve conflicts
# Look for markers: <<<<<<<, =======, >>>>>>>

# 2. After resolving, stage the files
git add <resolved-files>

# 3. Continue rebase
git rebase --continue

# 4. Push
git push origin main
```

---

### Accidentally Committed Wrong Files
If you committed but haven't pushed:

**Solution**:
```bash
# Undo last commit but keep changes
git reset --soft HEAD~1

# Re-stage only what you want
git add <correct-files>

# Commit again
git commit -m "Your message"
```

---

### Need to Abort Everything
If things go wrong:

**Solution**:
```bash
# If in middle of rebase
git rebase --abort

# If need to unstage everything
git reset HEAD

# If need to discard all changes (DANGEROUS!)
git reset --hard HEAD
```

---

## Safety Checklist

Before pushing, verify:

- [ ] `git status` shows only intended files
- [ ] `.env` is NOT staged (should be in .gitignore)
- [ ] `node_modules/` is NOT staged (should be in .gitignore)
- [ ] Commit message accurately describes changes
- [ ] No sensitive data (API keys, passwords) in committed files
- [ ] You're on the correct branch (`git branch`)
- [ ] Remote is up to date (`git fetch origin && git status`)

---

## What Gets Pushed

Your commit will include:

### New Files (Database)
- `db/schema.ts` - Complete database schema
- `db/index.ts` - Database connection
- `db/migrate.ts` - Migration runner
- `db/seed.ts` - Seed data script
- `drizzle.config.ts` - Drizzle configuration

### New Files (Documentation)
- `db/README.md` - Schema documentation
- `db/SEED_DATA.md` - Seed data details
- `DATABASE_SETUP.md` - Setup guide
- `SEED_SUMMARY.md` - Quick reference

### Modified Files
- `package.json` - Added dependencies and scripts
- `.gitignore` - Added .env, logs, dist
- `.env.example` - Added environment variables

### NOT Pushed (Ignored)
- `.env` - Your local environment (in .gitignore)
- `node_modules/` - Dependencies (in .gitignore)
- `logs/` - Log files (in .gitignore)
- `dist/` - Build output (in .gitignore)

---

## After Successful Push

Verify on GitHub:
1. Go to your repository on GitHub
2. Check the latest commit appears
3. Browse files to ensure all changes are visible
4. Check the commit message looks correct

---

## Quick Reference Commands

```bash
# Check status
git status

# Fetch remote
git fetch origin

# Pull with rebase
git pull --rebase origin main

# Stage all
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main

# View history
git log --oneline -5

# See what changed
git diff
```

---

## Notes

- **Rebase vs Merge**: We use `--rebase` for a cleaner, linear history
- **Origin/Main**: `origin` is the remote name, `main` is the branch name
- **Fetch vs Pull**: `fetch` only downloads info, `pull` downloads and merges
- **Staging**: `git add` prepares files for commit, doesn't upload anything yet
- **Commit**: Creates a snapshot locally, doesn't upload to GitHub
- **Push**: Actually uploads commits to GitHub

---

## Need Help?

If you encounter issues:
1. Check error message carefully
2. Try `git status` to see current state
3. Use `git log` to see commit history
4. Remember: `git fetch` and `git pull` are safe operations
5. If stuck, you can always `git rebase --abort` or `git reset`
