import type { _IsAny } from './_is_any.ts';
import type { _IsSpecial } from './_is_special.ts';

export type _SpecialToBoolean<Type> = _IsAny<Type> extends true ? true
  : _IsSpecial<Type> extends true ? false
  : Type;
