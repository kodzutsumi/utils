// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsSetter, $UseSetter } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsSetter')
class _ {
  @Should('be the true variant of $UseSetter')
  [TestNames.new](): void {
    assertTypeIs<$AsSetter, $UseSetter<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseSetter')
  [TestNames.new](): void {
    assertTypeHas<$AsSetter, $UseSetter>(IS_TRUE);
  }
}
