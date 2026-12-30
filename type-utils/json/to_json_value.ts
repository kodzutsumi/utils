// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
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

/**
 * Converts a TypeScript type into its corresponding JSON value type.
 *
 * @template Type - The type to be converted.
 * @returns The corresponding JSON value type for the given TypeScript type.
 */
// deno-doc-ignore private-type-ref
export type ToJsonValue<Type> = IsAny<Type, $AsStrict> extends true
  ? Any<'i11n#json_value'>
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
