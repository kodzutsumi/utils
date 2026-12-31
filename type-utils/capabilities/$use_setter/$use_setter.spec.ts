// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseSetter,
  $UseSetterKey,
  $UseSetterKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseSetter')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseSetter<'invalid'>;
  }

  @Should('be keyed by $UseSetterKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseSetter, $UseSetterKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseSetter,
      {
        [$UseSetterKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
