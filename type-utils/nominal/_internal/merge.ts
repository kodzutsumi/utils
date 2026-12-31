// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Extends } from '@kz/type-utils/types';
import type { $ConditionOf } from '@kz/type-utils/capabilities';

/**
 * Merges the properties of a type into a single type, preserving the original type structure.
 *
 * @template Type - The type to be merged.
 *
 * @internal
 */
export type Merge<Type> = Extends<
  Type,
  Type,
  $ConditionOf<
    {
      [Key in keyof Type]: Type[Key];
    },
    never
  >
>;
