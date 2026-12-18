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

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describeFeature, loadFeatureFromText } from '@amiceli/vitest-cucumber';
import Ajv2020 from 'ajv/dist/2020';
import addFormats from 'ajv-formats';
import { expect } from 'vitest';
import { ComparisonState } from '../../src/public-api';
import { createComparisonState } from '../fixtures';

const featurePath = resolve(
  __dirname,
  '../../specs/validation_and_testing/gherkin_scenarios/reg-init-01.feature'
);
const schemaPath = resolve(
  __dirname,
  '../../specs/app_specification/interfaces/data_contracts/comparison_state.schema.json'
);

const feature = loadFeatureFromText(readFileSync(featurePath, 'utf8'));
const schema = JSON.parse(readFileSync(schemaPath, 'utf8')) as Record<string, unknown>;

describeFeature(
  feature,
  ({ Scenario }) => {
    let state: ComparisonState;
    let isValid = false;
    let validationErrors: unknown = null;

    Scenario('Default ComparisonState fixture satisfies the JSON schema', ({ Given, When, Then, And }) => {
      Given('a default ComparisonState fixture is created', () => {
        state = createComparisonState();
      });

      When('the state is validated against comparison_state.schema.json', () => {
        const ajv = new Ajv2020({ allErrors: true, strict: false });
        addFormats(ajv);
        const validate = ajv.compile(schema);
        isValid = validate(state);
        validationErrors = validate.errors;
      });

      Then('the schema validation succeeds', () => {
        expect(validationErrors).toBeNull();
        expect(isValid).toBe(true);
      });

      And('the default layout is "side-by-side" with opacity 100 and sidebarOpen true', () => {
        expect(state.schemaVersion).toBe(1);
        expect(state.layout).toBe('side-by-side');
        expect(state.globalOpacity).toBe(100);
        expect(state.sidebarOpen).toBe(true);
      });
    });
  },
  { includeTags: ['unit'] }
);
