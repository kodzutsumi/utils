// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { ToBoolean } from '@kz/type-utils/boolean';
import type { $AsInverted } from '@kz/type-utils/capabilities';

/**
 * Represents the result of a logical NOT operation on a boolean operand.
 *
 * @template Operand - The boolean operand.
 *
 * @internal
 */
export type NotResult<
  Operand extends boolean,
> = ToBoolean<Operand, $AsInverted>;
