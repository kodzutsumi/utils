// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Register } from './register.ts';

/**
 * Represents an empty register with no keys and no associated types.
 */
export type EmptyRegister = Register<never, never>;
