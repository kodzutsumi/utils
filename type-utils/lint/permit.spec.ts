import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('Permit')
class _ {
  @Should('be covered by PermitBannedType')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
