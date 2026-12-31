// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Tagged } from '@kz/type-utils/nominal';
import type { ToJsonValue } from './to_json_value.ts';

/**
 * Represents the JSON type corresponding to a given TypeScript type.
 *
 * @template Type - The TypeScript type to be converted to its JSON representation.
 * @returns The JSON type corresponding to the given TypeScript type.
 */
export type JsonOf<Type> = Tagged<string, 'JSON', ToJsonValue<Type>>;
