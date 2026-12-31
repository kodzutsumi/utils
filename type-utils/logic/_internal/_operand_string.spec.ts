// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { _OperandString } from './_operand_string.ts';

const IS_TRUE = true;

@TestFixture('_OperandString')
class _ {
  @Should('be "true"')
  [TestNames.new](): void {
    assertTypeIs<_OperandString<true>, 'true'>(IS_TRUE);
  }

  @Should('be "false"')
  [TestNames.new](): void {
    assertTypeIs<_OperandString<false>, 'false'>(IS_TRUE);
  }

  @Should('be "boolean"')
  [TestNames.new](): void {
    assertTypeIs<_OperandString<boolean>, 'boolean'>(IS_TRUE);
  }
}
