// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { StructSymbolType } from './_internal/mod.ts';
import type { Tagged } from './tagged.ts';

/**
 * Represents a nominally typed structure with specified fields and an identity key.
 *
 * The identity key is used to uniquely identify the structure type.
 *
 * //TODO Add an example
 *
 * @template Fields - The fields of the structure.
 * @template Identity - The identity key used to uniquely identify the structure type.
 */
// deno-doc-ignore private-type-ref
export type Struct<
  Fields extends Record<PropertyKey, unknown>,
  Identity extends PropertyKey,
> = Tagged<Fields, typeof StructSymbolType | Identity, Fields>;
