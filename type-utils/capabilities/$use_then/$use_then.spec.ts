// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseThen,
  $UseThenKey,
  $UseThenKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseThen')
class _ {
  @Should('be keyed by $UseThenKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseThen, $UseThenKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseThen,
      {
        [$UseThenKeyString]: unknown;
      }
    >(IS_TRUE);
  }
}
