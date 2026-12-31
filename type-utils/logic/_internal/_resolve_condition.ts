// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsCondition,
  $UseCondition,
  $UseElse,
  $UseThen,
} from '@kz/type-utils/capabilities';

import type { _ResolveResult } from './_resolve_result.ts';

type $Capabilities = $UseCondition;
type $Defaults = $AsCondition;

/**
 * Represents the result of a conditional type resolution based on a boolean operand and specific settings.
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |------------|-----------|-------------|
 * | `$UseCondition` | No | Indicates that conditional types are supported. |
 *
 * ### Defaults
 * | Capability | Default | Inferred? |
 * |------------|---------|-----------|
 * | `$UseCondition` | `$AsCondition` | Yes |
 *
 * > [!NOTE]
 * > ___Inferred?___ indicates the setting default is inferred if not present in the capability settings.
 *
 * ### Behavior matrix
 * | Name | `$UseCondition` |
 * |------|------------|
 * | __Default/inferred__ | _inferred_ |
 * | __Then__ | `$Then<string>` |
 * | __Else__ | `$Else<number>` |
 * | __Full condition__ | `$ConditionOf<string, number>` |
 *
 * #### Default/inferred
 * Default to the inferred behavior based on the `$UseCondition` capability.
 *
 * The `$Then` type is `true` and the `$Else` type is `false`.
 *
 * #### Then
 * The provided `$Then` type (`string` in the example) is used when the operand is `true`.
 *
 * The `$Else` type is inferred as `false`.
 *
 * #### Else
 * The provided `$Else` type (`number` in the example) is used when the operand is `false`.
 *
 * The `$Then` type is inferred as `true`.
 *
 * #### Full condition
 * The provided `$Then` type (`string` in the example) is used when the operand is `true`.
 *
 * The provided `$Else` type (`number` in the example) is used when the operand is `false`.
 *
 * @template Operand - The boolean operand.
 * @template $Settings - The settings defining the conditional resolution behavior.
 *
 * @internal
 */
export type _ResolveCondition<
  Operand extends boolean,
  $Settings extends $Capabilities = $Defaults,
> = $Settings extends $UseThen<infer T>
  ? $Settings extends $UseElse<infer E> ? _ResolveResult<Operand, T, E>
  : _ResolveResult<Operand, T, false>
  : $Settings extends $UseElse<infer E> ? _ResolveResult<Operand, true, E>
  : _ResolveResult<Operand, true, false>;
