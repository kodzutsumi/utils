// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsForward,
  $AsLoose,
  $AsSafe,
  $AsUnified,
  $UseDistributed,
  $UseReversed,
  $UseStrict,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';
import type { IsType } from './is_type.ts';

/**
 * A type that checks if a given type is the `unknown` type.
 *
 * @template Type - The type to check.
 * @template Settings - The capabilities and settings for the type check.
 * @returns The `$Then` type result if the type is `unknown`, otherwise the `$Else` type result.
 */
export type IsUnknown<
  Type,
  Settings extends $UseReversed | $UseUnsafe | $UseDistributed | $UseStrict =
    & $AsForward
    & $AsSafe
    & $AsUnified
    & $AsLoose,
> = IsType<Type, unknown, Settings>;
