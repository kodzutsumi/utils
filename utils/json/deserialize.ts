import type { Any as $Any } from '@kz/type-utils/types';
import type { ExtractTaggedMetadata } from '@kz/type-utils/nominal';

import type { JsonOf, JsonValue } from '@kz/type-utils/json';

type Any = $Any<'#i11n:utilities:all_types'>;

export function deserialize<
  Type extends JsonOf<Any> | string,
>(
  json: Type,
): Type extends JsonOf<Any> ? ExtractTaggedMetadata<Type, 'JSON'>
  : JsonValue {
  return JSON.parse(json) as Type extends JsonOf<Any>
    ? ExtractTaggedMetadata<Type, 'JSON'>
    : JsonValue;
}
