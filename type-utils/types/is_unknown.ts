import type {
  $AsForward,
  $AsLoose,
  $AsSafe,
  $AsUnified,
  $UseDistributed,
  $UseReversed,
  $UseStrict,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';
import type { IsType } from './is_type.ts';

export type IsUnknown<
  Type,
  Settings extends $UseReversed | $UseUnsafe | $UseDistributed | $UseStrict =
    & $AsForward
    & $AsSafe
    & $AsUnified
    & $AsLoose,
> = IsType<Type, unknown, Settings>;
