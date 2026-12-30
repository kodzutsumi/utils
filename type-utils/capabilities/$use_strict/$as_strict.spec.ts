// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsStrict, $UseStrict } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsStrict')
class _ {
  @Should('be the true variant of $UseStrict')
  [TestNames.new](): void {
    assertTypeIs<$AsStrict, $UseStrict<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseStrict')
  [TestNames.new](): void {
    assertTypeHas<$AsStrict, $UseStrict>(IS_TRUE);
  }
}
