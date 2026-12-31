// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { IsUnknown, ToNull } from '@kz/type-utils/types';

import type { ToJsonValue } from '../to_json_value.ts';
import type { Unserializable } from './unserializable.ts';

/**
 * Serializes a list of TypeScript values to their corresponding JSON representations.
 *
 * @template Type - The tuple or array type to be serialized.
 * @returns A tuple or array where each element is the JSON representation of the corresponding element in the input list.
 */
export type SerializeList<Type extends unknown[]> = Type extends readonly []
  ? []
  : Type extends readonly [infer Element, ...infer Rest]
    ? [ToNull<Element>, ...SerializeList<Rest>]
  : IsUnknown<Type[number]> extends true ? []
  : Array<
    Type[number] extends Unserializable ? null
      : ToJsonValue<ToNull<Type[number]>>
  >;
