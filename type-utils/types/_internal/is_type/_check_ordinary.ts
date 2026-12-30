// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsDistributed,
  $AsForward,
  $AsLoose,
  $AsReversed,
  $AsStrict,
  $AsUnified,
  $UseDistributed,
  $UseReversed,
  $UseStrict,
} from '@kz/type-utils/capabilities';
import type { _SpecialToBoolean } from './_special_to_boolean.ts';

/**
 * Performs the standard type check based on the specified capabilities for comparison direction, strictness and distribution.
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |------------|-----------|-------------|
 * | `$UseReversed` | No | Enables reversed type checking. |
 * | `$UseDistributed` | No | Enables distributed type checking. |
 * | `$UseStrict` | No | Enables strict type checking. |
 *
 * ### Defaults
 * | Capability | Default/inferred |
 * |------------|------------------|
 * | `$UseReversed` | `$AsForward` |
 * | `$UseDistributed` | `$AsUnified` |
 * | `$UseStrict` | `$AsLoose` |
 *
 * ### Behavior matrix
 * | Name | `$UseReversed` | `$UseDistributed` | `$UseStrict` | Result |
 * |------|------------|-----------------|------------|--------|
 * | Default | `$AsForward` | `$AsUnified` | `$AsLoose` | Performs a standard type check equivalent to `Type extends TargetType`. |
 * | Strict |  |  | `$AsStrict` | Performs a strict type check equivalent to `[Type, TargetType] extends [TargetType, Type]`. |
 * | Reversed | `$AsReversed` | `$AsUnified` | | Performs a reversed type check equivalent to `TargetType extends Type`. |
 * | Distributed | `$AsForward` | `$AsDistributed` |  | Performs a distributed type check equivalent to `Type extends TargetType` applied in a distributed manner. |
 * | Reverse distributed | `$AsReversed` | `$AsDistributed` |  | Performs a reverse distributed type check equivalent to `TargetType extends Type` applied in a distributed manner. |
 *
 * @template Type - The type being checked.
 * @template TargetType - The type to check against.
 * @template Settings - A combination of capabilities that determine the behavior of the check.
 * @returns `true` if the check passes based on the specified settings, otherwise `false`.
 * @internal
 */
export type _CheckOrdinary<
  Type,
  TargetType,
  Settings extends $UseReversed | $UseDistributed | $UseStrict =
    & $AsForward
    & $AsUnified
    & $AsLoose,
> = _SpecialToBoolean<
  Settings extends $AsStrict
    ? [Type, TargetType] extends [TargetType, Type] ? true : false
    : Settings extends $AsDistributed
      ? Settings extends $AsReversed ? TargetType extends Type ? true : false
      : Type extends TargetType ? true
      : false
    : Settings extends $AsReversed ? [TargetType] extends [Type] ? true : false
    : [Type] extends [TargetType] ? true
    : false
>;
