#!/usr/bin/env node

const path = require('path');
const { run } = require('@oclif/core');

// In development, use tsx to run TypeScript directly
// In production, run the compiled JavaScript
const isDev = process.env.NODE_ENV === 'development' || !require('fs').existsSync(path.join(__dirname, '..', 'dist'));

if (isDev) {
  // Use tsx to run TypeScript directly in development
  require('tsx/cjs');
  require('../src/index.ts');
} else {
  require('../dist/index.js');
}
