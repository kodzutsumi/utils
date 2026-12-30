// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsForward,
  $AsLoose,
  $AsStrict,
  $AsUnified,
  $UseDistributed,
  $UseReversed,
  $UseStrict,
} from '@kz/type-utils/capabilities';

import type { _IsSpecial } from './_is_special.ts';
import type { _CheckOrdinary } from './_check_ordinary.ts';
import type { _IsAny } from './_is_any.ts';
import type { _SpecialToBoolean } from './_special_to_boolean.ts';

/**
 * Compares "special" types against each other based on provided settings.
 *
 * If `Type` is not a special type, the types are referred to `_CheckOrdinary` for further checking.
 * Performing ordinary comparisons on an ordinary and special type return unexpected results, so providing
 * necessary settings is important to ensure the effective use of the check.
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |------------|-----------|-------------|
 * | `$UseStrict` | No | Determines whether to perform a strict check. |
 * | `$UseReversed` | No | Determines whether to reverse the check. |
 * | `$UseDistributed` | No | Determines whether to use a unified comparison strategy. |
 *
 * ### Defaults
 * | Capability | Default/inferred |
 * |------------|---------|
 * | `$UseStrict` | `$AsStrict` |
 * | `$UseReversed` | `$AsForward` |
 * | `$UseDistributed` | `$AsDistributed` |
 *
 * ### Behavior matrix
 * If `Type` is not a "special" type, it is referred to `_CheckOrdinary` for further checking.
 *
 * | Name | `$UseReversed` | `$UseDistributed` | `$UseStrict` | Result |
 * |------|----------|---------|-----------------------|--------|
 * | Default | `$AsForward` | `$AsUnified` | `$AsLoose` | Performs a standard type check equivalent to `Type extends TargetType`. |
 * | Strict |  |  | `$AsStrict` | Performs a strict type check equivalent to `[Type, TargetType] extends [TargetType, Type]`. |
 * | Reversed | `$AsReversed` | `$AsUnified` |  | Performs a reversed type check equivalent to `TargetType extends Type`. |
 * | Distributed | `$AsForward` | `$AsDistributed` |  | Performs a distributed type check equivalent to `Type extends TargetType` applied in a distributed manner. |
 * | Reverse distributed | `$AsReversed` | `$AsDistributed` |  | Performs a reverse distributed type check equivalent to `TargetType extends Type` applied in a distributed manner. |
 *
 * @template Type - The type being checked.
 * @template TargetType - The type to check against.
 * @template Settings - A combination of capabilities that determine the behavior of the check (default is `DefaultSettings`).
 * @returns `true` if the check passes based on the specified settings, otherwise `false`.
 * @internal
 */
export type _CheckSpecial<
  Type,
  TargetType,
  Settings extends $UseReversed | $UseDistributed | $UseStrict =
    & $AsForward
    & $AsUnified
    & $AsLoose,
> = _SpecialToBoolean<
  _IsAny<TargetType> extends true ? _IsAny<Type> extends true ? true
    : Settings extends $AsStrict ? false
    : _CheckOrdinary<Type, TargetType, Settings>
    : _CheckOrdinary<Type, TargetType, Settings>
>;
