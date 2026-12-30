// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsTieFinal, $UseFinal } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsTieFinal')
class _ {
  @Should('be the boolean variant of $UseFinal')
  [TestNames.new](): void {
    assertTypeIs<$AsTieFinal, $UseFinal<boolean>>(IS_TRUE);
  }

  @Should('be assignable to $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$AsTieFinal, $UseFinal>(IS_TRUE);
  }
}
