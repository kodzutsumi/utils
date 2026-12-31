// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Any } from '@kz/type-utils/types';

type AnyType = Any<'i11n#utility'>;

/**
 * Represents types that cannot be serialized to JSON, including functions, undefined, and symbols.
 */
export type Unserializable =
  | ((...a: unknown[]) => AnyType)
  | undefined
  | symbol;
