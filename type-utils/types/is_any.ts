import type { $LogicCapabilities, $LogicDefaults } from '@kz/type-utils/logic';

import type { $IsTypeCapabilities } from './$is_type_capabilities.ts';
import type { $IsTypeDefaults } from './$is_type_defaults.ts';
import type { IsType } from './is_type.ts';
import type { Any } from './any.ts';

type AnyType = Any<'i11n#utility'>;

export type IsAny<
  Type,
  Settings extends $IsTypeCapabilities | $LogicCapabilities =
    & $IsTypeDefaults
    & $LogicDefaults,
> = IsType<Type, AnyType, Settings>;
