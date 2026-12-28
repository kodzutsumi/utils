import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('If')
class _ {
  @Should('be covered by ResolveLogic')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
