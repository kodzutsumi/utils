// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Branded } from './_internal/mod.ts';

/**
 * Represents a nominal type by branding the given type with a unique identity. This allows for creating distinct types that are not interchangeable with other types, even if they have the same structure.
 *
 * @template Type - The type to be branded.
 * @template Identity - The unique identity used for branding the type.
 */
// deno-doc-ignore private-type-ref
export type Brand<Type, Identity extends PropertyKey> =
  & Type
  & Branded<Identity>;
