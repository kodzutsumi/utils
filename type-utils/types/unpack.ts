// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Unpacks the element type from an array, the promised type from a promise, or the return type from a function. If none of these, retains the original type.
 *
 * @template Type - The type to unpack.
 * @returns The unpacked type according to the specified rules.
 */
export type Unpack<Type> = Type extends Array<infer ElementType> ? ElementType
  : Type extends Promise<infer PromisedType> ? PromisedType
  : Type extends (...args: unknown[]) => infer ReturnType ? ReturnType
  : Type;
