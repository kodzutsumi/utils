// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { JsonValue } from './json_value.ts';

/**
 * Represents a type that can be serialized to a JSON value.
 *
 * @template Type - The JSON value type that the implementing class can be serialized to.
 */
export interface JsonSerializable<Type extends JsonValue = JsonValue> {
  /**
   * Serializes the implementing class to a JSON value.
   *
   * @param key The key associated with the value being serialized, if applicable.
   * @returns The JSON value representing the serialized form of the implementing class.
   */
  toJSON(key?: string): Type;
}
