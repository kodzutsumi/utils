import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';

import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';
import type { IsType } from './is_type.ts';

export type IsNever<
  Type,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = IsType<Type, never, Settings>;
