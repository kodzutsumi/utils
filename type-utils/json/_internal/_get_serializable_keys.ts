// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Unserializable } from './unserializable.ts';

/**
 * Extracts the keys of an object type that are serializable to JSON.
 *
 * @template Type - The object type to extract serializable keys from.
 * @returns A union of the keys of the object type that are serializable.
 */
export type _GetSerializableKeys<Type extends object> = {
  [Key in keyof Type]: Type[Key] extends Unserializable ? never : Key;
}[keyof Type];
