import type {
  $AsForward,
  $AsLoose,
  $AsSafe,
  $AsUnified,
} from '@kz/type-utils/capabilities';

export type $IsTypeDefaults = $AsForward & $AsSafe & $AsUnified & $AsLoose;
