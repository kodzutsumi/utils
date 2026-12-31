// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { Nil, Primitive, Scalar } from '@kz/type-utils/types';

const IS_TRUE = true;

@TestFixture('Primitive')
class _ {
  @Should('contain Scalar')
  [TestNames.new](): void {
    assertTypeHas<Primitive, Scalar>(IS_TRUE);
  }

  @Should('contain string')
  [TestNames.new](): void {
    assertTypeHas<Primitive, string>(IS_TRUE);
  }

  @Should('contain number')
  [TestNames.new](): void {
    assertTypeHas<Primitive, number>(IS_TRUE);
  }

  @Should('contain bigint')
  [TestNames.new](): void {
    assertTypeHas<Primitive, bigint>(IS_TRUE);
  }

  @Should('contain symbol')
  [TestNames.new](): void {
    assertTypeHas<Primitive, symbol>(IS_TRUE);
  }

  @Should('contain boolean')
  [TestNames.new](): void {
    assertTypeHas<Primitive, boolean>(IS_TRUE);
  }

  @Should('contain Nil')
  [TestNames.new](): void {
    assertTypeHas<Primitive, Nil>(IS_TRUE);
  }

  @Should('contain null')
  [TestNames.new](): void {
    assertTypeHas<Primitive, null>(IS_TRUE);
  }

  @Should('contain undefined')
  [TestNames.new](): void {
    assertTypeHas<Primitive, undefined>(IS_TRUE);
  }
}
