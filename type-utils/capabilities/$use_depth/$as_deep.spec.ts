// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsDeep, $UseDepth } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsDeep')
class _ {
  @Should('be the true variant of $UseDepth')
  [TestNames.new](): void {
    assertTypeIs<$AsDeep, $UseDepth<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseDepth')
  [TestNames.new](): void {
    assertTypeHas<$AsDeep, $UseDepth>(IS_TRUE);
  }
}
