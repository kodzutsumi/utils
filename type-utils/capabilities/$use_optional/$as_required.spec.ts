// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsRequired, $UseOptional } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsRequired')
class _ {
  @Should('be the false variant of $UseOptional')
  [TestNames.new](): void {
    assertTypeIs<$AsRequired, $UseOptional<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseOptional')
  [TestNames.new](): void {
    assertTypeHas<$AsRequired, $UseOptional>(IS_TRUE);
  }
}
