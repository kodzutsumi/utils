// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Callable } from '@kz/type-utils/function';
import type { Primitive } from './primitive.ts';

/**
 * Represents the built-in types in TypeScript.
 */
export type Builtin =
  | Primitive
  | Callable
  | Date
  | RegExp
  | Error
  | Generator
  | { readonly [Symbol.toStringTag]: string };
