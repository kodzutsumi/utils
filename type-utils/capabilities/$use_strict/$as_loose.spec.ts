// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsLoose, $UseStrict } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsLoose')
class _ {
  @Should('be the false variant of $UseStrict')
  [TestNames.new](): void {
    assertTypeIs<$AsLoose, $UseStrict<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseStrict')
  [TestNames.new](): void {
    assertTypeHas<$AsLoose, $UseStrict>(IS_TRUE);
  }
}
