// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { JsonValue } from './json_value.ts';

/**
 * Represents a JSON array, which is an ordered collection of JSON values.
 */
export interface JsonArray extends Array<JsonValue> {}
