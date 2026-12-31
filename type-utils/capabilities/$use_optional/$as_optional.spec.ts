// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsOptional, $UseOptional } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsOptional')
class _ {
  @Should('be the true variant of $UseOptional')
  [TestNames.new](): void {
    assertTypeIs<$AsOptional, $UseOptional<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseOptional')
  [TestNames.new](): void {
    assertTypeHas<$AsOptional, $UseOptional>(IS_TRUE);
  }
}
