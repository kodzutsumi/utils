// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { FlavoredSymbolType } from './constants.ts';
import type { _Nominal } from '../_internal/_nominal.ts';

/**
 * Represents a flavored type, which is a nominal type distinguished by the flavored symbol.
 *
 * @template Type - The underlying type to be flavored.
 *
 * @internal
 */
export type Flavored<Type> = _Nominal<Type, typeof FlavoredSymbolType>;
