// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $AsFalseFinal } from '@kz/type-utils/capabilities';

import type { AndResult } from './mod.ts';

const IS_TRUE = true;

@TestFixture('AndResult')
class _ {
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<AndResult<true, true>, true>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<AndResult<true, false>, false>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<AndResult<false, true>, false>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<AndResult<false, false>, false>(IS_TRUE);
  }

  @Should('be $AsFalseFinal')
  [TestNames.new](): void {
    assertTypeIs<AndResult<boolean, boolean>, $AsFalseFinal>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<AndResult<boolean, true>, boolean>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<AndResult<boolean, false>, false>(IS_TRUE);
  }

  @Should('be boolean')
  [TestNames.new](): void {
    assertTypeIs<AndResult<true, boolean>, boolean>(IS_TRUE);
  }

  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<AndResult<false, boolean>, false>(IS_TRUE);
  }
}
