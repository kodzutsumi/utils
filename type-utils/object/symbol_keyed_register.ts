import type { Register } from './register.ts';

export type SymbolKeyedRegister<Type, Keys extends symbol = symbol> = Register<
  Type,
  Keys
>;
