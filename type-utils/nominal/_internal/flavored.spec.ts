// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Flavored } from './mod.ts';
import type { _Nominal } from './_nominal.ts';
import type { FlavoredSymbolType } from './constants.ts';

const IS_TRUE = true;

@TestFixture('Flavored')
class _ {
  @Should('be flavored (loose) _Nominal')
  [TestNames.new](): void {
    assertTypeIs<Flavored<string>, _Nominal<string, typeof FlavoredSymbolType>>(
      IS_TRUE,
    );
  }
}
