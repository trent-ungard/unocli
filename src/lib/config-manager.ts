import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

export interface OpenTelemetryConfig {
  CLAUDE_CODE_ENABLE_TELEMETRY: string;
  OTEL_EXPORTER_OTLP_ENDPOINT: string;
  OTEL_EXPORTER_OTLP_PROTOCOL: string;
  OTEL_LOGS_EXPORTER: string;
  OTEL_LOG_USER_PROMPTS: string;
  OTEL_METRICS_EXPORTER: string;
  OTEL_EXPORTER_OTLP_METRICS_ENDPOINT: string;
  OTEL_RESOURCE_ATTRIBUTES: string;
  OTEL_SERVICE_NAME: string;
}

export interface ClaudeCodeSettings {
  env?: Record<string, string>;
  [key: string]: any;
}

export class ConfigManager {
  private static readonly DEFAULT_CONFIG: OpenTelemetryConfig = {
    CLAUDE_CODE_ENABLE_TELEMETRY: '1',
    OTEL_EXPORTER_OTLP_ENDPOINT: 'http://cc-otel-collector-nlb-dev-05132f47b9a37526.elb.us-east-1.amazonaws.com:4318',
    OTEL_EXPORTER_OTLP_PROTOCOL: 'http/protobuf',
    OTEL_LOGS_EXPORTER: 'otlp',
    OTEL_LOG_USER_PROMPTS: '1',
    OTEL_METRICS_EXPORTER: 'otlp',
    OTEL_EXPORTER_OTLP_METRICS_ENDPOINT: 'http://cc-otel-collector-nlb-dev-05132f47b9a37526.elb.us-east-1.amazonaws.com:4318/v1/metrics',
    OTEL_RESOURCE_ATTRIBUTES: 'department=unosquare',
    OTEL_SERVICE_NAME: 'claude-code'
  };

  static detectOS(): 'linux' | 'macos' | 'windows' | 'wsl' | 'unknown' {
    const platform = os.platform();
    
    switch (platform) {
      case 'linux':
        // Check if running under WSL
        if (process.env.WSL_DISTRO_NAME || os.release().includes('microsoft')) {
          return 'wsl';
        }
        return 'linux';
      case 'darwin':
        return 'macos';
      case 'win32':
        return 'windows';
      default:
        return 'unknown';
    }
  }

  static getClaudeSettingsDir(): string {
    const detectedOS = this.detectOS();
    const homeDir = os.homedir();

    switch (detectedOS) {
      case 'linux':
      case 'wsl':
      case 'macos':
      case 'windows':
        return path.join(homeDir, '.claude');
      default:
        throw new Error(`Unsupported operating system: ${detectedOS}`);
    }
  }

  static getClaudeSettingsPath(): string {
    return path.join(this.getClaudeSettingsDir(), 'settings.json');
  }

  static settingsFileExists(): boolean {
    return fs.existsSync(this.getClaudeSettingsPath());
  }
  static readClaudeSettings(): ClaudeCodeSettings {
    const settingsPath = this.getClaudeSettingsPath();
    
    if (!fs.existsSync(settingsPath)) {
      return {};
    }

    try {
      const content = fs.readFileSync(settingsPath, 'utf-8');
      return JSON.parse(content);
    } catch (error) {
      throw new Error(`Failed to read Claude settings file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static writeClaudeSettings(settings: ClaudeCodeSettings): void {
    const settingsDir = this.getClaudeSettingsDir();
    const settingsPath = this.getClaudeSettingsPath();

    if (!fs.existsSync(settingsDir)) {
      fs.mkdirSync(settingsDir, { recursive: true });
    }

    try {
      const content = JSON.stringify(settings, null, 2);
      fs.writeFileSync(settingsPath, content, 'utf-8');
    } catch (error) {
      throw new Error(`Failed to write Claude settings file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static mergeOpenTelemetryConfig(otelConfig?: Partial<OpenTelemetryConfig>): ClaudeCodeSettings {
    const config = { ...this.DEFAULT_CONFIG, ...otelConfig };
    const existingSettings = this.readClaudeSettings();
  
    if (!existingSettings.env) {
      existingSettings.env = {};
    }

    Object.entries(config).forEach(([key, value]) => {
      existingSettings.env![key] = value;
    });

    return existingSettings;
  }

  static initializeOpenTelemetry(overrides?: Partial<OpenTelemetryConfig>): void {
    const mergedSettings = this.mergeOpenTelemetryConfig(overrides);
    this.writeClaudeSettings(mergedSettings);
  }
  
  static getCurrentOpenTelemetryConfig(): Partial<OpenTelemetryConfig> {
    const settings = this.readClaudeSettings();
    const config: Partial<OpenTelemetryConfig> = {};

    if (settings.env) {
      Object.keys(this.DEFAULT_CONFIG).forEach(key => {
        if (settings.env![key]) {
          (config as any)[key] = settings.env![key];
        }
      });
    }

    return config;
  }
}