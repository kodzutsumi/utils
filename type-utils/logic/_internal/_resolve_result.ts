// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Represents the result of a conditional type resolution based on a boolean operand.
 *
 * @template Operand - The boolean operand.
 * @template ThenType - The type to resolve to if `Operand` is `true`.
 * @template ElseType - The type to resolve to if `Operand` is `false`.
 *
 * @internal
 */
export type _ResolveResult<
  Operand extends boolean,
  ThenType,
  ElseType,
> = Operand extends true ? ThenType
  : Operand extends false ? ElseType
  : ThenType | ElseType;
