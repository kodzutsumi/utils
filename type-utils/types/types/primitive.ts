import type { Nil } from './nil.ts';
import type { Scalar } from './scalar.ts';

/**
 * Represents all primitive types in TypeScript, including scalar types and `null`/`undefined`.
 *
 * @example //TODO(@ebntly) Add example
 */
export type Primitive = Scalar | Nil;
