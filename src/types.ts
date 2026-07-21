/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FnPreset = 'constant' | 'linear' | 'n_log_n' | 'quadratic';

export interface RecurrenceParams {
  a: number; // Number of subproblems
  b: number; // Factor by which problem size is divided
  f_n: FnPreset; // Cost function type
}

export type MasterTheoremCase = 'case1' | 'case2' | 'case3';

export interface LoomLevelData {
  level: number;
  piecesCount: number; // a^level
  pieceSizeStr: string; // "n / b^level"
  glueCostStr: string; // "f(n/b^level)"
  levelTotalCostStr: string; // "a^level * f(n/b^level)"
}

export interface RecapCard {
  id: string;
  name: string;
  description: string;
  recurrence: string; // e.g. "T(n) = 2T(n/2) + 1"
  caseType: MasterTheoremCase;
  why: string;
}
