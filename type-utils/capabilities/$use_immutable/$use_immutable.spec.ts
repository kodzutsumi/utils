// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseExcluded,
  $UseExcludedKey,
  $UseExcludedKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseExcluded')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseExcluded<'invalid'>;
  }

  @Should('be keyed by $UseExcludedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseExcluded, $UseExcludedKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseExcluded,
      {
        [$UseExcludedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
