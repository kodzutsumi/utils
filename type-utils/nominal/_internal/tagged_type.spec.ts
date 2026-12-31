// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { TaggedType } from './mod.ts';
import type { _Nominal } from './_nominal.ts';
import type { TaggedSymbolType } from './constants.ts';

const IS_TRUE = true;

@TestFixture('TaggedType')
class _ {
  @Should('be tagged type (strict) _Nominal')
  [TestNames.new](): void {
    assertTypeIs<
      TaggedType<string, 'Username'>,
      _Nominal<{ 'Username': string }, typeof TaggedSymbolType, true>
    >(IS_TRUE);
  }
}
