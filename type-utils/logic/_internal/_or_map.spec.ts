// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsTrueFinal } from '@kz/type-utils/capabilities';

import type { _OrMap } from './_or_map.ts';

const IS_TRUE = true;

@TestFixture('_OrMap')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['true-true'], true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['true-false'], true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['false-true'], true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['false-false'], false>(IS_TRUE);
  }

  @Should('be $AsTrueFinal')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['boolean-boolean'], $AsTrueFinal>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['boolean-true'], true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['boolean-false'], boolean>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['true-boolean'], true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<_OrMap['false-boolean'], boolean>(IS_TRUE);
  }
}
