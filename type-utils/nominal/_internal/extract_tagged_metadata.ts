// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $ConditionOf } from '@kz/type-utils/capabilities';
import type { TaggedSymbolType } from './constants.ts';
import type { TaggedType } from './tagged_type.ts';
import type { Extends } from '@kz/type-utils/types';

/**
 * Extracts the metadata associated with a tagged type based on the specified identity key.
 *
 * @template Type - The tagged type to extract metadata from.
 * @template Identity - The identity key used to extract the metadata.
 *
 * @internal
 */
export type ExtractTaggedMetadata<
  Type extends TaggedType<unknown, Identity>,
  Identity extends PropertyKey,
> = {
  [Key in keyof Type[typeof TaggedSymbolType]]: Extends<
    Key,
    Identity,
    $ConditionOf<Type[typeof TaggedSymbolType][Key], never>
  >;
}[keyof Type[typeof TaggedSymbolType]];
