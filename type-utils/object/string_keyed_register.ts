import type { Register } from './register.ts';

export type StringKeyedRegister<Type, Keys extends string = string> = Register<
  Type,
  Keys
>;
