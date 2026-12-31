// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities } from './$logic_capabilities.ts';
import type { $LogicDefaults } from './$logic_defaults.ts';

import type { AndResult, ResolveLogic } from './_internal/mod.ts';

/**
 * Computes the result of a logical AND operation based on the provided operands and settings.
 *
 * ## Operand result matrix
 * | Index | `OperandA` | `OperandB` | Result | Note |
 * |-------|----------|----------|--------|------|
 * | 0 | `true`   | `true`   | `true` | |
 * | 1 | `true`   | `false`  | `false` | |
 * | 2 | `false`  | `true`   | `false` | |
 * | 3 | `false`  | `false`  | `false` | |
 * | 4 | `true`   | `boolean` | `boolean` | Result of index `0` and `1` |
 * | 5 | `false`  | `boolean` | `false` | Result of index `2` and `3` |
 * | 6 | `boolean` | `boolean` | `$AsFalseFinal` | Result of index `0` to `3` (mostly false) |
 * | 7 | `boolean` | `true`   | `boolean` | Result of index `0` and `2` |
 * | 8 | `boolean` | `false`  | `false` | Result of index `1` and `3` |
 *
 * > [!NOTE]
 * > ___Result___ refers to the result before applying capability settings.
 *
 * @example Building a type on the `And` type
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $LogicCapabilities, $LogicDefaults, And } from '@kz/type-utils/logic';
 * import type { $Then } from '@kz/type-utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type User = {
 *   first: string;
 *   last: string;
 * };
 *
 * type Group = {
 *   name: string;
 * };
 *
 * type AdminTag = {
 *   admin: true;
 * };
 *
 * type AdminUser = {
 *   admin: true;
 * } & User;
 *
 * type AdminGroup = {
 *   admin: true;
 * } & Group;
 *
 * type IsUserAdmin<
 *   Type,
 *   $Settings extends $LogicCapabilities = $LogicDefaults,
 * > = And<
 *   Type extends AdminTag ? true : false,
 *   Type extends User ? true : false,
 *   $Settings
 * >;
 *
 * assertTypeIs<IsUserAdmin<AdminUser, $Then<string>>, string>(IS_TRUE);
 *
 * assertTypeIs<IsUserAdmin<AdminGroup, $Then<string>>, false>(IS_TRUE);
 * ```
 *
 * @template OperandA - The first boolean operand.
 * @template OperandB - The second boolean operand.
 * @template $Settings - The logic capabilities settings.
 *
 * @see {@linkcode $LogicCapabilities} For capability matrix.
 * @see {@linkcode $AsFalseFinal}
 */
export type And<
  OperandA extends boolean,
  OperandB extends boolean,
  $Settings extends $LogicCapabilities = $LogicDefaults,
> = ResolveLogic<AndResult<OperandA, OperandB>, $Settings>;
