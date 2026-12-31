// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $LogicCapabilities } from './$logic_capabilities.ts';
import type { $LogicDefaults } from './$logic_defaults.ts';

import type { ResolveLogic } from './_internal/mod.ts';

/**
 * Computes the result of a logical operation based on the provided operand and settings.
 *
 * @example Building a type on the `If` type
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type { $LogicCapabilities, $LogicDefaults, If } from '@kz/type-utils/logic';
 * import type { $Then } from '@kz/type-utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type IsPropertyKey<
 *   Type,
 *   $Settings extends $LogicCapabilities = $LogicDefaults,
 * > = If<
 *   Type extends PropertyKey ? true : false,
 *   $Settings
 * >;
 *
 * assertTypeIs<IsPropertyKey<string, $Then<string>>, string>(IS_TRUE);
 *
 * assertTypeIs<IsPropertyKey<Error, $Then<string>>, false>(IS_TRUE);
 * ```
 *
 * @template Operand - The boolean operand.
 * @template $Settings - The logic capabilities settings.
 *
 * @see {@linkcode $LogicCapabilities} For capability matrix.
 */
export type If<
  Operand extends boolean,
  $Settings extends $LogicCapabilities = $LogicDefaults,
> = ResolveLogic<Operand, $Settings>;
