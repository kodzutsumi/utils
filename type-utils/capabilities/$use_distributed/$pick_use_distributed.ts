// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $GetUseDistributed } from './$get_use_distributed.ts';
import type { $UseDistributed } from './$use_distributed.ts';

/**
 * Picks the {@linkcode $UseDistributed} setting from the given settings type for the {@linkcode $UseDistributed} capability. If the settings type does not explicitly specify the {@linkcode $UseDistributed} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to pick the {@linkcode $UseDistributed} setting.
 * @template Default - The default value to use if the {@linkcode $UseDistributed} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseDistributed} for the capability that this type picks the setting from.
 */
export type $PickUseDistributed<$Settings, Default extends boolean = false> =
  $UseDistributed<
    $GetUseDistributed<$Settings, Default>
  >;
