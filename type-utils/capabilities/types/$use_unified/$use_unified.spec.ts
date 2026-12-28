import { Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $UseUnified,
  $UseUnifiedKey,
  $UseUnifiedKeyString,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

@TestFixture('$UseUnified')
class _ {
  @Should('be a capability flag consumer')
  [TestNames.new](): void {
    // @ts-expect-error - Should only accept boolean values
    type _ = $UseUnified<'invalid'>;
  }

  @Should('be keyed by $UseUnifiedKeyString')
  [TestNames.new](): void {
    assertTypeIs<keyof $UseUnified, $UseUnifiedKey>(IS_TRUE);
  }

  @Should('be a boolean setting by default')
  [TestNames.new](): void {
    assertTypeIs<
      $UseUnified,
      {
        [$UseUnifiedKeyString]: boolean;
      }
    >(IS_TRUE);
  }
}
