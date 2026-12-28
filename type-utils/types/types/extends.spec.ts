import { createGroups, TestFixture, TestNames, With } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type { Extends } from '@kz/type-utils/types';
import type {
  $AsNullSetting,
  $AsReversed,
  $AsStrict,
  $AsUnified,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

const paramTypes = With('Type', 'SuperType');

type Type = { first: string; last: string; middle: string };
type SameType = { first: string; last: string; middle: string };
type SuperType = { first: string; last: string };

type Settings = {
  defaultInferred: $AsNullSetting;
  strict: $AsStrict;
  reversedd: $AsReversed;
  unified: $AsUnified;
  unifiedReversedd: $AsUnified & $AsReversed;
};

const settings = createGroups<Settings>({
  defaultInferred: 'default',
  strict: '$AsStrict',
  reversedd: '$AsReversed',
  unified: '$AsUnified',
  unifiedReversedd: '$AsUnified & $AsReversed',
});

@TestFixture('Extends')
class _ {
  @settings.defaultInferred
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['defaultInferred']>, true>(
      IS_TRUE,
    );
  }

  @settings.defaultInferred
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['defaultInferred']>, false>(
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

  @settings.reversedd
  @paramTypes.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['reversedd']>, false>(
      IS_TRUE,
    );
  }

  @settings.reversedd
  @paramTypes.reversed.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['reversedd']>, true>(
      IS_TRUE,
    );
  }

  @settings.unified
  @paramTypes.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['unified']>, true>(IS_TRUE);
  }

  @settings.unified
  @paramTypes.reversed.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['unified']>, false>(IS_TRUE);
  }

  @settings.unifiedReversedd
  @paramTypes.Should('be false')
  [TestNames.new](): void {
    assertTypeIs<Extends<Type, SuperType, Settings['unifiedReversedd']>, false>(
      IS_TRUE,
    );
  }

  @settings.unifiedReversedd
  @paramTypes.reversed.Should('be true')
  [TestNames.new](): void {
    assertTypeIs<Extends<SuperType, Type, Settings['unifiedReversedd']>, true>(
      IS_TRUE,
    );
  }
}
