// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsExcluded, $UseExcluded } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsExcluded')
class _ {
  @Should('be the true variant of $UseExcluded')
  [TestNames.new](): void {
    assertTypeIs<$AsExcluded, $UseExcluded<true>>(IS_TRUE);
  }

  @Should('be assignable to $UseExcluded')
  [TestNames.new](): void {
    assertTypeHas<$AsExcluded, $UseExcluded>(IS_TRUE);
  }
}
