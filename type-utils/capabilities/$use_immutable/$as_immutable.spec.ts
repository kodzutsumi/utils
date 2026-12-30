// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsImmutable, $UseImmutable } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsImmutable')
class _ {
  @Should('be the true variant of $UseImmutable')
  [TestNames.new](): void {
    assertTypeIs<$AsImmutable, $UseImmutable<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseImmutable')
  [TestNames.new](): void {
    assertTypeHas<$AsImmutable, $UseImmutable>(IS_TRUE);
  }
}
