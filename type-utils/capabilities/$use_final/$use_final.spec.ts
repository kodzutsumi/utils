// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseFinal,
  $UseFinalKey,
  $UseFinalKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseFinal')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseFinal<'invalid'>;
  }

  @Should('be keyed by $UseFinalKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseFinal, $UseFinalKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseFinal,
      {
        [$UseFinalKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
