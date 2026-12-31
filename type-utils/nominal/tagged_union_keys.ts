// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $ConditionOf } from '@kz/type-utils/capabilities';
import type { Extends } from '@kz/type-utils/types';

import type { TaggedLike, TaggedSymbolKeyType } from './_internal/mod.ts';

/**
 * Extracts the keys of a tagged union type based on the specified identity key.
 *
 * //TODO Add an example
 *
 * @template Type - The tagged union type.
 * @template Identity - The identity key used to extract the keys from the tagged union type.
 */
// deno-doc-ignore private-type-ref
export type TaggedUnionKeys<
  Type extends TaggedLike<Type>,
  Identity extends PropertyKey = typeof TaggedSymbolKeyType,
> = {
  [Key in Identity]: Extends<Key, Identity, $ConditionOf<Type[Key], never>>;
}[Identity];
