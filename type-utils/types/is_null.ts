import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';
import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';

import type { IsType } from './is_type.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';

export type IsNull<
  Type,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = IsType<Type, null, Settings>;
