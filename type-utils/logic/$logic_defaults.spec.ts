// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type { $AsCondition } from '@kz/type-utils/capabilities';

import type { $LogicDefaults } from '@kz/type-utils/logic';

const IS_TRUE = true;

@TestFixture('$LogicDefaults')
class _ {
  @Should('contain $AsCondition')
  [TestNames.new](): void {
    assertTypeHas<$LogicDefaults, $AsCondition>(IS_TRUE);
  }
}
