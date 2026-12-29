import { Should, TestFixture, TestNames } from '@kz/testing/fw';

// const IS_TRUE = true;

@TestFixture('Any')
class _ {
  @Should('be implemented')
  [TestNames.new](): void {
  }
}
