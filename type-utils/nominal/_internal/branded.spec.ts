// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Branded } from './mod.ts';
import type { _Nominal } from './_nominal.ts';
import type { BrandedSymbolType } from './constants.ts';

const IS_TRUE = true;

@TestFixture('Branded')
class _ {
  @Should('be branded (strict) _Nominal')
  [TestNames.new](): void {
    assertTypeIs<
      Branded<string>,
      _Nominal<string, typeof BrandedSymbolType, true>
    >(IS_TRUE);
  }
}
