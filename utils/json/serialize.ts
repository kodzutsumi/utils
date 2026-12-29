import type { JsonOf } from '@kz/type-utils/json';

export function serialize<Type extends unknown>(value: Type): JsonOf<Type> {
  return JSON.stringify(value) as JsonOf<Type>;
}
