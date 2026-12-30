// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Maps combinations of boolean operands to their corresponding logical XNOR results.
 *
 * @internal
 */
export type _XnorMap = {
  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   */
  'true-true': true;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `false` | `false` |
   */
  'true-false': false;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `false` | `true` | `false` |
   */
  'false-true': false;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `false` | `false` | `true` |
   */
  'false-false': true;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `false` |
   * | `true` | `false` | `true` |
   * | `false` | `true` | `true` |
   * | `false` | `false` | `false` |
   */
  'boolean-boolean': boolean;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `false` | `true` | `false` |
   */
  'boolean-true': boolean;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `false` | `false` |
   * | `false` | `false` | `true` |
   */
  'boolean-false': boolean;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `false` |
   */
  'true-boolean': boolean;

  /**
   * | `A` | `B` | `A ~^ B` |
   * |-----|-----|----------|
   * | `false` | `true` | `false` |
   * | `false` | `false` | `true` |
   */
  'false-boolean': boolean;
};
