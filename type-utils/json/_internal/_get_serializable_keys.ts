import type { Unserializable } from './unserializable.ts';

export type _GetSerializableKeys<Type extends object> = {
  [Key in keyof Type]: Type[Key] extends Unserializable ? never : Key;
}[keyof Type];
