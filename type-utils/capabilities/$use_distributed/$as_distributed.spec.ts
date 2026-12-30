// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $AsDistributed,
  $UseDistributed,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsDistributed')
class _ {
  @Should('be the true variant of $UseDistributed')
  [TestNames.new](): void {
    assertTypeIs<$AsDistributed, $UseDistributed<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseDistributed')
  [TestNames.new](): void {
    assertTypeHas<$AsDistributed, $UseDistributed>(IS_TRUE);
  }
}
