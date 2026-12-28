import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsDistributed, $UseUnified } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsDistributed')
class _ {
  @Should('be the false variant of $UseUnified')
  [TestNames.new](): void {
    assertTypeIs<$AsDistributed, $UseUnified<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseUnified')
  [TestNames.new](): void {
    assertTypeHas<$AsDistributed, $UseUnified>(IS_TRUE);
  }
}
