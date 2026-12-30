// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { _XnorMap } from './_xnor_map.ts';
import type { _ResolveMapResult } from './_resolve_map_result.ts';

/**
 * Represents the result of a logical XNOR operation between two boolean operands.
 *
 * @template OperandA - The first boolean operand.
 * @template OperandB - The second boolean operand.
 *
 * @internal
 */
export type XnorResult<
  OperandA extends boolean,
  OperandB extends boolean,
> = _ResolveMapResult<_XnorMap, OperandA, OperandB>;
