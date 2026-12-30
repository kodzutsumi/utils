// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { ToBoolean } from '@kz/type-utils/boolean';

/**
 * Converts a type to its corresponding bit value (0 or 1) based on its boolean representation.
 *
 * @template Type - The type to be converted.
 * @returns 1 if the type is truthy, otherwise 0.
 */
export type ToBitValue<Type> = ToBoolean<Type> extends true ? 1 : 0;
