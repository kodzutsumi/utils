// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Register } from './register.ts';

/**
 * Represents a register of `unknown` type keyed by the specified `Keys`.
 *
 * @template Keys - The keys for the register.
 * @returns A register of `unknown` type keyed by the specified `Keys`.
 */
export type UnknownRegister<Keys extends PropertyKey = PropertyKey> = Register<
  unknown,
  Keys
>;
