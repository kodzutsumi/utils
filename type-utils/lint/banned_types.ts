// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
// deno-lint-ignore-file no-explicit-any ban-types

/**
 * Represents primitive wrapper objects, non-explicit function types, and misunderstood object types that are discouraged in TypeScript projects.
 */
export type BannedTypes = {
  /**
   * > [!CAUTION] Use of the `any` type disables the type check system around that variable, defeating the purpose of Typescript which is to provide type safe code. Additionally, the use of `any` hinders code readability, since it is not immediately clear what type of value is being referenced. It is better to be explicit about all types. For a more type-safe alternative to `any`, use `unknown` if you are unable to choose a more specific type.
   *
   * @see https://docs.deno.com/lint/rules/no-explicit-any/
   */
  any: any;

  /**
   * > [!WARNING] With `Function`, it is better to explicitly define the entire function signature rather than use the non-specific `Function` type which won't give you type safety with the function.
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  Function: Function;

  /**
   * > [!WARNING] There are very few situations where primitive wrapper objects are desired and far more often a mistake was made with the case of the primitive type. You also cannot assign a primitive wrapper object to a primitive leading to type issues down the line.
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  Boolean: Boolean;

  /**
   * > [!WARNING] There are very few situations where primitive wrapper objects are desired and far more often a mistake was made with the case of the primitive type. You also cannot assign a primitive wrapper object to a primitive leading to type issues down the line.
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  Number: Number;

  /**
   * > [!WARNING] There are very few situations where primitive wrapper objects are desired and far more often a mistake was made with the case of the primitive type. You also cannot assign a primitive wrapper object to a primitive leading to type issues down the line.
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  String: String;

  /**
   * > [!WARNING] There are very few situations where primitive wrapper objects are desired and far more often a mistake was made with the case of the primitive type. You also cannot assign a primitive wrapper object to a primitive leading to type issues down the line.
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  Symbol: Symbol;

  /**
   * > [!WARNING] `Object` means "any non-nullish value" rather than "any object type". `object` is a good choice for a meaning of "any object type".
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  Object: Object;

  /**
   * > [!WARNING] `Object` means "any non-nullish value" rather than "any object type". `object` is a good choice for a meaning of "any object type".
   *
   * @see https://docs.deno.com/lint/rules/ban-types/
   * @see https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html#general-types
   */
  '{}': {};
};
