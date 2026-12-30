// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $ConditionOf } from '@kz/type-utils/capabilities';

import type { ResolveExtends } from './resolve_extends.ts';

/**
 * Performs a shallow widening of the given type.
 *
 * @template Type - The type to be widened.
 *
 * @internal
 */
export type WidenType<Type> = ResolveExtends<
  Type,
  string,
  $ConditionOf<
    string,
    ResolveExtends<
      Type,
      bigint,
      $ConditionOf<
        bigint,
        ResolveExtends<
          Type,
          number,
          $ConditionOf<
            number,
            ResolveExtends<
              Type,
              symbol,
              $ConditionOf<
                symbol,
                ResolveExtends<
                  Type,
                  boolean,
                  $ConditionOf<
                    boolean,
                    Type extends Array<infer ElementType> ? Array<ElementType>
                      : ResolveExtends<
                        Type,
                        Record<never, never>,
                        $ConditionOf<
                          { [Key in keyof Type]: Type[Key] },
                          ResolveExtends<
                            Type,
                            null,
                            $ConditionOf<
                              null,
                              ResolveExtends<
                                Type,
                                undefined,
                                $ConditionOf<undefined, Type>
                              >
                            >
                          >
                        >
                      >
                  >
                >
              >
            >
          >
        >
      >
    >
  >
>;
