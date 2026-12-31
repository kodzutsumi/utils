// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsImmutable,
  $AsNullSetting,
  $IsNullSetting,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  nonNull: $AsImmutable;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  nonNull: 'settings are not null',
});

@TestFixture('$IsNullSetting')
class _ {
  @settings.null
  @Should('be true')
  [TestNames.new](): void {
    assertTypeIs<$IsNullSetting<Settings['null']>, true>(IS_TRUE);
  }

  @settings.nonNull
  @Should('be false')
  [TestNames.new](): void {
    assertTypeIs<$IsNullSetting<Settings['nonNull']>, false>(IS_TRUE);
  }
}
