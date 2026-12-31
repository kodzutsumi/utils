// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $AsFalseFinal } from '@kz/type-utils/capabilities';

/**
 * Maps combinations of boolean operands to their corresponding logical AND results.
 *
 * @internal
 */
export type _AndMap = {
  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   */
  'true-true': true;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `false` | `false` |
   */
  'true-false': false;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `false` | `true` | `false` |
   */
  'false-true': false;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `false` | `false` | `false` |
   */
  'false-false': false;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `false` |
   * | `false` | `true` | `false` |
   * | `false` | `false` | `false` |
   *
   * > `boolean` but mostly `false`
   */
  'boolean-boolean': $AsFalseFinal;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `false` |
   */
  'boolean-true': boolean;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `false` | `false` |
   * | `false` | `false` | `false` |
   */
  'boolean-false': false;

  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `false` |
   */
  'true-boolean': boolean;
  /**
   * | `A` | `B` | `A && B` |
   * |-----|-----|----------|
   * | `false` | `true` | `false` |
   * | `false` | `false` | `false` |
   */
  'false-boolean': false;
};
