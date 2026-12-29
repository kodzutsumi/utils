import type {
  $UseDistributed,
  $UseReversed,
  $UseStrict,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

export type $IsTypeCapabilities =
  | $UseReversed
  | $UseUnsafe
  | $UseDistributed
  | $UseStrict;
