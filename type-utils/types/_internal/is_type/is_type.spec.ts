// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { CoveredBy, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('IsType')
class _ {
  @CoveredBy('_HandleTypeCheck', '_ApplySafety')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
