// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { BannedTypes } from '../banned_types.ts';

/**
 * Represents a type that permits the use of a banned type with a specified reason.
 *
 * @template Type - The key of the banned type in `BannedTypes`.
 * @template Reason - The reason for permitting the banned type.
 *
 * @internal
 */
export type PermitBannedType<
  Type extends keyof BannedTypes,
  Reason extends string = never,
> = Reason extends string ? Reason extends '' ? never
  : BannedTypes[Type]
  : never;
