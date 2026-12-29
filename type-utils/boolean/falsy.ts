import type { Nil } from '@kz/type-utils/types';

/**
 * Represents all values that are considered falsy in JavaScript.
 */
export type Falsy = Nil | false | 0 | -0 | 0n | '';
