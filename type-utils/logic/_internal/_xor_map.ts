// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
/**
 * Maps combinations of boolean operands to their corresponding logical XOR results.
 *
 * @internal
 */
export type _XorMap = {
  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `false` |
   */
  'true-true': false;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `false` | `true` |
   */
  'true-false': true;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `false` | `true` | `true` |
   */
  'false-true': true;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `false` | `false` | `false` |
   */
  'false-false': false;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `false` |
   * | `true` | `false` | `true` |
   * | `false` | `true` | `true` |
   * | `false` | `false` | `false` |
   */
  'boolean-boolean': boolean;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `false` |
   * | `false` | `true` | `true` |
   */
  'boolean-true': boolean;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `false` | `true` |
   * | `false` | `false` | `false` |
   */
  'boolean-false': boolean;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `true` | `true` | `false` |
   * | `true` | `false` | `true` |
   */
  'true-boolean': boolean;

  /**
   * | `A` | `B` | `A ^ B` |
   * |-----|-----|----------|
   * | `false` | `true` | `true` |
   * | `false` | `false` | `false` |
   */
  'false-boolean': boolean;
};
