import { Command, Flags } from '@oclif/core';
import { ConfigManager } from '../../lib/config-manager.js';

export default class ClaudetelInit extends Command {
  static description = 'Initialize Claude Code OpenTelemetry configuration';

  static examples = [
    '<%= config.bin %> <%= command.id %>',
    '<%= config.bin %> <%= command.id %> --endpoint https://custom.otel.com:4318',
    '<%= config.bin %> <%= command.id %> --resource-attributes "department=engineering,team=platform"',
  ];

  static flags = {
    endpoint: Flags.string({
      description: 'OpenTelemetry collector endpoint',
      helpValue: 'https://otel.company.com:4318'
    }),
    'service-name': Flags.string({
      description: 'Service name for telemetry identification',
      helpValue: 'claude-code-custom'
    }),
    'resource-attributes': Flags.string({
      description: 'Resource attributes for telemetry categorization',
      helpValue: 'department=engineering,team=platform'
    }),
    'enable-telemetry': Flags.boolean({
      description: 'Enable or disable telemetry collection',
      default: true,
      allowNo: true
    }),
    'log-prompts': Flags.boolean({
      description: 'Enable logging of user prompts',
      default: true,
      allowNo: true
    }),
    dry: Flags.boolean({
      description: 'Show what would be configured without making changes',
      default: false
    })
  };

  async run(): Promise<void> {
    const { flags } = await this.parse(ClaudetelInit);
    
    try {
      // Detect current environment
      const os = ConfigManager.detectOS();
      const settingsPath = ConfigManager.getClaudeSettingsPath();
      const settingsExist = ConfigManager.settingsFileExists();

      this.log('🔧 Configuring Claude Code OpenTelemetry...');
      this.log('');
      this.log(`📋 Environment detected: ${os}`);
      this.log(`📁 Settings location: ${settingsPath}`);
      this.log(`📄 Existing settings: ${settingsExist ? '✅ Found' : '❌ Not found'}`);
      this.log('');

      // Build configuration overrides from flags
      const overrides: any = {};

      if (flags.endpoint) {
        overrides.OTEL_EXPORTER_OTLP_ENDPOINT = flags.endpoint;
        // Also update metrics endpoint to match
        overrides.OTEL_EXPORTER_OTLP_METRICS_ENDPOINT = `${flags.endpoint}/v1/metrics`;
      }

      if (flags['service-name']) {
        overrides.OTEL_SERVICE_NAME = flags['service-name'];
      }

      if (flags['resource-attributes']) {
        overrides.OTEL_RESOURCE_ATTRIBUTES = flags['resource-attributes'];
      }

      if (flags['enable-telemetry'] !== undefined) {
        overrides.CLAUDE_CODE_ENABLE_TELEMETRY = flags['enable-telemetry'] ? '1' : '0';
      }

      if (flags['log-prompts'] !== undefined) {
        overrides.OTEL_LOG_USER_PROMPTS = flags['log-prompts'] ? '1' : '0';
      }

      // Show configuration that will be applied
      const finalConfig = ConfigManager.mergeOpenTelemetryConfig(overrides);
      
      this.log('🌟 OpenTelemetry configuration:');
      Object.entries(finalConfig.env || {}).forEach(([key, value]) => {
        if (key.startsWith('CLAUDE_CODE_') || key.startsWith('OTEL_')) {
          this.log(`  ${key}: ${value}`);
        }
      });
      this.log('');

      if (flags.dry) {
        this.log('🏃 Dry run mode - no changes made');
        this.log('To apply configuration, run without --dry flag');
        return;
      }

      // Apply the configuration
      if (settingsExist) {
        this.log('🔄 Merging with existing Claude Code settings...');
      } else {
        this.log('🆕 Creating new Claude Code settings file...');
      }

      ConfigManager.initializeOpenTelemetry(overrides);

      this.log('');
      this.log('✅ Claude Code OpenTelemetry configuration completed!');
      this.log('');
      this.log('📝 Next steps:');
      this.log('  1. Restart Claude Code for changes to take effect');
      this.log('  2. Run `uno claudetel status` to verify configuration');
      this.log('  3. Check that telemetry data is being sent to your collector');

    } catch (error) {
      this.error(`Failed to configure OpenTelemetry: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}