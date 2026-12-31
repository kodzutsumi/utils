// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { Falsy } from '@kz/type-utils/boolean';

const IS_TRUE = true;

@TestFixture('Falsy')
class _ {
  @Should('contain false')
  [TestNames.new](): void {
    assertTypeHas<Falsy, false>(IS_TRUE);
  }

  @Should('contain "" (empty string)')
  [TestNames.new](): void {
    assertTypeHas<Falsy, ''>(IS_TRUE);
  }

  @Should('contain 0')
  [TestNames.new](): void {
    assertTypeHas<Falsy, 0>(IS_TRUE);
  }

  @Should('contain 0n')
  [TestNames.new](): void {
    assertTypeHas<Falsy, 0n>(IS_TRUE);
  }

  @Should('contain null')
  [TestNames.new](): void {
    assertTypeHas<Falsy, null>(IS_TRUE);
  }

  @Should('contain undefined')
  [TestNames.new](): void {
    assertTypeHas<Falsy, undefined>(IS_TRUE);
  }
}
