// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsSafe, $UseUnsafe } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsSafe')
class _ {
  @Should('be the false variant of $UseUnsafe')
  [TestNames.new](): void {
    assertTypeIs<$AsSafe, $UseUnsafe<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseUnsafe')
  [TestNames.new](): void {
    assertTypeHas<$AsSafe, $UseUnsafe>(IS_TRUE);
  }
}
