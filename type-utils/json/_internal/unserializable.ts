import type { Any } from '@kz/type-utils/types';

type AnyType = Any<'i11n#utility'>;

export type Unserializable =
  | ((...a: unknown[]) => AnyType)
  | undefined
  | symbol;
