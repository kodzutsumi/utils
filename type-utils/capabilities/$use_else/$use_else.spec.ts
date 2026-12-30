// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseElse,
  $UseElseKey,
  $UseElseKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseElse')
class _ {
  @Should('be keyed by $UseElseKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseElse, $UseElseKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseElse,
      {
        [$UseElseKeyString]: unknown;
      }
    >(IS_TRUE);
  }
}
