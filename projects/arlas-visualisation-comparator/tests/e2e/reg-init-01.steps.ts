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

import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given: givenStep, When: whenStep, Then: thenStep } = createBdd();

givenStep(
  'the user opens the comparator demo page with preset {string}',
  async ({ page }, presetName: string) => {
    const baseUrl = process.env['TEST_BASE_URL'] || 'http://localhost:4200/comparator-demo';
    await page.goto(`${baseUrl}?scenario=${encodeURIComponent(presetName)}`);
    await expect(page.getByTestId('comparator-host-panel')).toBeVisible();
  }
);

whenStep('the user clicks the Open button', async ({ page }) => {
  await page.getByTestId('open-comparator-btn').click();
});

thenStep('the full-screen comparator container is visible', async ({ page }) => {
  await expect(page.getByTestId('comparator-fullscreen')).toBeVisible();
  await expect(page.getByTestId('comparator-host-panel')).toBeHidden();
});

whenStep('the user clicks the Close button', async ({ page }) => {
  await page.getByTestId('close-comparator-btn').click();
});

thenStep(
  'the full-screen comparator container disappears and the host panel is visible again',
  async ({ page }) => {
    await expect(page.getByTestId('comparator-fullscreen')).toBeHidden();
    await expect(page.getByTestId('comparator-host-panel')).toBeVisible();
  }
);
