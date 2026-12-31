// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $UseFinal } from '@kz/type-utils/capabilities';

import type { _OperandString } from './_operand_string.ts';

type _MapKeys = `${boolean | 'boolean'}-${boolean | 'boolean'}`;
type _Map = {
  [K in _MapKeys]: boolean | $UseFinal;
};

/**
 * Represents the result of a logical operation based on a pre-defined map of boolean operand combinations.
 *
 * @template Map - The map defining the results for each combination of boolean operands.
 * @template OperandA - The first boolean operand.
 * @template OperandB - The second boolean operand.
 *
 * @internal
 */
export type _ResolveMapResult<
  Map extends _Map,
  OperandA extends boolean,
  OperandB extends boolean,
> = Map[`${_OperandString<OperandA>}-${_OperandString<OperandB>}`];
