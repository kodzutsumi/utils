// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeHas, assertTypeIs } from '@kz/testing/types';

import type {
  $AsCondition,
  $Else,
  $Then,
  $UseCondition,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$AsCondition')
class _ {
  @Should('be $Then<true> & $Else<false>')
  [TestNames.new](): void {
    assertTypeIs<$AsCondition, $Then<true> & $Else<false>>(IS_TRUE);
  }

  @Should('be assignable to $UseCondition')
  [TestNames.new](): void {
    assertTypeHas<$AsCondition, $UseCondition>(IS_TRUE);
  }
}
