export type Unpack<Type> = Type extends Array<infer ElementType> ? ElementType
  : Type extends Promise<infer PromisedType> ? PromisedType
  : Type extends (...args: unknown[]) => infer ReturnType ? ReturnType
  : Type;
