#!/usr/bin/env node

import { run } from '@oclif/core';

run().catch((error: Error) => {
  console.error('Error:', error.message);
  process.exit(1);
});