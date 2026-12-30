// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { XnorResult } from './mod.ts';

const IS_TRUE = true;

@TestFixture('XnorResult')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<true, true>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<true, false>, false>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<false, true>, false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<false, false>, true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<boolean, boolean>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<boolean, true>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<boolean, false>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<true, boolean>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XnorResult<false, boolean>, boolean>(IS_TRUE);
  }
}
