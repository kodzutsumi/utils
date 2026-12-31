// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { BannedTypes } from './banned_types.ts';
import type { PermitBannedType } from './_internal/mod.ts';

/**
 * Represents a type that permits the use of a banned type with a specified reason.
 *
 * @example Permitting `any`
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   Permit,
 * } from '@kz/type-utils/lint';
 *
 * const IS_TRUE = true;
 *
 * type PermittedFunction = Permit<'any', 'Allow any type for testing purposes'>;
 *
 * // deno-lint-ignore no-explicit-any
 * assertTypeIs<PermittedFunction, any>(IS_TRUE);
 * ```
 *
 * @template Type - The key of the banned type in `BannedTypes`.
 * @template Reason - The reason for permitting the banned type.
 *
 * @see {@linkcode BannedTypes}
 */
export type Permit<
  Type extends keyof BannedTypes,
  Reason extends string,
> = PermitBannedType<Type, Reason>;
