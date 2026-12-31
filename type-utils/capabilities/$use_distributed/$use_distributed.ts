// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $UseDistributedKeyString } from './$constants.ts';

/**
 * A capability consumer/provider supporting unification or distribution.
 *
 * When `AsDistributed` is `boolean`, it acts as a consumer supporting unification or distribution in comparison of types and other features of type-level programming.
 *
 * When `AsDistributed` is `true`, it indicates that distribution is enabled. When `AsDistributed` is `false`, it indicates that distribution is disabled
 *
 * @example Unified/distributed types
 * ```ts
 * import { assertTypeIs } from '@kz/testing/types';
 * import type {
 *   $AsDistributed,
 *   $AsUnified,
 *   $UseDistributed,
 * } from '@kz/type-utils/capabilities';
 *
 * const IS_TRUE = true;
 *
 * type $Capabilities = $UseDistributed;
 * type $Defaults = $AsUnified;
 *
 * type Extends<
 *   Type,
 *   TargetType,
 *   $Settings extends $Capabilities = $Defaults,
 * > = $Settings extends $AsDistributed
 *   ? Type extends TargetType ? true : false
 *   : [Type] extends [TargetType] ? true : false;
 *
 * // Strict comparison
 * assertTypeIs<
 *   Extends<string | boolean, string | number>,
 *   false
 * >(IS_TRUE);
 * assertTypeIs<
 *   Extends<string, string | number>,
 *   true
 * >(IS_TRUE);
 *
 * // Loose comparison
 * assertTypeIs<
 *   Extends<string | boolean, string | number, $AsDistributed>,
 *   boolean
 * >(IS_TRUE);
 * assertTypeIs<
 *   Extends<string, string | number, $AsDistributed>,
 *   true
 * >(IS_TRUE);
 * ```
 *
 * @template AsDistributed - A boolean indicating whether distribution is enabled.
 */
export type $UseDistributed<AsDistributed extends boolean = boolean> = {
  /**
   * The capability setting key for the {@linkcode $UseDistributed} capability.
   */
  [$UseDistributedKeyString]: AsDistributed;
};
