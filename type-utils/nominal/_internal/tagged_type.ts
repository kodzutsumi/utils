// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { TaggedSymbolType } from './constants.ts';
import type { _Nominal } from './_nominal.ts';

/**
 * Represents a tagged type, which is a nominal type distinguished by the tagged symbol and associated with a specific identity key.
 *
 * @template Type - The underlying type to be tagged.
 * @template Identity - The identity key used to tag the type.
 *
 * @internal
 */
export type TaggedType<Type, Identity extends PropertyKey> = _Nominal<
  { [Key in Identity]: Type },
  typeof TaggedSymbolType,
  true
>;
