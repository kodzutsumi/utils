// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $ConditionOf } from './$condition_of.ts';

/**
 * Represents a condition with a "then" branch set to `true` and an "else" branch set to `false`.
 */
export type $AsCondition = $ConditionOf<true, false>;
