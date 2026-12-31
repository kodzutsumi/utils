// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsInverted, $UseInverted } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsInverted')
class _ {
  @Should('be the true variant of $UseInverted')
  [TestNames.new](): void {
    assertTypeIs<$AsInverted, $UseInverted<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseInverted')
  [TestNames.new](): void {
    assertTypeHas<$AsInverted, $UseInverted>(IS_TRUE);
  }
}
