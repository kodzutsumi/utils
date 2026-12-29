import type { TaggedSymbolType } from './constants.ts';
import type { _UnionKeyOf } from './_union_key_of.ts';

/**
 * Represents a type that is tagged with a specific symbol and has a union key.
 *
 * @template Type - The type to be checked for tagged-like structure.
 *
 * @internal
 */
export type TaggedLike<Type> =
  & { [TaggedSymbolType]?: keyof Type }
  & Record<_UnionKeyOf<Type>, PropertyKey>;
