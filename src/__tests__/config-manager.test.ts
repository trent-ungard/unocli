import { ConfigManager } from '../lib/config-manager';

describe('ConfigManager', () => {
  describe('detectOS', () => {
    it('should detect operating system', () => {
      const os = ConfigManager.detectOS();
      expect(os).toMatch(/linux|macos|windows|wsl|unknown/);
    });
  });

  describe('getClaudeSettingsDir', () => {
    it('should return a valid settings directory path', () => {
      const settingsDir = ConfigManager.getClaudeSettingsDir();
      expect(settingsDir).toContain('.claude');
      expect(typeof settingsDir).toBe('string');
    });
  });

  describe('getClaudeSettingsPath', () => {
    it('should return a valid settings file path', () => {
      const settingsPath = ConfigManager.getClaudeSettingsPath();
      expect(settingsPath).toContain('.claude');
      expect(settingsPath).toContain('settings.json');
    });
  });
});