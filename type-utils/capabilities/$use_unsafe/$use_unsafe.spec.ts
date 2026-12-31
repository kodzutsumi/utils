// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseUnsafe,
  $UseUnsafeKey,
  $UseUnsafeKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseUnsafe')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseUnsafe<'invalid'>;
  }

  @Should('be keyed by $UseUnsafeKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseUnsafe, $UseUnsafeKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseUnsafe,
      {
        [$UseUnsafeKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
