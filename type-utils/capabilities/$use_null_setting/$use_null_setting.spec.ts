// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { $UseNullSetting } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseNullSetting')
class _ {
  @Should('be a null setting')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept no values
    type _ = $UseNullSetting<'invalid'>;
  }

  @Should('have no keys')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseNullSetting, never>(IS_TRUE);
  }

  @Should('be an empty object')
  [TestNames.new](): void {
    assertTypeIs<$UseNullSetting, Record<never, never>>(IS_TRUE);
  }
}
