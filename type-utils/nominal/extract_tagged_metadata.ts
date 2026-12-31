// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  ExtractTaggedMetadata as ExtractTaggedMetadata_,
  ExtractTaggedUnionMetadata,
  TaggedLike,
  TaggedType,
} from './_internal/mod.ts';

/**
 * Extracts the metadata associated with a tagged type or tagged union type based on the specified identity key.
 *
 * //TODO Add an example
 *
 * @template Type - The tagged type or tagged union type.
 * @template Identity - The identity key used to extract the metadata.
 */
export type ExtractTaggedMetadata<
  Type extends
    | TaggedType<unknown, Identity>
    | TaggedLike<Type>,
  Identity extends PropertyKey,
> = Type extends TaggedType<unknown, PropertyKey>
  ? ExtractTaggedMetadata_<Type, Identity>
  : Type extends TaggedLike<Type> ? ExtractTaggedUnionMetadata<Type, Identity>
  : never;
