// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas } from '@kz/testing/types';

import type {
  $UseCondition,
  $UseFinal,
  $UseInverted,
  $UseNullSetting,
  $UseUnsafe,
} from '@kz/type-utils/capabilities';

import type { $LogicCapabilities } from '@kz/type-utils/logic';

const IS_TRUE = true;

@TestFixture('$LogicCapabilities')
class _ {
  @Should('contain $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<$LogicCapabilities, $UseCondition>(IS_TRUE);
  }

  @Should('contain $UseInverted')
  [TestNames.new](): void {
    assertTypeHas<$LogicCapabilities, $UseInverted>(IS_TRUE);
  }

  @Should('contain $UseUnsafe')
  [TestNames.new](): void {
    assertTypeHas<$LogicCapabilities, $UseUnsafe>(IS_TRUE);
  }

  @Should('contain $UseFinal')
  [TestNames.new](): void {
    assertTypeHas<$LogicCapabilities, $UseFinal>(IS_TRUE);
  }

  @Should('contain $UseNullSetting')
  [TestNames.new](): void {
    assertTypeHas<$LogicCapabilities, $UseNullSetting>(IS_TRUE);
  }
}
