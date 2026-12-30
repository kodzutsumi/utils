// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TaggedSymbolType } from './constants.ts';

/**
 * Extracts the key of a tagged union type based on the tagged symbol.
 *
 * @template Type - The tagged union type.
 *
 * @internal
 */
export type _UnionKeyOf<Type> = Type extends {
  [TaggedSymbolType]?: infer Value extends keyof Type;
} ? Value
  : never;
