// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseOptional,
  $UseOptionalKey,
  $UseOptionalKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseOptional')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseOptional<'invalid'>;
  }

  @Should('be keyed by $UseOptionalKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseOptional, $UseOptionalKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseOptional,
      {
        [$UseOptionalKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
