// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Widen } from '@kz/type-utils/types';
import type { TaggedType } from './_internal/mod.ts';

/**
 * Represents a nominally typed value with a specified identity key and optional metadata.
 *
 * //TODO Add an example
 *
 * @template Type - The underlying type of the nominally typed value.
 * @template Identity - The identity key used to distinguish the nominal type.
 * @template Metadata - Optional metadata associated with the nominal type.
 */
export type Tagged<Type, Identity extends PropertyKey, Metadata = unknown> =
  Type extends TaggedType<infer IType, infer IIdentity> ?
      & Widen<Type>
      & (TaggedType<Metadata, Identity> & TaggedType<IType, IIdentity>)
    : Type & TaggedType<Metadata, Identity>;
