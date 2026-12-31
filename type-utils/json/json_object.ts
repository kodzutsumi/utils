// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { JsonValue } from './json_value.ts';

/**
 * Represents a JSON object, which is a collection of key-value pairs where the keys are strings and the values are JSON values.
 */
export type JsonObject =
  & { [Key in string]: JsonValue }
  & { [Key in string]?: JsonValue };
