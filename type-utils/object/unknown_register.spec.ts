import { Should, TestFixture, TestNames } from '@kz/testing/fw';

// const IS_TRUE = true;

@TestFixture('UnknownRegister')
class _ {
  @Should('be implemented')
  [TestNames.new](): void {
  }
}
