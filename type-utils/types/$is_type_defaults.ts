// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsForward,
  $AsLoose,
  $AsSafe,
  $AsUnified,
} from '@kz/type-utils/capabilities';

/**
 * Represents the default capabilities used for type checking types.
 */
export type $IsTypeDefaults = $AsForward & $AsSafe & $AsUnified & $AsLoose;
