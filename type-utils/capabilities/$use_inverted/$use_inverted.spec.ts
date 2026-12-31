// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseInverted,
  $UseInvertedKey,
  $UseInvertedKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseInverted')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseInverted<'invalid'>;
  }

  @Should('be keyed by $UseInvertedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseInverted, $UseInvertedKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseInverted,
      {
        [$UseInvertedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
