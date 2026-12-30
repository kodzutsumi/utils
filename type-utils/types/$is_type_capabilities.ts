// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $UseDistributed,
  $UseReversed,
  $UseStrict,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

/**
 * Represents the capabilities used for type checking types.
 */
export type $IsTypeCapabilities =
  | $UseReversed
  | $UseUnsafe
  | $UseDistributed
  | $UseStrict;
