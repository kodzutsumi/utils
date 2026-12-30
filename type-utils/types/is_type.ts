// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $LogicCapabilities,
  $LogicDefaults,
  If,
} from '@kz/type-utils/logic';

import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';

import type { IsType as _IsType } from './_internal/mod.ts';

/**
 * Checks if `Type` matches `TargetType` based on the specified `Settings`.
 *
 * The behavior of the check is determined by the capabilities included in `Settings`:
 * - If `AsStrict` is included, it checks if `Type` is assignable to `TargetType`.
 * - If `AsLoose` is included, it checks if `TargetType` is assignable to `Type`.
 * - If `AsSafe` is included, it retains the actual `boolean` result of the check.
 * - If `AsUnsafe` is included, it casts the result to `true` if the check not `false`.
 * - If `AsUnified` is included, it performs a non-distributive check.
 * - If `AsDistributed` is included, it distributes the check over unions in both `TargetType` and `Type`.
 *
 * Additionally, if either `TargetType` or `Type` is a special type (like `any`, `never`, etc.), it applies specific logic to handle those cases, ensuring that the check behaves predictably even with edge cases.
 *
 * @template TargetType - The type to check against.
 * @template Type - The type being checked.
 * @template Settings - A combination of capabilities that determine the behavior of the check (default is `DefaultSettings`).
 * @returns The `$Then` type result if `Type` matches `TargetType` according to the specified `Settings`, otherwise the `$Else` type result.
 */
export type IsType<
  Type,
  TargetType,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = If<
  _IsType<Type, TargetType, Extract<Settings, $IsTypeCapabilities>>,
  Extract<Settings, $LogicCapabilities>
>;
