import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsUnified, $UseUnified } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsUnified')
class _ {
  @Should('be the true variant of $UseUnified')
  [TestNames.new](): void {
    assertTypeIs<$AsUnified, $UseUnified<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseUnified')
  [TestNames.new](): void {
    assertTypeHas<$AsUnified, $UseUnified>(IS_TRUE);
  }
}
