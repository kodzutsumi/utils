// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { XorResult } from './mod.ts';

const IS_TRUE = true;

@TestFixture('XorResult')
class _ {
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<XorResult<true, true>, false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<XorResult<true, false>, true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<XorResult<false, true>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<XorResult<false, false>, false>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XorResult<boolean, boolean>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XorResult<boolean, true>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XorResult<boolean, false>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XorResult<true, boolean>, boolean>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<XorResult<false, boolean>, boolean>(IS_TRUE);
  }
}
