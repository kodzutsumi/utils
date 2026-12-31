// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Any } from '@kz/type-utils/types';
import type { Register } from './register.ts';

/**
 * Represents a register of `any` types keyed by the specified `Keys`.
 *
 * @template Keys - The keys for the register.
 * @returns A register of `any` type keyed by the specified `Keys`.
 */
export type AnyRegister<Keys extends PropertyKey = PropertyKey> = Register<
  Any<'i11n#utility'>,
  Keys
>;
