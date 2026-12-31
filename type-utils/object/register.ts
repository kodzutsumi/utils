// Copyright 2020-2026 integereleven. All rights reserved. MIT license.

/**
 * Represents a register of the specified `Type` keyed by the specified `Keys`.
 *
 * @template Type - The type to be registered.
 * @template Keys - The keys for the register.
 * @returns A register of the specified `Type` keyed by the specified `Keys`.
 */
export type Register<
  Type extends unknown = unknown,
  Keys extends PropertyKey = PropertyKey,
> = Record<Keys, Type>;
