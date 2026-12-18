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

import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'arlas-comparator-demo',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './comparator-demo.component.html',
  styleUrl: './comparator-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ComparatorDemoComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  public readonly selectedPreset = signal('default-3-items');
  public readonly isComparatorOpen = signal(false);

  public ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const scenarioParam = params.get('scenario');
      if (scenarioParam) {
        this.selectedPreset.set(scenarioParam);
      }
    });
  }

  public openComparator(): void {
    this.isComparatorOpen.set(true);
  }

  public closeComparator(): void {
    this.isComparatorOpen.set(false);
  }
}
