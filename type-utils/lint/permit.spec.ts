import { TestFixture, TestNames, CoveredBy } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('Permit')
class _ {
  @CoveredBy('PermitBannedType')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
