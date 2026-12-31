// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsForward, $UseReversed } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsForward')
class _ {
  @Should('be the false variant of $UseReversed')
  [TestNames.new](): void {
    assertTypeIs<$AsForward, $UseReversed<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseReversed')
  [TestNames.new](): void {
    assertTypeHas<$AsForward, $UseReversed>(IS_TRUE);
  }
}
