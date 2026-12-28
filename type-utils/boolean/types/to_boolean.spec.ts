import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('ToBoolean')
class _ {
  @Should('be covered by ResolveBoolean')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
