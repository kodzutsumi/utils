import type { $ConditionOf } from '@kz/type-utils/capabilities';

import type { IsNil } from './is_nil.ts';
import type { IsNever } from './is_never.ts';

export type ToNull<Type> = IsNil<
  Type,
  $ConditionOf<null, IsNever<Type, $ConditionOf<null, Type>>>
>;
