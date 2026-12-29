import type { Register } from './register.ts';

export type UnknownRegister<Keys extends PropertyKey = PropertyKey> = Register<
  unknown,
  Keys
>;
