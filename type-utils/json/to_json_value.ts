import type { TypedArray } from '@kz/type-utils/array';
import type { AnyInfinity } from '@kz/type-utils/numeric';
import type { EmptyRegister, StringKeyedRegister } from '@kz/type-utils/object';
import type { Any, IsAny } from '@kz/type-utils/types';
import type { $AsStrict } from '@kz/type-utils/capabilities';

import type {
  SerializeList,
  SerializeObject,
  Unserializable,
} from './_internal/mod.ts';
import type { JsonSerializable } from './json_serializable.ts';
import type { JsonValue } from './json_value.ts';

type AnyType = Any<'i11n#json_value'>;

export type ToJsonValue<Type> = IsAny<Type, $AsStrict> extends true ? AnyType
  : Type extends AnyInfinity ? null
  : Type extends JsonSerializable<infer U>
    ? (() => U) extends () => JsonValue ? U
    : ToJsonValue<U>
  : Type extends number | string | boolean ? Type
  : Type extends Map<unknown, unknown> | Set<unknown> ? EmptyRegister
  : Type extends TypedArray ? StringKeyedRegister<number>
  : Type extends Unserializable ? never
  : Type extends unknown[] ? SerializeList<Type>
  : Type extends object ? SerializeObject<Type>
  : never;
