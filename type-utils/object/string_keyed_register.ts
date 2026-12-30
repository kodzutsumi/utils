// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Register } from './register.ts';

/**
 * Represents a register of the specified `Type` keyed by string `Keys`.
 *
 * @template Type - The type to be registered.
 * @template Keys - The string keys for the register.
 * @returns A register of the specified `Type` keyed by string `Keys`.
 */
export type StringKeyedRegister<Type, Keys extends string = string> = Register<
  Type,
  Keys
>;
