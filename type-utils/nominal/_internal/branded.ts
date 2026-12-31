// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { BrandedSymbolType } from './constants.ts';
import type { _Nominal } from './_nominal.ts';

/**
 * Represents a nominally typed value with a specified brand.
 *
 * @template Type - The underlying type of the nominally typed value.
 *
 * @internal
 */
export type Branded<Type> = _Nominal<Type, typeof BrandedSymbolType, true>;
