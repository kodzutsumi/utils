// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsFalseFinal } from '@kz/type-utils/capabilities';

import type { _AndMap } from './_and_map.ts';

const IS_TRUE = true;

@TestFixture('_AndMap')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['true-true'], true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['true-false'], false>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['false-true'], false>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['false-false'], false>(IS_TRUE);
  }

  @Should('be $AsFalseFinal')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['boolean-boolean'], $AsFalseFinal>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['boolean-true'], boolean>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['boolean-false'], false>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['true-boolean'], boolean>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_AndMap['false-boolean'], false>(IS_TRUE);
  }
}
