// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsInitial,
  $AsSafe,
  $UseInverted,
  $UseNullSetting,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

import type { ResolveBoolean } from './_internal/mod.ts';

/**
 * Converts a given type to its boolean equivalent based on the specified capabilities.
 *
 * @template Type - The type to be converted to its boolean equivalent.
 * @template $Settings - The capabilities that influence the conversion.
 */
// deno-doc-ignore private-type-ref
export type ToBoolean<
  Type,
  $Settings extends $UseInverted | $UseUnsafe | $UseNullSetting =
    & $AsInitial
    & $AsSafe,
> = ResolveBoolean<Type, $Settings>;
