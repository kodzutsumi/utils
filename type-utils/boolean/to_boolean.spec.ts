import { CoveredBy, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('ToBoolean')
class _ {
  @CoveredBy('ResolveBoolean')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
