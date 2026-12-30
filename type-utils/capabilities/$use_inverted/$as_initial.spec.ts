// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsInitial, $UseInverted } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsInitial')
class _ {
  @Should('be the false variant of $UseInverted')
  [TestNames.new](): void {
    assertTypeIs<$AsInitial, $UseInverted<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseInverted')
  [TestNames.new](): void {
    assertTypeHas<$AsInitial, $UseInverted>(IS_TRUE);
  }
}
