// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $LogicCapabilities,
  $LogicDefaults,
  If,
} from '@kz/type-utils/logic';

/**
 * Resolves whether a type extends another type based on the provided logic settings.
 *
 * @template Type - The type to check.
 * @template SuperType - The type to check against.
 * @template $Settings - The logic settings to use for the resolution.
 *
 * @internal
 */
export type ResolveExtends<
  Type,
  SuperType,
  $Settings extends $LogicCapabilities = $LogicDefaults,
> = If<Type extends SuperType ? true : false, $Settings>;
