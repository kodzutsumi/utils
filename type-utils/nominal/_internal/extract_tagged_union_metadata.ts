// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { _UnionKeyOf } from './_union_key_of.ts';
import type { TaggedSymbolType } from './constants.ts';

/**
 * Extracts the metadata associated with a tagged union type based on the specified identity key.
 *
 * @template Type - The tagged union type to extract metadata from.
 * @template Identity - The identity key used to extract the metadata.
 *
 * @internal
 */
export type ExtractTaggedUnionMetadata<
  Type extends
    & { [TaggedSymbolType]?: keyof Type }
    & Record<_UnionKeyOf<Type>, PropertyKey>,
  Identity extends PropertyKey,
> = Omit<
  Extract<Type, Record<_UnionKeyOf<Type>, Identity>>,
  _UnionKeyOf<Type> | typeof TaggedSymbolType
>;
