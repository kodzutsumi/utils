import type { Callable } from '@kz/type-utils/function';
import type { Primitive } from './primitive.ts';

export type Builtin =
  | Primitive
  | Callable
  | Date
  | RegExp
  | Error
  | Generator
  | { readonly [Symbol.toStringTag]: string };
