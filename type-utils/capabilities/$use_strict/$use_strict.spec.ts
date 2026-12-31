// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseStrict,
  $UseStrictKey,
  $UseStrictKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseStrict')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseStrict<'invalid'>;
  }

  @Should('be keyed by $UseStrictKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseStrict, $UseStrictKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseStrict,
      {
        [$UseStrictKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
