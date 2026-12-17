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

export type PanelId = 'P1' | 'P2' | 'P3' | 'P4';

export type ComparisonLayout = 'side-by-side' | 'swipe' | 'three-columns' | 'grid-2x2';

export type AssignmentMode = 'single' | 'multi';

export interface ComparisonItemRef {
  id: string;
  collection: string;
}

export interface ComparisonItemAssignment {
  id: string;
  collection: string;
  mode?: AssignmentMode;
  panels?: PanelId[];
}

export interface ComparisonPanelVisualizations {
  P1?: string | null;
  P2?: string | null;
  P3?: string | null;
  P4?: string | null;
}

export interface ComparisonViewState {
  center?: [number, number];
  zoom?: number;
  bearing?: number;
  pitch?: number;
  terrain3d?: boolean;
  basemapName?: string;
}

export interface ComparisonState {
  schemaVersion?: number;
  layout?: ComparisonLayout;
  globalOpacity?: number;
  sidebarOpen?: boolean;
  items?: ComparisonItemRef[];
  itemAssignments?: ComparisonItemAssignment[];
  panelVisualizations?: ComparisonPanelVisualizations;
  view?: ComparisonViewState;
}
