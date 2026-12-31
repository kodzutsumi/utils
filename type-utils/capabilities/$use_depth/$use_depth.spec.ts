// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $DepthValue,
  $UseDepth,
  $UseDepthKey,
  $UseDepthKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseDepth')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean or numeric values
    type _ = $UseDepth<'invalid'>;
  }

  @Should('be keyed by $UseDepthKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseDepth, $UseDepthKey>(IS_TRUE);
  }

  @Should('be a $DepthValue setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseDepth,
      {
        [$UseDepthKeyString]: $DepthValue;
      }
    >(IS_TRUE);
  }
}
