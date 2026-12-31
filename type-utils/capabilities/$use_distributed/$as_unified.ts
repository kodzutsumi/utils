// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $UseDistributed } from './$use_distributed.ts';

/**
 * Represents a type that explicitly uses the unified setting for the {@linkcode $UseDistributed} capability.
 *
 * @see {@linkcode $UseDistributed} for the capability that this type represents.
 * @see {@linkcode $AsDistributed} for the type that explicitly uses the distributed setting for the {@linkcode $UseDistributed} capability.
 */
export type $AsUnified = $UseDistributed<false>;
