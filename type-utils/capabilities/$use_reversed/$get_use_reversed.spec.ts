// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsNullSetting,
  $AsReversed,
  $GetUseReversed,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsExcluded;
  includes: $AsReversed;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseReversed',
  includes: 'settings include $UseReversed',
});

@TestFixture('$GetUseReversed')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['null']>, false>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['null'], true>, true>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['excludes']>, false>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['excludes'], true>, true>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['includes']>, true>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$GetUseReversed<Settings['includes'], true>, true>(IS_TRUE);
  }
}
