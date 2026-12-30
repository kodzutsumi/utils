// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $ConditionOf } from '@kz/type-utils/capabilities';

import type { IsNil } from './is_nil.ts';
import type { IsNever } from './is_never.ts';

/**
 * Converts a type to `null` if it is `nil` or `never`, otherwise retains the original type.
 */
export type ToNull<Type> = IsNil<
  Type,
  $ConditionOf<null, IsNever<Type, $ConditionOf<null, Type>>>
>;
