// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities } from './$logic_capabilities.ts';
import type { $LogicDefaults } from './$logic_defaults.ts';

import type { ResolveLogic, XnorResult } from './_internal/mod.ts';

/**
 * Computes the result of a logical XNOR operation based on the provided operands and settings.
 *
 * ## Operand result matrix
 * | Index | `OperandA` | `OperandB` | Result | Note |
 * |-------|----------|----------|--------|------|
 * | 0 | `true`   | `true`   | `true` | |
 * | 1 | `true`   | `false`  | `false` | |
 * | 2 | `false`  | `true`   | `false` | |
 * | 3 | `false`  | `false`  | `true` | |
 * | 4 | `true`   | `boolean` | `boolean` | Result of index `0` and `1` |
 * | 5 | `false`  | `boolean` | `boolean` | Result of index `2` and `3` |
 * | 6 | `boolean` | `boolean` | `boolean` | Result of index `0` to `3` |
 * | 7 | `boolean` | `true`   | `boolean` | Result of index `0` and `2` |
 * | 8 | `boolean` | `false`  | `boolean` | Result of index `1` and `3` |
 *
 * > [!NOTE]
 * > ___Result___ refers to the result before applying capability settings.
 *
 * @example Building a type on the `Xnor` type
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $LogicCapabilities, $LogicDefaults, Xnor } from '@kz/type-utils/logic';
 * import type { $Then } from '@kz/type-utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type ServiceId = `service:${number}`;
 * type ServiceKey = `service${string}`;
 *
 * type ServiceMEU = 'service:6825';
 * type ServicePJK = 'service:PJK';
 *
 * type IsService<
 *   Type,
 *   $Settings extends $LogicCapabilities = $LogicDefaults,
 * > = Xnor<
 *   Type extends ServiceId ? true : false,
 *   Type extends ServiceKey ? true : false,
 *   $Settings
 * >;
 *
 * assertTypeIs<IsService<ServiceMEU, $Then<string>>, string>(IS_TRUE);
 *
 * assertTypeIs<IsService<ServicePJK, $Then<string>>, false>(IS_TRUE);
 * ```
 *
 * @template OperandA - The first boolean operand.
 * @template OperandB - The second boolean operand.
 * @template $Settings - The logic capabilities settings.
 *
 * @see {@linkcode $LogicCapabilities} For capability matrix.
 */
export type Xnor<
  OperandA extends boolean,
  OperandB extends boolean,
  $Settings extends $LogicCapabilities = $LogicDefaults,
> = ResolveLogic<XnorResult<OperandA, OperandB>, $Settings>;
