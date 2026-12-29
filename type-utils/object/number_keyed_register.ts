import type { Register } from './register.ts';

export type NumberKeyedRegister<Type, Keys extends number = number> = Register<
  Type,
  Keys
>;
