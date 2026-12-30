// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import type { $AsTrueFinal } from '@kz/type-utils/capabilities';

/**
 * Maps combinations of boolean operands to their corresponding logical OR results.
 *
 * @internal
 */
export type _OrMap = {
  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   */
  'true-true': true;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `false` | `true` |
   */
  'true-false': true;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `false` | `true` | `true` |
   */
  'false-true': true;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `false` | `false` | `false` |
   */
  'false-false': false;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `true` |
   * | `false` | `true` | `true` |
   * | `false` | `false` | `false` |
   *
   * > `boolean` but mostly `true`
   */
  'boolean-boolean': $AsTrueFinal;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `true` |
   * | `false` | `true` | `true` |
   */
  'boolean-true': true;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `false` | `true` |
   * | `false` | `false` | `false` |
   */
  'boolean-false': boolean;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `true` | `true` | `true` |
   * | `true` | `false` | `true` |
   */
  'true-boolean': true;

  /**
   * | `A` | `B` | `A || B` |
   * |-----|-----|----------|
   * | `false` | `true` | `true` |
   * | `false` | `false` | `false` |
   *
   * > `boolean` but mostly `true`
   */
  'false-boolean': boolean;
};
