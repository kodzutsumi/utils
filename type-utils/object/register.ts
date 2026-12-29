export type Register<
  Type extends unknown = unknown,
  Keys extends PropertyKey = PropertyKey,
> = Record<Keys, Type>;
