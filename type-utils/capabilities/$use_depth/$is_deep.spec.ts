// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsDeep,
  $AsNullSetting,
  $AsShallow,
  $IsDeep,
  $LevelOf,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  deep: $AsDeep;
  hasDepth: $LevelOf<1>;
  shallow: $AsShallow;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  deep: '$AsDeep',
  hasDepth: '$LevelOf<1>',
  shallow: '$AsShallow',
});

@TestFixture('$IsDeep')
class _ {
  @settings.null
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['null']>, false>(IS_TRUE);
  }

  @settings.deep
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['deep']>, true>(IS_TRUE);
  }

  @settings.hasDepth
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['hasDepth']>, true>(IS_TRUE);
  }

  @settings.shallow
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$IsDeep<Settings['shallow']>, false>(IS_TRUE);
  }
}
