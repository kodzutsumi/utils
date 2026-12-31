// Copyright 2020-2026 integereleven. All rights reserved. MIT license.
import { createGroups, Should, TestFixture, TestNames } from '@kz/testing/fw';
import { assertTypeIs } from '@kz/testing/types';

import type {
  $AsExcluded,
  $AsImmutable,
  $AsIncluded,
  $AsNullSetting,
  $PickUseExcluded,
} from '@kz/type-utils/capabilities';

const IS_TRUE = true;

type Settings = {
  null: $AsNullSetting;
  excludes: $AsImmutable;
  includes: $AsExcluded;
};

const settings = createGroups<Settings>({
  null: 'settings are empty',
  excludes: 'settings exclude $UseExcluded',
  includes: 'settings include $UseExcluded',
});

@TestFixture('$PickUseExcluded')
class _ {
  @settings.null
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['null']>, $AsIncluded>(IS_TRUE);
  }

  @settings.null
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['null'], true>, $AsExcluded>(
      IS_TRUE,
    );
  }

  @settings.excludes
  @Should('be the inferred default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['excludes']>, $AsIncluded>(IS_TRUE);
  }

  @settings.excludes
  @Should('be the provided default setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['excludes'], true>, $AsExcluded>(
      IS_TRUE,
    );
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['includes']>, $AsExcluded>(IS_TRUE);
  }

  @settings.includes
  @Should('be the returned setting')
  [TestNames.new](): void {
    assertTypeIs<$PickUseExcluded<Settings['includes'], true>, $AsExcluded>(
      IS_TRUE,
    );
  }
}
