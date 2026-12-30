// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsGetter, $UseSetter } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsGetter')
class _ {
  @Should('be the false variant of $UseSetter')
  [TestNames.new](): void {
    assertTypeIs<$AsGetter, $UseSetter<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseSetter')
  [TestNames.new](): void {
    assertTypeHas<$AsGetter, $UseSetter>(IS_TRUE);
  }
}
