// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { _ResolveResult } from './_resolve_result.ts';

const IS_TRUE = true;

@TestFixture('_ResolveResult')
class _ {
  @Should('be string')
  [TestNames.new](): void {
    assertTypeIs<_ResolveResult<true, string, number>, string>(IS_TRUE);
  }

  @Should('be number')
  [TestNames.new](): void {
    assertTypeIs<_ResolveResult<false, string, number>, number>(IS_TRUE);
  }

  @Should('be string | number')
  [TestNames.new](): void {
    assertTypeIs<_ResolveResult<boolean, string, number>, string | number>(
      IS_TRUE,
    );
  }
}
