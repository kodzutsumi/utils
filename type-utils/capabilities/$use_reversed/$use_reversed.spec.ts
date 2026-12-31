// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseReversed,
  $UseReversedKey,
  $UseReversedKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseReversed')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseReversed<'invalid'>;
  }

  @Should('be keyed by $UseReversedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseReversed, $UseReversedKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseReversed,
      {
        [$UseReversedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
