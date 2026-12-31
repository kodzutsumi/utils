// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Converts a boolean type operand into its corresponding string representation.
 *
 * @template Operand - The boolean type operand to convert.
 *
 * @internal
 */
export type _OperandString<Operand extends boolean> = boolean extends Operand
  ? 'boolean'
  : Operand extends true ? 'true'
  : Operand extends false ? 'false'
  : 'boolean';
