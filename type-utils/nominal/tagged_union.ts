// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  Merge,
  TaggedSymbolKeyType,
  TaggedSymbolType,
} from './_internal/mod.ts';

/**
 * Represents a tagged union type with a specified identity key.
 *
 * //TODO Add an example
 *
 * @template Type - The type representing the tagged union.
 * @template Identity - The identity key used to distinguish the variants of the tagged union.
 */
// deno-doc-ignore private-type-ref
export type TaggedUnion<
  Type extends Record<PropertyKey, unknown>,
  Identity extends PropertyKey = typeof TaggedSymbolKeyType,
> =
  & {
    [Key in keyof Type]: Merge<Record<Identity, Key> & Type[Key]>;
  }[keyof Type]
  & { [TaggedSymbolType]: Identity };
