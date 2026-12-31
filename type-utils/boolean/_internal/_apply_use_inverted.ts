// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsInitial,
  $AsInverted,
  $UseInverted,
} from '@kz/type-utils/capabilities';

/**
 * Applies the `$UseInverted` capability to the given boolean operand.
 *
 * @template Operand - The boolean operand to which the `$UseInverted` capability is applied.
 * @template $Settings - The capabilities that influence the application.
 *
 * @internal
 */
export type _ApplyUseInverted<
  Operand extends boolean,
  $Settings extends $UseInverted = $AsInitial,
> = $Settings extends $AsInverted ? Operand extends true ? false
  : Operand extends false ? true
  : Operand
  : Operand;
