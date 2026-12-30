// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsForward,
  $AsLoose,
  $AsUnified,
  $UseDistributed,
  $UseReversed,
  $UseStrict,
} from '@kz/type-utils/capabilities';

import type { _CheckOrdinary } from './_check_ordinary.ts';
import type { _CheckSpecial } from './_check_special.ts';
import type { _IsSpecial } from './_is_special.ts';

/**
 * Handles the core logic of the type check, including special handling for `any`, `never`, `void`, and `unknown` types, as well as applying the specified capabilities for strictness and distribution.
 *
 * The logic is as follows:
 * - If `TargetType` is `any`, the result depends on whether `Type` is also `any` and the presence of the `AsLoose` capability.
 * - If `TargetType` is a special type, it checks if `Type` is also a special type and applies a standard check if they are not the same.
 * - For regular types, it applies either a strict or loose check based on the capabilities specified in `Settings`.
 *
 * @template Type - The type being checked.
 * @template TargetType - The type to check against.
 * @template Settings - A combination of capabilities that determine the behavior of the check (default is `DefaultSettings`).
 * @returns `true` if the check passes based on the specified settings, otherwise `false`.
 * @internal
 */
export type _HandleTypeCheck<
  Type,
  TargetType,
  Settings extends $UseReversed | $UseDistributed | $UseStrict =
    & $AsForward
    & $AsUnified
    & $AsLoose,
> = _IsSpecial<TargetType> extends true
  ? _CheckSpecial<Type, TargetType, Settings>
  : _CheckOrdinary<Type, TargetType, Settings>;
