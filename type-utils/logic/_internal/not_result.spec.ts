// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { NotResult } from './mod.ts';

const IS_TRUE = true;

@TestFixture('NotResult')
class _ {
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<NotResult<true>, false>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<NotResult<false>, true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<NotResult<boolean>, boolean>(IS_TRUE);
  }
}
