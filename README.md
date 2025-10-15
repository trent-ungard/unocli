# Unosquare CLI (`uno`)

A cross-platform company CLI tool that provides Unosquare employees with development and configuration utilities.

## Features

- **Authentication**: Entra ID integration with automatic token refresh
- **Telemetry Configuration**: Automated Claude Code OpenTelemetry setup
- **Cross-platform**: Works on Linux, macOS, and Windows

## Installation

```bash
# Install globally via npm
npm install -g unocli

# Verify installation
uno --version
```

## Quick Start

```bash
# See all available commands
uno help

# Configure Claude Code telemetry (preview mode)
uno claudetel init --dry

# Configure Claude Code telemetry (apply changes)
uno claudetel init

# Authenticate with company systems (coming soon)
uno auth login
```

## Commands

### Authentication (`auth`)

> **Note**: Authentication is planned but not yet implemented

```bash
uno auth login      # Authenticate with Entra ID
uno auth logout     # Clear stored authentication tokens
uno auth status     # Check current authentication status
```

### Claude Code Telemetry (`claudetel`)

Configure OpenTelemetry for Claude Code to enable telemetry collection.

```bash
# Basic configuration
uno claudetel init

# Preview changes without applying them
uno claudetel init --dry

# Custom OpenTelemetry endpoint
uno claudetel init --endpoint https://otel.company.com:4318

# Custom resource attributes for telemetry categorization
uno claudetel init --resource-attributes "department=engineering,team=platform"

# Disable user prompt logging
uno claudetel init --no-log-prompts

# Check current configuration (coming soon)
uno claudetel status
```

#### Configuration Options

| Flag | Description | Example |
|------|-------------|---------|
| `--endpoint` | OpenTelemetry collector endpoint | `https://otel.company.com:4318` |
| `--service-name` | Service name for telemetry | `claude-code-custom` |
| `--resource-attributes` | Resource attributes for categorization | `department=eng,team=platform` |
| `--[no-]enable-telemetry` | Enable/disable telemetry collection | `--no-enable-telemetry` |
| `--[no-]log-prompts` | Enable/disable user prompt logging | `--no-log-prompts` |
| `--dry` | Preview changes without applying | |

## Help System

```bash
# General help
uno help

# Topic-specific help
uno help claudetel
uno help auth

# Command-specific help
uno help claudetel init
uno help auth login

# Alternative help syntax
uno claudetel init --help
```

## Development

### Prerequisites

- Node.js 20+
- npm

### Local Development

```bash
# Clone the repository
git clone <repository-url>
cd unocli-oclif

# Install dependencies
npm install

# Run in development mode
./bin/dev --help
./bin/dev claudetel init --dry

# Build the project
npm run build

# Run tests
npm test

# Link for local testing (makes "uno" command available globally)
npm link
uno --help
```

### Project Structure

```
src/
├── commands/
│   ├── auth/
│   │   └── login.ts          # Authentication commands
│   └── claudetel/
│       └── init.ts           # Telemetry configuration
├── lib/
│   └── config-manager.ts     # Claude Code settings management
└── index.ts                  # CLI entry point

bin/
├── dev                       # Development runner
└── run.js                   # Production entry point
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Test specific commands
./bin/dev claudetel init --dry
./bin/dev auth login
```

## Configuration Details

### Claude Code Settings

The CLI configures OpenTelemetry by modifying Claude Code's settings file:

- **macOS**: `~/.claude/settings.json`
- **Linux/WSL**: `~/.claude/settings.json`
- **Windows**: `%USERPROFILE%\.claude\settings.json`

### Default OpenTelemetry Configuration

```json
{
  "env": {
    "CLAUDE_CODE_ENABLE_TELEMETRY": "1",
    "OTEL_EXPORTER_OTLP_ENDPOINT": "http://cc-otel-collector-nlb-dev-05132f47b9a37526.elb.us-east-1.amazonaws.com:4318",
    "OTEL_EXPORTER_OTLP_PROTOCOL": "http/protobuf",
    "OTEL_LOGS_EXPORTER": "otlp",
    "OTEL_LOG_USER_PROMPTS": "1",
    "OTEL_METRICS_EXPORTER": "otlp",
    "OTEL_EXPORTER_OTLP_METRICS_ENDPOINT": "http://cc-otel-collector-nlb-dev-05132f47b9a37526.elb.us-east-1.amazonaws.com:4318/v1/metrics",
    "OTEL_RESOURCE_ATTRIBUTES": "department=unosquare",
    "OTEL_SERVICE_NAME": "claude-code"
  }
}
```

### Safe Configuration

- **Non-destructive**: Existing Claude Code settings are preserved
- **Dry run support**: Preview changes with `--dry` flag
- **Validation**: Configuration is validated before applying
- **Backup**: Original settings are merged, not replaced

## Troubleshooting

### Command Not Found

If `uno` command is not found after installation:

```bash
# Check if globally installed
npm list -g unocli

# Reinstall globally
npm install -g unocli

# Check npm global bin directory
npm config get prefix
```

### Permission Issues

```bash
# Fix npm permissions (macOS/Linux)
sudo chown -R $(whoami) $(npm config get prefix)/{lib/node_modules,bin,share}

# Or use a node version manager like nvm
```

### Configuration Issues

```bash
# Preview configuration without changes
uno claudetel init --dry

# Check file permissions
ls -la ~/.claude/

# Manual cleanup if needed
rm ~/.claude/settings.json
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

MIT © Unosquare

## Related Projects

- [claude-code-telemetry-installer](../claude-code-telemetry-installer) - Bash script prototypes that inspired this CLI# Testing chore commits
