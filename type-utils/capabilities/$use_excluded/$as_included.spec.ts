// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type { $AsIncluded, $UseExcluded } from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsIncluded')
class _ {
  @Should('be the false variant of $UseExcluded')
  [TestNames.new](): void {
    assertTypeIs<$AsIncluded, $UseExcluded<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseExcluded')
  [TestNames.new](): void {
    assertTypeHas<$AsIncluded, $UseExcluded>(IS_TRUE);
  }
}
