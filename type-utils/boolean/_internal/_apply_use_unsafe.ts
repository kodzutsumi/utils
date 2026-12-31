// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsSafe,
  $AsUnsafe,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

/**
 * Applies the `$UseUnsafe` capability to the given boolean operand.
 *
 * @template Operand - The boolean operand to which the `$UseUnsafe` capability is applied.
 * @template $Settings - The capabilities that influence the application.
 *
 * @internal
 */
export type _ApplyUseUnsafe<
  Operand extends boolean = boolean,
  $Settings extends $UseUnsafe = $AsSafe,
> = $Settings extends $AsUnsafe ? true extends Operand ? true
  : false
  : Operand;
