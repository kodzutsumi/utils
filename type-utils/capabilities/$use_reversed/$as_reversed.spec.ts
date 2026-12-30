// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsReversed, $UseReversed } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsReversed')
class _ {
  @Should('be the true variant of $UseReversed')
  [TestNames.new](): void {
    assertTypeIs<$AsReversed, $UseReversed<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseReversed')
  [TestNames.new](): void {
    assertTypeHas<$AsReversed, $UseReversed>(IS_TRUE);
  }
}
