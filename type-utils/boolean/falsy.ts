// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { Nil } from '@kz/type-utils/types';

/**
 * Represents all values that are considered falsy in JavaScript.
 */
export type Falsy = Nil | false | 0 | -0 | 0n | '';
