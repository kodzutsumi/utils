// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';

import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';
import type { Nil } from './nil.ts';
import type { IsType } from './is_type.ts';

/**
 * A type that checks if a given type is `null` or `undefined`.
 *
 * @template Type - The type to check.
 * @template Settings - The capabilities and settings for the type check.
 * @returns The `$Then` type result if the type is `nil`, otherwise the `$Else` type result.
 */
export type IsNil<
  Type,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = IsType<Type, Nil, Settings>;
