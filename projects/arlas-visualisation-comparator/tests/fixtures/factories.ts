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

import { ComparisonState } from '../../src/public-api';

export function createComparisonState(
  overrides: Partial<ComparisonState> = {}
): ComparisonState {
  return {
    schemaVersion: 1,
    layout: 'side-by-side',
    globalOpacity: 100,
    sidebarOpen: true,
    items: [
      { id: 's2b-20261106-36lvm', collection: 'eoaws' }
    ],
    itemAssignments: [],
    panelVisualizations: {
      P1: null,
      P2: null,
      P3: null,
      P4: null
    },
    view: {
      center: [32.58495, -12.25551],
      zoom: 9,
      bearing: 0,
      pitch: 0,
      terrain3d: false,
      basemapName: 'Light'
    },
    ...overrides
  };
}
