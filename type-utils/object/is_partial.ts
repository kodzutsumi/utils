import type { $AsCondition, $UseCondition } from '@kz/type-utils/capabilities';
import type { Extends } from '@kz/type-utils/types';

export type IsPartial<
  Type,
  $Capabilities extends $UseCondition = $AsCondition,
> = Extends<[Partial<Type>], [Type], $Capabilities>;
