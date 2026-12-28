import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

const IS_TRUE = true;

@TestFixture('Xnor')
class _ {
  @Should('be covered by ResolveLogic and XnorResult')
  [TestNames.new](): void {
    assertTypeIs<true, true>(IS_TRUE);
  }
}
