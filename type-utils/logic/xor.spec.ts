import { CoveredBy, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('Xor')
class _ {
  @CoveredBy('ResolveLogic', 'XorResult')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
