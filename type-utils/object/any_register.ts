import type { Any } from '@kz/type-utils/types';
import type { Register } from './register.ts';

type AnyType = Any<'i11n#utility'>;

export type AnyRegister<Keys extends PropertyKey = PropertyKey> = Register<
  AnyType,
  Keys
>;
