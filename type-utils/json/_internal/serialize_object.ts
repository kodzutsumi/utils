// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { ToNull } from '@kz/type-utils/types';

import type { ToJsonValue } from '../to_json_value.ts';
import type { _GetSerializableKeys } from './_get_serializable_keys.ts';
import type { Unserializable } from './unserializable.ts';

/**
 * Serializes an object type to its corresponding JSON representation, converting each serializable property to a JSON value.
 *
 * @template Type - The object type to be serialized.
 * @returns An object where each key corresponds to a serializable property of the input type and each value is the JSON representation of that property.
 */
export type SerializeObject<Type extends object> = {
  [Key in keyof Pick<Type, _GetSerializableKeys<Type>>]: Type[Key] extends
    Unserializable ? null
    : ToJsonValue<ToNull<Type[Key]>>;
};
