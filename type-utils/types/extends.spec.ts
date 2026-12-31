// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, TestFixture, TestNames, With } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Extends } from '@kz/type-utils/types';
import type {
  $AsDistributed,
  $AsNullSetting,
  $AsReversed,
  $AsStrict,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

const paramTypes = With('Type', 'SuperType');

type Type = { first: string; last: string; middle: string };
type SameType = { first: string; last: string; middle: string };
type SuperType = { first: string; last: string };

type Settings = {
  default: $AsNullSetting;
  strict: $AsStrict;
  reversed: $AsReversed;
  distributed: $AsDistributed;
  reverseDistributed: $AsDistributed & $AsReversed;
};

const settings = createGroups<Settings>({
  default: 'default',
  strict: '$AsStrict',
  reversed: '$AsReversed',
  distributed: '$AsDistributed',
  reverseDistributed: '$AsDistributed & $AsReversed',
});

@TestFixture('Extends')
class _ {
  @settings.default
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['default']>, true>(
      IS_TRUE,
    );
  }

  @settings.default
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['default']>, false>(
      IS_TRUE,
    );
  }

  @settings.strict
  @paramTypes.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['strict']>, false>(IS_TRUE);
  }

  @settings.strict
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SameType, Settings['strict']>, true>(IS_TRUE);
  }

  @settings.reversed
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['reversed']>, true>(
      IS_TRUE,
    );
  }

  @settings.reversed
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['reversed']>, false>(
      IS_TRUE,
    );
  }

  @settings.distributed
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['distributed']>, true>(
      IS_TRUE,
    );
  }

  @settings.distributed
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['distributed']>, false>(
      IS_TRUE,
    );
  }

  @settings.reverseDistributed
  @paramTypes.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<
      Extends<Type, SuperType, Settings['reverseDistributed']>,
      false
    >(
      IS_TRUE,
    );
  }

  @settings.reverseDistributed
  @paramTypes.reversed.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<
      Extends<SuperType, Type, Settings['reverseDistributed']>,
      true
    >(
      IS_TRUE,
    );
  }
}
