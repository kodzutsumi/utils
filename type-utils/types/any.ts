// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Permit } from '@kz/type-utils/lint';

/**
 * Represents a type that allows the `any` type with a specified reason.
 *
 * @template Reason - The reason for allowing the `any` type.
 * @returns The `any` type.
 */
export type Any<Reason extends string> = Permit<'any', Reason>;
