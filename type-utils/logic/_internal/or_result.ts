// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { _OrMap } from './_or_map.ts';
import type { _ResolveMapResult } from './_resolve_map_result.ts';

/**
 * Represents the result of a logical OR operation between two boolean operands.
 *
 * @template OperandA - The first boolean operand.
 * @template OperandB - The second boolean operand.
 *
 * @internal
 */
export type OrResult<
  OperandA extends boolean,
  OperandB extends boolean,
> = _ResolveMapResult<_OrMap, OperandA, OperandB>;
