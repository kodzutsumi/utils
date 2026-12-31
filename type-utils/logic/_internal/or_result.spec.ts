// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsTrueFinal } from '@kz/type-utils/capabilities';

import type { OrResult } from './mod.ts';

const IS_TRUE = true;

@TestFixture('OrResult')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<OrResult<true, true>, true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<OrResult<true, false>, true>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<OrResult<false, true>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<OrResult<false, false>, false>(IS_TRUE);
  }

  @Should('be $AsTrueFinal')
  [TestNames.new](): void {
    assertTypeIs<OrResult<boolean, boolean>, $AsTrueFinal>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<OrResult<boolean, true>, true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<OrResult<boolean, false>, boolean>(IS_TRUE);
  }

  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<OrResult<true, boolean>, true>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<OrResult<false, boolean>, boolean>(IS_TRUE);
  }
}
