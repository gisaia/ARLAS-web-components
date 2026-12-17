/*
 * Licensed to Gisaïa under one or more contributor
 * license agreements. See the NOTICE.txt file distributed with
 * this work for additional information regarding copyright
 * ownership. Gisaïa licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'specs/validation_and_testing/gherkin_scenarios/**/*.feature',
  steps: 'tests/e2e/**/*.ts',
  tags: '@e2e',
  missingSteps: 'fail-on-gen',
  outputDir: 'tests/e2e/.features-gen',
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  reporter: 'list',
  webServer: process.env['TEST_BASE_URL']
    ? undefined
    : {
        command: 'npx ng serve arlas-web-components-demo --port 4200',
        url: 'http://localhost:4200/comparator-demo',
        reuseExistingServer: true,
        timeout: 120000,
      },
  use: {
    baseURL: process.env['TEST_BASE_URL'] || 'http://localhost:4200/comparator-demo',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        headless: true,
        launchOptions: {
          args: ['--use-gl=angle', '--use-angle=swiftshader'],
        },
      },
    },
  ],
});
