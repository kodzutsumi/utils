// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Register } from './register.ts';

/**
 * Represents a register of the specified `Type` keyed by numeric `Keys`.
 *
 * @template Type - The type to be registered.
 * @template Keys - The numeric keys for the register.
 * @returns A register of the specified `Type` keyed by numeric `Keys`.
 */
export type NumberKeyedRegister<Type, Keys extends number = number> = Register<
  Type,
  Keys
>;
