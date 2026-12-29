import { CoveredBy, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('IsType')
class _ {
  @CoveredBy('_HandleTypeCheck', '_ApplySafety')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
