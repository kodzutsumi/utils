// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $AsCondition, $UseCondition } from '@kz/type-utils/capabilities';
import type { Extends } from '@kz/type-utils/types';

/**
 * Determines if the given type is a partial type, meaning all its properties are optional.
 *
 * @template Type - The type to check.
 * @template $Capabilities - The capability settings.
 * @returns The `$Then` type if the type is partial, otherwise the `$Else` type.
 */
export type IsPartial<
  Type,
  $Capabilities extends $UseCondition = $AsCondition,
> = Extends<[Partial<Type>], [Type], $Capabilities>;
