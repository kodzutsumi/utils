// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Register } from './register.ts';

/**
 * Represents a register of the specified `Type` keyed by symbol `Keys`.
 *
 * @template Type - The type to be registered.
 * @template Keys - The symbol keys for the register.
 * @returns A register of the specified `Type` keyed by symbol `Keys`.
 */
export type SymbolKeyedRegister<Type, Keys extends symbol = symbol> = Register<
  Type,
  Keys
>;
