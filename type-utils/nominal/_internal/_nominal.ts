// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { If } from '@kz/type-utils/logic';
import type { $ConditionOf } from '@kz/type-utils/capabilities';

/**
 * A utility type for creating nominal types with optional strictness.
 *
 * @template Type - The underlying type of the nominal type.
 * @template Name - The unique name for the nominal type.
 * @template AsStrict - Whether the nominal type should be strictly enforced.
 *
 * @internal
 */
export type _Nominal<
  Type extends unknown = unknown,
  Name extends PropertyKey = PropertyKey,
  AsStrict extends boolean = false,
> = If<
  AsStrict,
  $ConditionOf<{ readonly [K in Name]: Type }, { readonly [K in Name]?: Type }>
>;
