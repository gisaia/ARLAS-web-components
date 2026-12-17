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
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  provideZonelessChangeDetection
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describeFeature, loadFeatureFromText } from '@amiceli/vitest-cucumber';
import { expect } from 'vitest';
import { COMPARATOR_LIBRARY_NAME } from '../../src/public-api';

@Component({
  selector: 'arlas-test-host-smoke',
  standalone: true,
  template: `
    <div data-testid="smoke-host">{{ label() }}</div>
    <button type="button" data-testid="smoke-close-btn" (click)="closed.emit()">Close</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
class SmokeTestHostComponent {
  public readonly label = input<string>('');
  public readonly closed = output<void>();
}

const featurePath = resolve(
  process.cwd(),
  'projects/arlas-visualisation-comparator/specs/validation_and_testing/gherkin_scenarios/reg-init-01.feature'
);

const feature = loadFeatureFromText(readFileSync(featurePath, 'utf8'));

describeFeature(
  feature,
  ({ Scenario, BeforeEachScenario }) => {
    let inputLabel = '';
    let renderedLabel = '';
    let closeCount = 0;

    BeforeEachScenario(() => {
      inputLabel = '';
      renderedLabel = '';
      closeCount = 0;
    });

    Scenario(
      'Zoneless Angular TestBed mounts a harness component and emits events',
      ({ Given, When, Then }) => {
        Given('a minimal zoneless Angular test host is mounted', () => {
          inputLabel = COMPARATOR_LIBRARY_NAME;
        });

        When('the user triggers the close action', async () => {
          TestBed.resetTestingModule();
          await TestBed.configureTestingModule({
            imports: [SmokeTestHostComponent],
            providers: [provideZonelessChangeDetection()]
          }).compileComponents();

          const fixture: ComponentFixture<SmokeTestHostComponent> =
            TestBed.createComponent(SmokeTestHostComponent);
          fixture.componentRef.setInput('label', inputLabel);
          fixture.componentInstance.closed.subscribe(() => {
            closeCount += 1;
          });
          fixture.detectChanges();
          renderedLabel =
            fixture.nativeElement.querySelector('[data-testid="smoke-host"]')?.textContent?.trim() ?? '';

          const button = fixture.nativeElement.querySelector(
            '[data-testid="smoke-close-btn"]'
          ) as HTMLButtonElement | null;
          button?.click();
          fixture.detectChanges();
        });

        Then('the host renders the library identifier and emits the close event', () => {
          expect(renderedLabel).toBe('arlas-visualisation-comparator');
          expect(closeCount).toBe(1);
        });
      }
    );
  },
  { includeTags: ['integration'] }
);
