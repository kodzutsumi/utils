// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsMutable, $UseImmutable } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsMutable')
class _ {
  @Should('be the false variant of $UseImmutable')
  [TestNames.new](): void {
    assertTypeIs<$AsMutable, $UseImmutable<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseImmutable')
  [TestNames.new](): void {
    assertTypeHas<$AsMutable, $UseImmutable>(IS_TRUE);
  }
}
