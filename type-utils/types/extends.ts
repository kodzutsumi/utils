// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';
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

import type { ResolveExtends } from './_internal/mod.ts';

/**
 * Determines if `Type` extends `SuperType` based on the specified capability settings.
 *
 * ## Capabilities
 * Inherits capabilities from {@linkcode $LogicCapabilities} for handling the logical result.
 *
 * | Capability | Required? | Description |
 * |-----------|-----------|-------------|
 * | `$UseReversed` | No | Determines if the type comparison should be reversed. |
 * | `$UseDistributed` | No | Determines if the type comparison should be unified. |
 * | `$UseStrict` | No | Determines if the type comparison should be strict. |
 *
 * #### Defaults
 * | Capability | Default | Inferred? |
 * |-----------|---------|-----------|
 * | `$UseReversed` | `$AsForward` | Yes |
 * | `$UseDistributed` | `$AsUnified` | Yes |
 * | `$UseStrict` | `$AsLoose` | Yes |
 *
 * > [!NOTE]
 * > ___Inferred?___ indicates the setting default is inferred if not present in the capability settings.
 *
 * ### Behavior matrix
 * This only covers the comparison behavior for the specified capabilities. For the logic handling of the result, see {@linkcode $LogicCapabilities}.
 *
 * | Name | `$UseReversed` | `$UseDistributed` | `$UseStrict` |
 * |------|---------------|---------------|-------------|
 * | __Default/inferred__ | _inferred_ | _inferred_ | _inferred_ |
 * | __Reversed__ | `$AsReversed` | _inferred_ | _inferred_ |
 * | __Unified__ | _inferred_ | `$AsUnified` | _inferred_ |
 * | __Strict__ | _inferred_ | _inferred_ | `$AsStrict` |
 * | __Unified reversed__ | `$AsReversed` | `$AsUnified` | _inferred_ |
 * | __Strict reversed__ | `$AsReversed` | _inferred_ | `$AsStrict` |
 * | __Strict unified__ | _inferred_ | `$AsUnified` | `$AsStrict` |
 * | __Strict unified reversed__ | `$AsReversed` | `$AsUnified` | `$AsStrict` |
 *
 * #### Default/inferred
 * Performs a standard `Type extends SuperType` check.
 *
 * #### Reversed
 * Performs a reversed `SuperType extends Type` check.
 *
 * #### Unified
 * Performs a unified comparison of `[Type] extends SuperType`.
 *
 * #### Strict
 * Exact match, performing a strict comparison of `Type extends SuperType && SuperType extends Type`.
 *
 * #### Unified reversed
 * Performs a unified comparison with the order of types reversed: `[SuperType] extends Type`.
 *
 * #### Strict reversed
 * Equivalent to the __Strict__ behavior, performs a strict comparison with the order of types reversed: `SuperType extends Type && Type extends SuperType`.
 *
 * #### Strict unified
 * Performs a strict comparison while also unifying the types: `[Type] extends [SuperType] && [SuperType] extends [Type]`.
 *
 * #### Strict unified reversed
 * Equivalent to the __Strict unified__ behavior, performs a strict comparison with unified types and the order of types reversed: `[SuperType] extends [Type] && [Type] extends [SuperType]`.
 *
 * @example TODO
 * //TODO(@ebntly): Add an example
 *
 * @template Type - The type to check.
 * @template SuperType - The super type to check against.
 * @template $Settings - The capability settings.
 * @returns The `$Then` type result if `Type` extends `SuperType` according to the specified `$Settings`, otherwise the `$Else` type result.
 *
 * @see {@linkcode $LogicCapabilities} For the logic capability matrix.
 * @see {@linkcode $UseReversed}
 * @see {@linkcode $UseDistributed}
 * @see {@linkcode $UseStrict}
 */
export type Extends<
  Type,
  SuperType,
  $Settings extends
    | $LogicCapabilities
    | $UseReversed
    | $UseDistributed
    | $UseStrict = $LogicDefaults & $AsForward & $AsUnified & $AsLoose,
> = $Settings extends $AsStrict
  ? ResolveExtends<[SuperType, Type], [Type, SuperType], $Settings>
  : $Settings extends $AsDistributed
    ? $Settings extends $AsReversed ? ResolveExtends<SuperType, Type, $Settings>
    : $Settings extends $AsReversed
      ? ResolveExtends<[SuperType], [Type], $Settings>
    : ResolveExtends<[Type], [SuperType], $Settings>
  : ResolveExtends<Type, SuperType, $Settings>;
