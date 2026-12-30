// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type {
  $AsShallow,
  $ConditionOf,
  $DecrementDepth,
  $IsDeep,
  $UseDepth,
} from '@kz/type-utils/capabilities';

import type { Extends } from './extends.ts';
import type { Primitive } from './primitive.ts';

import type { WidenType } from './_internal/mod.ts';

/**
 * Widens the given type based on the specified settings.
 *
 * Widening converts specific literal types to their broader counterparts. For example, a string literal type `'hello'` would be widened to `string`, and a numeric literal type `42` would be widened to `number`.
 *
 * @example //TODO(@ebntly) Add example
 *
 * @template Type - The type to be widened.
 * @template $Settings - The capability settings.
 * @returns The widened type according to the specified `$Settings`.
 */
export type Widen<Type, $Settings extends $UseDepth = $AsShallow> = Extends<
  Type,
  Primitive,
  $ConditionOf<
    WidenType<Type>,
    Type extends Array<infer ElementType> ? Array<
        $IsDeep<
          $Settings,
          $ConditionOf<
            Widen<ElementType, $DecrementDepth<$Settings>>,
            ElementType
          >
        >
      >
      : Extends<
        Type,
        Record<never, never>,
        $ConditionOf<
          {
            [Key in keyof Type]: $IsDeep<
              $Settings,
              $ConditionOf<
                Widen<Type[Key], $DecrementDepth<$Settings>>,
                Type[Key]
              >
            >;
          },
          Type extends infer Self ? Self : Type
        >
      >
  >
>;
