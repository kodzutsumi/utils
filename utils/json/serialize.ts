// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { JsonOf } from '@kz/type-utils/json';

/**
 * Serializes a JavaScript value into its corresponding JSON string.
 *
 * @param value The value to serialize.
 * @returns The serialized JSON string.
 *
 * @example A plain JavaScript object
 * ```ts
 * import { assertEquals } from '@std/assert';
 * import { serialize } from '@kz/utils/json';
 *
 * const obj = { name: 'John', age: 30 };
 * const jsonString = serialize(obj);
 *
 * assertEquals(jsonString, '{"name":"John","age":30}');
 * assertEquals(JSON.parse(jsonString), obj);
 * ```
 */
// deno-doc-ignore private-type-ref
export function serialize<Type extends unknown>(value: Type): JsonOf<Type> {
  return JSON.stringify(value) as JsonOf<Type>;
}
