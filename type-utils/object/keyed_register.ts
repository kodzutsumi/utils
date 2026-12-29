import type { Register } from './register.ts';

export type KeyedRegister<Type, Keys extends PropertyKey = PropertyKey> =
  Register<Type, Keys>;
