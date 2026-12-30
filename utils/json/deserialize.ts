// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Any } from '@kz/type-utils/types';
import type { ExtractTaggedMetadata } from '@kz/type-utils/nominal';

import type { JsonOf, JsonValue } from '@kz/type-utils/json';

/**
 * Deserializes a JSON string into its corresponding JavaScript value.
 *
 * @param json The JSON string to deserialize.
 * @returns The deserialized value, with type inferred from the input JSON string.
 *
 * @example A plain JSON string
 * ```ts
 * import { assertEquals } from '@std/assert';
 * import { deserialize } from '@kz/utils/json';
 *
 * const jsonString = '{"name": "John", "age": 30}';
 * const result = deserialize(jsonString);
 *
 * assertEquals(result, { name: 'John', age: 30 });
 * ```
 *
 * @example A `JsonOf` type
 * ```ts
 * import { assertEquals } from '@std/assert';
 * import { assertTypeIs, assertTypeHas } from '@kz/testing/types';
 * import { deserialize, serialize } from '@kz/utils/json';
 *
 * type Person = { name: string; age: number };
 *
 * const jsonString = serialize<Person>({name: 'John', age: 30});
 *
 * assertTypeHas<typeof jsonString, string>(true);
 *
 * const result = deserialize(jsonString);
 *
 * assertEquals(result, { name: 'John', age: 30 });
 * assertTypeIs<typeof result, Person>(true);
 * ```
 */
// deno-doc-ignore private-type-ref
export function deserialize<
  Type extends JsonOf<Any<'#i11n:utilities:all_types'>> | string,
>(
  json: Type,
): Type extends JsonOf<Any<'#i11n:utilities:all_types'>>
  ? ExtractTaggedMetadata<Type, 'JSON'>
  : JsonValue {
  return JSON.parse(json) as Type extends
    JsonOf<Any<'#i11n:utilities:all_types'>>
    ? ExtractTaggedMetadata<Type, 'JSON'>
    : JsonValue;
}
