# Contributing to Unosquare CLI

## Development Workflow

### Getting Started

1. Clone the repository:
```bash
git clone https://github.com/trent-ungard/unocli.git
cd unocli
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
./bin/dev --help
./bin/dev claudetel init --dry
```

### Conventional Commits

This project uses [Conventional Commits](https://www.conventionalcommits.org/) for automated semantic versioning and releases.

**Commit Message Format:**
```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Commit Types and Version Impact

| Type | Version Bump | Description |
|------|--------------|-------------|
| `fix:` | **Patch** (0.0.1 → 0.0.2) | Bug fixes |
| `feat:` | **Minor** (0.1.0 → 0.2.0) | New features |
| `feat!:` or `BREAKING CHANGE:` | **Major** (1.0.0 → 2.0.0) | Breaking changes |
| `docs:` | **Patch** | Documentation updates |
| `style:` | **Patch** | Code style changes |
| `refactor:` | **Patch** | Code refactoring |
| `perf:` | **Patch** | Performance improvements |
| `test:` | **No release** | Adding/updating tests |
| `chore:` | **No release** | Maintenance tasks |

### Examples

```bash
# Patch release (bug fix)
git commit -m "fix: resolve claudetel init configuration merge issue"

# Minor release (new feature)  
git commit -m "feat: add claudetel status command"

# Major release (breaking change)
git commit -m "feat!: change authentication system to use OAuth2"

# With scope
git commit -m "feat(auth): add automatic token refresh"

# With body and breaking change
git commit -m "feat: restructure CLI command hierarchy

BREAKING CHANGE: auth commands moved from 'uno auth' to 'uno user auth'"
```

### Release Process

Releases are **100% automated** via semantic-release:

1. **Make changes** and commit using conventional commits
2. **Push to main branch**
3. **GitHub Actions automatically**:
   - Analyzes commit messages
   - Determines version bump (patch/minor/major)
   - Creates changelog
   - Publishes to npm
   - Creates GitHub release

**No manual versioning needed!**

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Build and test
npm run build
npm test
```

### Local Development Commands

```bash
# Test CLI locally
./bin/dev help
./bin/dev claudetel init --dry
./bin/dev auth login

# Test semantic-release (dry run)
npm run release:dry

# Build project
npm run build
```

### Pre-commit Checklist

- [ ] Tests pass (`npm test`)
- [ ] Code builds successfully (`npm run build`)
- [ ] Commit message follows conventional commits format
- [ ] Changes are documented (if needed)

### Publishing

Publishing is handled automatically by semantic-release when you merge to main. To test publishing locally:

```bash
# Dry run (safe, no actual publishing)
npm run release:dry

# Check what would be published
npm pack
```

### First Release Setup

To publish the initial `1.0.0` version, make sure your first commit to main uses a conventional commit:

```bash
git commit -m "feat: initial CLI implementation with claudetel commands"
```

This will trigger the first semantic release!