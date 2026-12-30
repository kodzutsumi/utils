// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsTrueFinal, $UseFinal } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsTrueFinal')
class _ {
  @Should('be the true variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsTrueFinal, $UseFinal<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsTrueFinal, $UseFinal>(IS_TRUE);
  }
}
