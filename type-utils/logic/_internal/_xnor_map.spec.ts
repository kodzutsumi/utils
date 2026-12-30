// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { _XnorMap } from './_xnor_map.ts';

const IS_TRUE = true;

@TestFixture('_XnorMap')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['true-true'], true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['true-false'], false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['false-true'], false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['false-false'], true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['boolean-boolean'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['boolean-true'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['boolean-false'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['true-boolean'], boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_XnorMap['false-boolean'], boolean>(IS_TRUE);
  }
}
