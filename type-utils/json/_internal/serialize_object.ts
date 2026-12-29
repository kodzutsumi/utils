import type { ToNull } from '@kz/type-utils/types';

import type { ToJsonValue } from '../to_json_value.ts';
import type { _GetSerializableKeys } from './_get_serializable_keys.ts';
import type { Unserializable } from './unserializable.ts';

export type SerializeObject<Type extends object> = {
  [Key in keyof Pick<Type, _GetSerializableKeys<Type>>]: Type[Key] extends
    Unserializable ? null
    : ToJsonValue<ToNull<Type[Key]>>;
};
