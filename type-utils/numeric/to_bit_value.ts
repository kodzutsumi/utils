import type { ToBoolean } from '@kz/type-utils/boolean';

export type ToBitValue<Type> = ToBoolean<Type> extends true ? 1 : 0;
