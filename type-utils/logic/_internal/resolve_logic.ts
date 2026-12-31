// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { ToBoolean } from '@kz/type-utils/boolean';
import type {
  $Finalize,
  $IsNullSetting,
  $PickUseCondition,
  $PickUseFinal,
  $PickUseInverted,
  $UseFinal,
} from '@kz/type-utils/capabilities';

import type { $LogicCapabilities } from '../$logic_capabilities.ts';
import type { $LogicDefaults } from '../$logic_defaults.ts';

import type { _ResolveCondition } from './_resolve_condition.ts';

type $Capabilities = $LogicCapabilities;
type $Defaults = $LogicDefaults;

/**
 * Resolves the logical value of an operand based on the provided settings.
 *
 * @template Operand - The operand whose logical value is to be resolved.
 * @template $Settings - The settings that influence the resolution of the logical value.
 *
 * @see {@linkcode $LogicCapabilities} For capability matrix.
 *
 * @internal
 */
export type ResolveLogic<
  Operand extends boolean | $UseFinal,
  $Settings extends $Capabilities = $Defaults,
> = $IsNullSetting<$Settings> extends true
  ? _ResolveCondition<ToBoolean<$Finalize<Operand>>>
  : _ResolveCondition<
    ToBoolean<
      $Finalize<Operand, $PickUseFinal<$Settings>>,
      $Settings & $PickUseInverted<$Settings>
    >,
    $PickUseCondition<$Settings>
  >;

type B = ToBoolean<true>;
