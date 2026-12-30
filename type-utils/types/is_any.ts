// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';

import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';
import type { IsType } from './is_type.ts';
import type { Any } from './any.ts';

/**
 * A type that checks if a given type is the `any` type.
 *
 * @template Type - The type to check.
 * @template Settings - The capabilities and settings for the type check.
 * @returns The `$Then` type result if the type is `any`, otherwise the `$Else` type result.
 */
export type IsAny<
  Type,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = IsType<Type, Any<'i11n#utility'>, Settings>;
