// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsUnified, $UseDistributed } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsUnified')
class _ {
  @Should('be the false variant of $UseDistributed')
  [TestNames.new](): void {
    assertTypeIs<$AsUnified, $UseDistributed<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseDistributed')
  [TestNames.new](): void {
    assertTypeHas<$AsUnified, $UseDistributed>(IS_TRUE);
  }
}
