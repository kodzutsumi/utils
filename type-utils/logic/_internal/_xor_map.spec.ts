// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { _XorMap } from './_xor_map.ts';

const IS_TRUE = true;

@TestFixture('_XorMap')
class _ {
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['true-true'], false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['true-false'], true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['false-true'], true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['false-false'], false>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['boolean-boolean'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['boolean-true'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['boolean-false'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['true-boolean'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XorMap['false-boolean'], boolean>(IS_TRUE);
  }
}
