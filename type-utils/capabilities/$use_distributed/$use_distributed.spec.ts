// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseDistributed,
  $UseDistributedKey,
  $UseDistributedKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseDistributed')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseDistributed<'invalid'>;
  }

  @Should('be keyed by $UseDistributedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseDistributed, $UseDistributedKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseDistributed,
      {
        [$UseDistributedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
