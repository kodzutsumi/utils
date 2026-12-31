// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsInitial,
  $AsSafe,
  $PickUseInverted,
  $PickUseUnsafe,
  $UseInverted,
  $UseNullSetting,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

import type { _ApplyUseUnsafe } from './_apply_use_unsafe.ts';
import type { _ApplyUseInverted } from './_apply_use_inverted.ts';

import type { Falsy } from '../falsy.ts';

/**
 * Resolves the boolean equivalent of a given type based on the specified capabilities.
 *
 * @template Type - The type to be resolved to its boolean equivalent.
 * @template $Settings - The capabilities that influence the resolution.
 */
export type ResolveBoolean<
  Type,
  $Settings extends $UseInverted | $UseUnsafe | $UseNullSetting =
    & $AsInitial
    & $AsSafe,
> = _ApplyUseInverted<
  _ApplyUseUnsafe<
    Type extends Falsy ? false
      : true,
    $PickUseUnsafe<$Settings>
  >,
  $PickUseInverted<$Settings>
>;
