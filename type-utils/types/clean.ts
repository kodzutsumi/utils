// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsShallow,
  $ConditionOf,
  $DecrementDepth,
  $IsDeep,
  $UseDepth,
} from '@kz/type-utils/capabilities';
import type { Permit } from '@kz/type-utils/lint';

import type { Extends } from './extends.ts';

/**
 * Cleans a complex type to improve type readability.
 *
 * Does not affect the type functionality, only its readability.
 *
 * > [!NOTE] No example is given as the effect of this type is type readability in IDEs.
 *
 * ## Capabilities
 * | Capability | Required? | Description |
 * |-----------|-----------|-------------|
 * | `$UseDepth` | No | Determines the depth to which the type should be cleaned. |
 *
 * ### Defaults
 * | Capability | Default | Inferred? |
 * |-----------|---------|-----------|
 * | `$UseDepth` | `$AsShallow` | Yes |
 *
 * > [!NOTE]
 * > ___Inferred?___ indicates the setting default is inferred if not present in the capability settings.
 *
 * ### Behavior matrix
 * | Name | `$UseDepth` |
 * |------|-----------|
 * | __Default/inferred/shallow__ | _inferred_ |
 * | __Deep__ | `$AsDeep` |
 * | __Specified__ | `$LevelOf<Level>` |
 *
 * #### Default/inferred/shallow
 * Will clean only the root level properties of an object, or the first dimension of an array.
 *
 * #### Deep
 * Will clean all nested properties of an object, or all dimensions of an array, to the maximum depth of 10.
 *
 * #### Specified
 * Will clean the type to the depth of `Level` specified by `LevelOf<Level>`.
 *
 * @template Type - The type to be cleaned.
 * @template $Settings - The capability settings.
 * @returns The cleaned type according to the specified `$Settings`.
 *
 * @see {@linkcode $UseDepth}
 */
export type Clean<Type, $Settings extends $UseDepth = $AsShallow> = Extends<
  Type,
  object,
  $ConditionOf<
    {
      [Key in keyof Type]: $IsDeep<
        $Settings,
        $ConditionOf<Clean<Type[Key], $DecrementDepth<$Settings>>, Type[Key]>
      >;
    },
    Type extends Array<infer ElementType> ? Array<
        $IsDeep<
          $Settings,
          $ConditionOf<
            Clean<ElementType, $DecrementDepth<$Settings>>,
            ElementType
          >
        >
      >
      : Type & Permit<'{}', '@kz.i11n#non-nil'>
  >
>;
