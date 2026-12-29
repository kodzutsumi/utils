import { Should, TestFixture, TestNames } from '@kz/testing/fw';

// const IS_TRUE = true;

@TestFixture('IsUnknown')
class _ {
  @Should('be implemented')
  [TestNames.new](): void {
  }
}
