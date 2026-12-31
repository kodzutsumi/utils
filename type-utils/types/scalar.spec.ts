// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { Scalar } from '@kz/type-utils/types';

const IS_TRUE = true;

@TestFixture('Scalar')
class _ {
  @Should('contain PropertyKey')
  [TestNames.new](): void {
    assertTypeHas<Scalar, PropertyKey>(IS_TRUE);
  }

  @Should('contain string')
  [TestNames.new](): void {
    assertTypeHas<Scalar, string>(IS_TRUE);
  }

  @Should('contain number')
  [TestNames.new](): void {
    assertTypeHas<Scalar, number>(IS_TRUE);
  }

  @Should('contain symbol')
  [TestNames.new](): void {
    assertTypeHas<Scalar, symbol>(IS_TRUE);
  }

  @Should('contain bigint')
  [TestNames.new](): void {
    assertTypeHas<Scalar, bigint>(IS_TRUE);
  }

  @Should('contain boolean')
  [TestNames.new](): void {
    assertTypeHas<Scalar, boolean>(IS_TRUE);
  }
}
