// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $AsNullSetting,
  $UseNullSetting,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsNullSetting')
class _ {
  @Should('be the null variant of $UseNullSetting')
  [TestNames.new](): void {
    assertTypeIs<$AsNullSetting, $UseNullSetting>(IS_TRUE);
  }

  @Should('be assignable to $UseNullSetting')
  [TestNames.new](): void {
    assertTypeHas<$AsNullSetting, $UseNullSetting>(IS_TRUE);
  }
}
