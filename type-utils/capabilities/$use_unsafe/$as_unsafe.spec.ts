// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsUnsafe, $UseUnsafe } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsUnsafe')
class _ {
  @Should('be the true variant of $UseUnsafe')
  [TestNames.new](): void {
    assertTypeIs<$AsUnsafe, $UseUnsafe<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseUnsafe')
  [TestNames.new](): void {
    assertTypeHas<$AsUnsafe, $UseUnsafe>(IS_TRUE);
  }
}
