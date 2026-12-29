import type { Tagged } from '@kz/type-utils/nominal';
import type { ToJsonValue } from './to_json_value.ts';

export type JsonOf<Type> = Tagged<string, 'JSON', ToJsonValue<Type>>;
