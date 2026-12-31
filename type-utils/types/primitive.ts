// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Nil } from './nil.ts';
import type { Scalar } from './scalar.ts';

/**
 * Represents all primitive types in TypeScript, including scalar types and `null`/`undefined`.
 */
export type Primitive = Scalar | Nil;
