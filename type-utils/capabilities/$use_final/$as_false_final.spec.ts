// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsFalseFinal, $UseFinal } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsFalseFinal')
class _ {
  @Should('be the false variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsFalseFinal, $UseFinal<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsFalseFinal, $UseFinal>(IS_TRUE);
  }
}
