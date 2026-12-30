// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsShallow, $UseDepth } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsShallow')
class _ {
  @Should('be the false variant of $UseDepth')
  [TestNames.new](): void {
    assertTypeIs<$AsShallow, $UseDepth<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseDepth')
  [TestNames.new](): void {
    assertTypeHas<$AsShallow, $UseDepth>(IS_TRUE);
  }
}
