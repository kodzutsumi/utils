// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { Nil } from '@kz/type-utils/types';

const IS_TRUE = true;

@TestFixture('Nil')
class _ {
  @Should('contain null')
  [TestNames.new](): void {
    assertTypeHas<Nil, null>(IS_TRUE);
  }

  @Should('contain undefined')
  [TestNames.new](): void {
    assertTypeHas<Nil, undefined>(IS_TRUE);
  }
}
