// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $UseDistributed } from './$use_distributed.ts';

/**
 * Retrieves the {@linkcode $UseDistributed} setting from the given settings type for the {@linkcode $UseDistributed} capability. If the settings type does not explicitly specify the {@linkcode $UseDistributed} setting, the default value is used.
 *
 * @template $Settings - The settings type from which to retrieve the {@linkcode $UseDistributed} setting.
 * @template Default - The default value to use if the {@linkcode $UseDistributed} setting is not explicitly specified in the settings type.
 *
 * @see {@linkcode $UseDistributed} for the capability that this type retrieves the setting from.
 */
export type $GetUseDistributed<$Settings, Default extends boolean = false> =
  $Settings extends $UseDistributed<infer $AsDistributed> ? $AsDistributed
    : Default;
